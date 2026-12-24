const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {spawnSync}=require('node:child_process');
const root=__dirname;
for(const file of ['app.js','questions.js']){
  const check=spawnSync(process.execPath,['--check',path.join(root,file)],{encoding:'utf8'});
  if(check.status!==0){process.stderr.write(check.stderr||check.stdout);process.exit(check.status||1)}
}
const sandbox={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'questions.js'),'utf8'),sandbox);
const novel=sandbox.window.JAMB_NOVEL||[];
const ids=new Set(),stems=new Set();
const issues=[];
for(const q of novel){
  if(ids.has(q.id))issues.push('duplicate ID '+q.id);ids.add(q.id);
  const stem=String(q.question||'').trim().toLowerCase();
  if(stems.has(stem))issues.push('duplicate stem '+q.id);stems.add(stem);
  if(!Array.isArray(q.options)||q.options.length!==4||new Set(q.options.map(x=>String(x).trim().toLowerCase())).size!==4)issues.push('invalid/repeated options '+q.id);
  if(!Number.isInteger(q.answer)||q.answer<0||q.answer>3)issues.push('invalid answer index '+q.id);
  if(!q.explanation)issues.push('missing explanation '+q.id);
}
const generic=novel.filter(q=>q.skill==='interpretation'||/^In the episode involving/i.test(q.question||'')).length;
console.log('Novel bank structural audit:',JSON.stringify({count:novel.length,uniqueIds:ids.size,uniqueStems:stems.size,structuralIssues:issues.length,genericInterpretationItems:generic}));
if(novel.length!==200||issues.length){console.error('Novel bank failed structural validation.',issues.slice(0,20));process.exit(1)}
const out=path.join(root,'dist');
fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(out,{recursive:true});
for(const file of ['index.html','styles.css','app.js','questions.js','manifest.json','sw.js'])fs.copyFileSync(path.join(root,file),path.join(out,file));
console.log('Built Favour JAMB Practice static CBT app.');
