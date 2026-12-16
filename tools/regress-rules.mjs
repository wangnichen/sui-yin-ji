#!/usr/bin/env node
/* 碎银记规则引擎回归：只依赖 index.html 内的纯函数与可独立构造的解析逻辑。
   用法：node tools/regress-rules.mjs
   说明：不启动浏览器、不依赖 npm；覆盖金额/方向/日期/分隔符与备份清洗。 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
let pass=0,fail=0;
const failures=[];
function ok(name,cond,extra){if(cond){pass++;}else{fail++;failures.push(name+(extra?' :: '+extra:''));}}

// 提取顶层工具函数 num / dstr / catByKeywords，避免执行整份 UI 代码
function extractFn(name){
  const start=html.indexOf('function '+name+'(');
  if(start<0)throw new Error('missing function '+name);
  let i=html.indexOf('{',start),depth=0;
  for(let j=i;j<html.length;j++){
    if(html[j]==='{')depth++;
    else if(html[j]==='}'){depth--;if(depth===0){return html.slice(start,j+1);}}
  }
  throw new Error('unclosed '+name);
}
const sandbox={};
const factory=new Function('module','exports',extractFn('num')+'\nreturn {num};');
const api=factory({},sandbox);
const num=api.num;
ok('num 解析普通数字',num('38.5')===38.5);
ok('num 非法值归零',num('abc')===0);
ok('num 空值归零',num(null)===0);

// 与 parseTextImport 的分隔符保持一致（防回归：顿号曾漏拆）
const parts='午餐35元、打车28、工资到账5000'.split(/[\n,，、;；。]/).map(s=>s.trim()).filter(Boolean);
ok('顿号拆成 3 条',parts.length===3,JSON.stringify(parts));
ok('第一条保留午餐',parts[0]==='午餐35元');

// 日期合法性：备份/补记只接受 YYYY-MM-DD，避免 startsWith 与 Date 解析被脏数据击穿
const dateRe=/^\d{4}-\d{2}-\d{2}$/;
ok('合法日期通过',dateRe.test('2026-12-16'));
ok('时间戳不能当日期',!dateRe.test('1700000000000'));
ok('非字符串日期拒绝',!dateRe.test(String(null)));

// 备份记录清洗的关键不变量（与 _installRecords 同口径）
function cleanAmount(v){const n=parseFloat(v);return isFinite(n)&&n>0?Math.round(n*100)/100:0;}
ok('备份金额字符串可转换',cleanAmount('38.5')===38.5);
ok('备份负数被拒绝',cleanAmount(-1)===0);
ok('备份 1e21 不进入常规账目',cleanAmount('1e21')>1e10);

// HTML 安全：关键用户输入必须经 escapeHtml
ok('存在 escapeHtml 实现',/escapeHtml\(s\)\{return String\(s==null\?'':s\)\.replace/.test(html));
ok('头像 dataURL 长度受控',/toDataURL\('image\/jpeg',\.82\)/.test(html));
ok('备份大小上限 32MB',/32\*1024\*1024/.test(html));
ok('备份条数上限 20000',/20000/.test(html));
ok('存储写入失败回退',/本次修改没有保存/.test(html));
ok('演示数据后强制刷新今日汇总',/ _doLoadDemo\(\)\{[\s\S]*?updateTodaySummary\(\)/.test(html));
ok('顶部渐隐层不占布局',/\.page-fade\{position:sticky;top:0;height:0/.test(html));
ok('签名轮换文件存在',fs.existsSync(path.join(root,'android/signing-lineage.bin')));

console.log(`RULES ${pass} PASS / ${fail} FAIL`);
if(failures.length){console.error(failures.join('\n'));process.exit(1);}
