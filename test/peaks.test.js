const test = require('node:test')
const assert = require('node:assert/strict')
const {execFileSync} = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const Peaks = require('../peaks')

test('Monday to Sunday UTC, inclusive first second and earliest tie',()=>{
  const start = Date.UTC(2024,11,30)/1000
  const last = start+13*604800-1
  const a = Peaks.aggregate([last,start-1,start,start,last],13)
  assert.equal(a.from,'2024-12-30')
  assert.equal(a.to,'2025-03-30')
  assert.equal(a.busiest,a.from)
  assert.equal(a.count,4)
  assert.equal(a.active,2)
  assert.equal(a.hours.at(-1),2)
  assert.equal(a.hours[0],2)
})
test('rejects missing timestamps and malformed settings',()=>{
  for(const list of [[],[NaN],[Infinity],[1.1],[1700000000000]])
    assert.throws(()=>Peaks.poster(list))
  assert.throws(()=>Peaks.poster([0],{weeks:0}))
  assert.throws(()=>Peaks.poster([0],{theme:'constructor'}))
})
test('reproducible demo and standalone studio',()=>{
  const cli=path.resolve(__dirname,'../cli.js')
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'peaks-'))
  try {
    for(const name of ['peaks.svg','index.html']){
      execFileSync(process.execPath,[cli,'--demo','-o',name],{cwd:tmp})
      assert.equal(fs.readFileSync(path.join(tmp,name),'utf8'),fs.readFileSync(path.resolve(__dirname,'../docs',name),'utf8'))
    }
  } finally {fs.rmSync(tmp,{recursive:true})}
})
test('local repository with Unicode title and private metadata',t=>{
  const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'peaks-'))
  t.after(()=>fs.rmSync(cwd,{recursive:true}))
  const git=(...args)=>execFileSync('git',args,{cwd})
  git('init','-q')
  for(let i=0;i<2;i++)
    git('-c','user.name=HiddenAuthor','-c','user.email=private@example.org','-c','commit.gpgSign=false','commit','--allow-empty','-qm','SecretMessage')
  for(const ext of ['html','svg']) {
    const out='map.'+ext
    execFileSync(process.execPath,[path.resolve(__dirname,'../cli.js'),'--title','산</script>&','-o',out],{cwd})
    const data=fs.readFileSync(path.join(cwd,out),'utf8')
    assert.doesNotMatch(data,/HiddenAuthor|private@example|SecretMessage|산<\/script>/)
    if(ext==='svg') {
      assert.match(data,/2 commits/)
      assert.match(data,/산&lt;\/script&gt;&amp;/)
    }
  }
})
