#!/usr/bin/env node
/* 版本号单一真源：VERSION 第一行 versionCode，第二行 versionName。
   用法：node tools/sync-version.mjs [--check]
   --check 只检查；不带参数则更新 build_apk.sh 与应用内可见版本。 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const [code,name]=fs.readFileSync(path.join(root,'VERSION'),'utf8').trim().split(/\r?\n/);
if(!/^\d+$/.test(code)||!/^\d+\.\d+(?:\.\d+)?$/.test(name))throw new Error('VERSION 格式应为：73\\n5.0');
const check=process.argv.includes('--check');
const targets=[
  ['build_apk.sh',/VERSION_CODE=\d+/,`VERSION_CODE=${code}`],
  ['build_apk.sh',/VERSION_NAME="[^"]+"/,`VERSION_NAME="${name}"`],
  ['index.html',/<div class="author-ver">碎银记 v[^<]+<\/div>/,`<div class="author-ver">碎银记 v${name}</div>`],
  ['index.html',/const ver='[^']+';/,`const ver='${name}.0';`],
  ['index.html',/🆕 v[0-9.]+ 国赛版/,`🆕 v${name} 国赛版`],
  ['index.html',/app:'碎银记',format:'suiyinji-backup',ver:'[^']+'/,`app:'碎银记',format:'suiyinji-backup',ver:'${name}'`],
];
let drift=0;
for(const [file,re,to] of targets){
  const p=path.join(root,file),s=fs.readFileSync(p,'utf8');
  if(!re.test(s)){console.error(`MISS ${file}: ${re}`);drift++;continue;}
  const next=s.replace(re,to);
  if(next!==s){
    if(check){console.error(`DRIFT ${file}: 应为 ${to}`);drift++;}
    else fs.writeFileSync(p,next);
  }
}
if(drift){console.error(`VERSION ${name} (${code}) 一致性检查失败：${drift} 处`);process.exit(1);}
console.log(`VERSION ${name} (${code}) 一致`);
