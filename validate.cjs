const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const ctx=vm.createContext({assert,console,storage:{getItem:()=>null},document:{addEventListener(){},documentElement:{dataset:{},style:{}}},window:{addEventListener(){}},setInterval(){}});
for(const f of ['lessons','grammar','examples','library','learning','drill-data','skills-data','studio','settings']){
 vm.runInContext(fs.readFileSync(path.join(__dirname,f+'.js'),'utf8'),ctx,{filename:f});
}
vm.runInContext(`
const seen=new Set();
function unique(q){assert.ok(typeof q==='string' && q.trim());const k=q.toLowerCase().trim();assert.ok(!seen.has(k),'Doublon : '+q);seen.add(k);}
assert.equal(entries.length,extraSentences.length);
entries.forEach((r,i)=>{
 assert.ok(r.name&&r.note&&r.right&&r.other&&r.right!==r.other);
 assert.ok(bands.includes(bandOf(r.id)));assert.equal(extraSentences[i].length,4);
 unique(r.before+r.right+r.after);
 for(const frame of extraSentences[i]){assert.equal(frame.split('~').length,2,frame);unique(frame.replace('~',r.right));}
});
for(const [title,note,...examples] of rules){
 assert.ok(title&&note);for(const [s,w,f] of examples){unique(s);assert.ok(w?s.split(' ').filter(t=>t===w).length===1&&f&&f!==w:!f);}
}
for(const [type,rows] of Object.entries(drillBank)){for(const [i,row] of rows.entries()){assert.ok(findEntry(drillRef(type,i)));assert.ok(row.every(v=>v.trim()));unique(row[0]+' '+row[1]);}}
for(const [type,rows] of Object.entries(skillBank)){for(const row of rows){assert.ok(findEntry(row.ref)&&bands.includes(row.band)&&row.text&&row.prompt&&row.note&&row.right&&row.right!==row.other);unique(type+' '+row.text+' '+row.prompt);}}
for(let i=0;i<5;i++){assert.equal(nextReview(i,true,0).due,[1,3,7,14,30][i]*86400000);}
assert.equal(nextReview(5,true,0).box,5);assert.equal(nextReview(4,false,0).box,3);assert.equal(nextReview(1,false,0).box,1);
assert.equal(globalScore([{stars:3}],[]),100);assert.equal(globalScore([{stars:0}],[]),0);assert.equal(globalScore([{stars:3}],[{ok:false}]),50);
assert.equal(plainAnswer("I'm tired!"),plainAnswer("I am tired."));
assert.equal(seen.size,783);console.log('783 exercices validés. Planification, traduction et score : OK.');
`,ctx);
