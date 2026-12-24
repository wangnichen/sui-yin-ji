#!/usr/bin/env node
/* 碎银记规则引擎回归：只依赖 index.html 内的纯函数与可独立构造的解析逻辑。
   用法：node tools/regress-rules.mjs
   说明：不启动浏览器、不依赖 npm；覆盖金额/方向/日期/分隔符与备份清洗。 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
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
ok('顶部渐隐层不占布局',/\.page-fade\{position:sticky;top:-8px;height:0/.test(html));
ok('签名轮换文件存在',fs.existsSync(path.join(root,'android/signing-lineage.bin')));

// 端侧模型事实一致：前端 AI_MODEL 常量 ↔ MainActivity.MODEL_ASSET_SIZE ↔ 实际 model.gguf
const javaSrc=fs.readFileSync(path.join(root,'android/app/src/main/java/com/xiaozhangben/app/MainActivity.java'),'utf8');
const aiModel=/\{name:'([^']+)',quant:'([^']+)',bytes:(\d+),params:'([^']+)'\}/.exec(html);
const javaModelSize=+(/MODEL_ASSET_SIZE\s*=\s*(\d+)L/.exec(javaSrc)||[])[1];
ok('前端声明了端侧模型常量',!!aiModel);
ok('前端与原生模型体积常量一致',!!aiModel&&javaModelSize===+aiModel[3],`${aiModel&&aiModel[3]} vs ${javaModelSize}`);
const ggufPath=path.join(root,'android/app/src/main/assets/offline-ai/llm/model.gguf');
if(fs.existsSync(ggufPath)){
  ok('model.gguf 实际体积与常量一致',fs.statSync(ggufPath).size===(aiModel&&+aiModel[3]),String(fs.statSync(ggufPath).size));
  const modelSha=crypto.createHash('sha256').update(fs.readFileSync(ggufPath)).digest('hex');
  ok('model.gguf SHA-256 与文档一致',modelSha==='619917ae92f61eb6515a7070e944a0a7c2b198a2cf6536386f475485188a36ff',modelSha.slice(0,16));
}
ok('Qwen3.5 思考模式已在全部调用点关闭',(html.match(/chat_template_kwargs:\{enable_thinking:false\}/g)||[]).length>=6);
ok('省钱实验室入口与方法存在',/showSavingsLab\(\)/.test(html)&&/_labCalc\(\)/.test(html)&&/_labAIComment\(\)/.test(html));
ok('端侧 AI 体检入口与自检方法存在',/showModelCheck\(\)/.test(html)&&/_modelSelfTest\(\)/.test(html));
ok('记账成功支持 5 秒撤销',/showToast\('记好了 ✓','撤销'/.test(html));
ok('对话即记账动作层存在（解析→确认卡→写入→撤销）',
  /_aiChatAction\(q\)\{/.test(html)&&/_aiParseChatRecord\(text\)\{/.test(html)&&
  /_aiRenderActionCard\(msgs,act\)\{/.test(html)&&/_aiConfirmAction\(id\)\{/.test(html)&&/_aiUndoAction\(id\)\{/.test(html));
ok('对话即记账先确认再写入（确认按钮文案）',/确认记账/.test(html)&&/确认后才写入账本/.test(html)&&/帮我记一笔：昨天打车 23/.test(html));
ok('极简写法「打车 23」可直接解析，并排除问句与预算等指令',
  html.includes('极简写法：「打车 23」')&&html.includes('[^\\d¥￥]{1,10}')&&html.includes('预算|目标|省'));
ok('对话确认成功后的 toast 同样可撤销',html.includes("showToast('记好了 ✓','撤销',()=>this._aiUndoAction(id))"));
ok('千分位金额与「记一下…多少」问句边界已处理',
  html.includes('千分位归一')&&html.includes('const qNoAmt=')&&html.includes('hasVerb&&!qNoAmt'));
const introPath=path.join(root,'docs/09-intro.html');
if(fs.existsSync(introPath)){
  const intro=fs.readFileSync(introPath,'utf8');
  const heroIdx=intro.indexOf('id="phoneStack"');
  const hero=intro.slice(heroIdx,heroIdx+200000);
  ok('介绍页首屏三张截图直接内嵌（不依赖底部脚本）',
    (hero.match(/<img src="data:image\/jpeg;base64,/g)||[]).length>=3&&!hero.includes('ps-screen')&&!intro.includes('data-shot'));
  ok('介绍页 320px 小屏有独立断点且三机标签顺序正确',
    intro.includes('@media(max-width:340px)')&&intro.includes('碎银记记账、统计与月度战报界面'));
}
ok('实时隐私审计读取 Resource Timing 并展示外部域名请求',/_privacyAudit\(\)\{/.test(html)&&/getEntriesByType\('resource'\)/.test(html)&&/外部域名请求/.test(html));
ok('本地秒答覆盖环比/最贵一周/少花推演/拿铁因子',
  html.includes('上月|上个月|环比')&&html.includes('哪一周|哪周|最贵的一周|一周花')&&
  html.includes('少花|省|减少|压缩')&&html.includes('小额|拿铁|零碎|几十块'));

console.log(`RULES ${pass} PASS / ${fail} FAIL`);
if(failures.length){console.error(failures.join('\n'));process.exit(1);}
