#!/usr/bin/env node
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const {execFileSync} = require('node:child_process')
const {parseArgs} = require('node:util')
const Peaks = require('./peaks')

function run() {
  const {values:v,positionals} = parseArgs({allowPositionals:true,options:{
    demo:{type:'boolean'}, help:{type:'boolean',short:'h'},
    output:{type:'string',short:'o'}, theme:{type:'string',default:'Alpine'},
    weeks:{type:'string',default:'26'}, title:{type:'string'}
  }})
  if(v.help) return console.log(`gitpeaks [repository] [-o peaks.svg|studio.html] [--demo]
  --title TEXT    default: repository folder
  --weeks N       13, 26 (default), 52
  --theme NAME    Alpine (default), Cobalt, Dune, Ink
Reads HEAD history locally. Replaces the selected output file.`)
  if(positionals.length>1 || (v.demo && positionals.length)) throw Error('Expected one repository or --demo.')
  const out = v.output ?? 'peaks.svg'
  if(!/\.(html|svg)$/i.test(out)) throw Error('Use .svg or .html for output.')
  const git = (...args)=>execFileSync('git',args,{cwd:positionals[0]??'.',encoding:'utf8',
    maxBuffer:128*1024*1024,stdio:['ignore','pipe','pipe']}).trim()
  const title = v.title ?? (v.demo?'GitPeaks':path.basename(git('rev-parse','--show-toplevel')))
  const times = v.demo ? Peaks.demo() : git('log','--no-show-signature','--format=%ct','HEAD','--').split('\n').map(Number)
  const options = {title,theme:v.theme,weeks:Number(v.weeks)}
  let result = Peaks.poster(times,options)
  if(/\.html$/i.test(out)) {
    const read = file=>fs.readFileSync(path.join(__dirname,file),'utf8')
    const data = JSON.stringify({options,times:v.demo?null:times}).replaceAll('<','\\u003c')
    result = read('studio.html').replace('/*ENGINE*/',()=>read('peaks.js')).replace('/*DATA*/',()=>data)
  }
  fs.writeFileSync(out,result)
  console.log('Wrote '+out)
}
try { run() } catch(e) {
  console.error('gitpeaks: '+(e.stderr?.trim() || e.message))
  process.exitCode=1
}
