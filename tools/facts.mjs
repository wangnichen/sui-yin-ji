#!/usr/bin/env node
/* 发布事实表：所有易漂移数字以本脚本实测为准。
   用法：node tools/facts.mjs [--json] */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(root,p));
const html=read('index.html');
const code=read('VERSION').toString().trim().split(/\r?\n/)[0];
function git(args){try{return execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim()}catch{return ''}}
function pdfPages(){
  try{
    const out=execFileSync('pdfinfo',[path.join(root,'docs/tech.pdf')],{encoding:'utf8'});
    return +(out.match(/^Pages:\s+(\d+)/m)||[])[1]||0;
  }catch{return 0}
}
const facts={
  versionCode:+code,
  versionName:read('VERSION').toString().trim().split(/\r?\n/)[1],
  indexLines:html.toString().split(/\r?\n/).length,
  indexBytes:html.length,
  indexMd5:createHash('md5').update(html).digest('hex'),
  trackedFiles:+git(['ls-files']).split('\n').filter(Boolean).length,
  commits:+git(['rev-list','--count','HEAD']),
  screenshots:fs.existsSync(path.join(root,'screenshots'))?fs.readdirSync(path.join(root,'screenshots')).filter(x=>x.endsWith('.png')).length:0,
  pdfPages:pdfPages(),
  introBytes:fs.existsSync(path.join(root,'docs/09-intro.html'))?fs.statSync(path.join(root,'docs/09-intro.html')).size:0,
  apkBytes:fs.existsSync(path.join(root,'suiyinji.apk'))?fs.statSync(path.join(root,'suiyinji.apk')).size:0,
  modelBytes:(()=>{const p='android/app/src/main/assets/offline-ai/llm/model.gguf';try{return fs.statSync(path.join(root,p)).size}catch{return 0}})(),
};
if(process.argv.includes('--json'))console.log(JSON.stringify(facts,null,2));
else{
  console.log('FACTS（发布前实测；提交数在本次提交后会 +1）');
  for(const [k,v] of Object.entries(facts))console.log(`- ${k}: ${v}`);
}
