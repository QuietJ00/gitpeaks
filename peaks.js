'use strict'

const Peaks = (() => {
  const themes = {
    Alpine: ['#081b20','#fff6de','#9af5cc','#ff7446'],
    Cobalt: ['#091633','#f4f5ff','#86bcff','#ffacdc'],
    Dune: ['#301821','#fff1cc','#ffa474','#ffdf79'],
    Ink: ['#f4eedf','#151a21','#173544','#e44125']
  }
  const day = 86400
  const date = t => new Date(t * 1000).toISOString().slice(0,10)
  const escape = s => String(s).replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&apos;'
  })[c])
  function random(seed) {
    return () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296
  }

  function demo() {
    const rand = random(57), times = []
    for (let i=0; i<182; i++) {
      const count = Math.floor(rand() ** 2 * (i%7 >= 5 ? 14 : 30))
      const hour = 6 + Math.floor(rand()*14)
      for (let j=0; j<count; j++)
        times.push(Date.UTC(2025,0,6+i,hour)/1000 + Math.floor(rand()*14400))
    }
    return times
  }

  // Anchor on Sunday of the newest commit's week, independent of system time.
  function aggregate(times, weeks) {
    if (![13,26,52].includes(weeks)) throw Error('Choose 13, 26 or 52 weeks.')
    if (!times.length) throw Error('No commits found.')
    let last = -Infinity
    for (const t of times) {
      if (!Number.isSafeInteger(t) || Math.abs(t)>253402300799)
        throw Error('Expected Unix timestamps in seconds.')
      last = Math.max(last,t)
    }
    const end = (Math.floor(last/day) + 7 - (new Date(last*1000).getUTCDay()+6)%7)*day
    const start = end - weeks*7*day
    const hours = Array(weeks*168).fill(0)
    const days = Array(weeks*7).fill(0)
    let count = 0
    for (const t of times) if (t>=start) {
      hours[Math.floor((t-start)/3600)]++
      days[Math.floor((t-start)/day)]++
      count++
    }
    const peak = Math.max(...days)
    return {hours, count, active:days.filter(Boolean).length, peak,
      busiest:date(start+days.indexOf(peak)*day), from:date(start), to:date(end-day)}
  }

  function poster(times, {title='GitPeaks', theme='Alpine', weeks=26}={}) {
    if (!Object.hasOwn(themes,theme)) throw Error('Unknown theme.')
    const [bg,fg,line,sun] = themes[theme]
    const {hours,count,active,peak,busiest,from,to} = aggregate(times,weeks)
    const rand = random(831)
    const label = (x,y,size,value,color=fg,spacing=2,anchor='start') =>
      `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" letter-spacing="${spacing}" text-anchor="${anchor}">${escape(value)}</text>`
    const name = [...String(title).replace(/[\x00-\x1f]/g,' ')].slice(0,32).join('')
    const size = Math.min(86, 730/[...name].reduce((s,c)=>s+(c.charCodeAt(0)>255?1:.69),0))
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800" font-family="monospace">
<title>${escape(name)} · ${count} commits · ${from} – ${to}</title>
<rect width="1200" height="800" fill="${bg}"/>
<path d="M56 52l14-24 8 14 6-10 12 20z" fill="${line}"/>
${label(112,49,16,'GITPEAKS  /  '+weeks+' WEEKS',line)}
${label(1144,49,16,from+'  —  '+to+'   UTC',fg,1,'end')}
<text x="52" y="153" font-family="Helvetica Neue,Arial,sans-serif" font-weight="bold" font-size="${size}" letter-spacing="-0.035em" fill="${fg}">${escape(name)}</text>`
    for(let i=0;i<110;i++) {
      const x = 18+rand()*1164, y = 80+rand()*270
      if(x<790 && y<180) continue
      svg += `<circle cx="${x|0}" cy="${y|0}" r="${i%7?1:2}" fill="${fg}" opacity=".55"/>`
    }
    svg += `<circle cx="950" cy="218" r="108" fill="${sun}"/>`
    for(let i=0;i<12;i++)
      svg += `<path d="M840 ${206+i*10}h220" stroke="${bg}" stroke-width="${1+i*.55}"/>`
    // A Gaussian envelope gives each occupied hour a shoulder. Empty weeks stay flat.
    const max = Math.max(...hours)
    for(let w=0;w<weeks;w++) {
      const base = 346+282*w/(weeks-1)
      const heights = Array(673).fill(0)
      for(let h=0;h<168;h++) {
        const n = hours[w*168+h]
        if(!n) continue
        const amplitude = 144*Math.log1p(n)/Math.log1p(max)
        for(let j=-90;j<=90;j++) {
          const k = h*4+2+j
          if(k>=0 && k<=672)
            heights[k] = Math.max(heights[k],amplitude*Math.exp(-(Math.abs(j/25)**1.42)))
        }
      }
      let path = '', noise = 0
      for(let k=0;k<=672;k++) {
        noise = .84*noise + (rand()-.5)*.11
        const y = base-heights[k]*(1+noise)
        path += (k?'L':'M')+(k*1200/672).toFixed(1)+' '+y.toFixed(1)
      }
      svg += `<path d="${path}V650H0Z" fill="${bg}" stroke="${line}" stroke-opacity="${(.43+.57*w/weeks).toFixed(2)}" stroke-width="${weeks===52?1.2:1.8}" stroke-linejoin="round"/>`
    }
    svg += `<rect y="630" width="1200" height="30" fill="${bg}"/>`
    ;['MON','TUE','WED','THU','FRI','SAT','SUN'].forEach((d,i)=>{
      svg += label((i+.5)*1200/7,657,14,d,line,3,'middle')
    })
    svg += `<path d="M56 683H1144" stroke="${line}" opacity=".35"/>`
    ;[[56,'COMMITS',count],[302,'ACTIVE DAYS',active],[579,'BUSIEST DAY',busiest],[956,'PEAK COMMITS',peak]].forEach(([x,key,val])=>{
      svg += label(x,720,15,key,line)+label(x,767,36,val,fg,0)
    })
    return svg+'</svg>'
  }
  return {poster,aggregate,demo,themes}
})()
if (typeof module !== 'undefined') module.exports = Peaks
