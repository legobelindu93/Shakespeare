const intervals=[1,3,7,14,30];
function nextReview(box,ok,now){
 const next=ok?Math.min(5,box+1):Math.max(1,box-1);
 return {box:next,due:now+intervals[next-1]*86400000};
}
function mastery(stats){return Math.round(100*stats.reduce((n,s)=>n+s.stars,0)/(3*stats.length||1));}
function plainAnswer(text){return text.normalize('NFKC').toLowerCase().replace(/’/g,"'").replace(/\bi'm\b/g,'i am').replace(/\bcan't\b/g,'cannot').replace(/\bdon't\b/g,'do not').replace(/\bwe're\b/g,'we are').replace(/[.,!?;:]/g,'').trim().replace(/\s+/g,' ');}
const rulePages=['3-0','3-7','0-3','4-0','0-2','3-3','1-2','2-5','8-0','6-2','7-8','4-6'];
const bands=['A1','A2','B1','B2','C1'];
const levelsByChapter=['111111112222222322','1112221212','122122222233','112222233322333233','1122332334','2232333433','112322122','2333332344333334','1122222545455454'];
function bandOf(id){const [c,i]=id.split('-').map(Number);return bands[Number(levelsByChapter[c]?.[i]||3)-1];}
function dayId(time){const d=new Date(time);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
const prefs=JSON.parse(storage.getItem('preferences'))||{minutes:10,goal:10,theme:'clair',size:100,voice:'',remind:false};
const learning=JSON.parse(storage.getItem('learning'))||{events:[]};
let questionSince=Date.now();
let questionElapsed=0;
function activeQuestionTime(){return Math.max(0,questionElapsed+(document.hidden?0:Date.now()-questionSince));}
document.addEventListener('visibilitychange',()=>{if(document.hidden)questionElapsed+=Date.now()-questionSince;questionSince=Date.now();});
let clockKey='';
function clockQuestion(id){if(id!==clockKey){clockKey=id;questionElapsed=0;questionSince=Date.now();}}
function recordStudy(topic,ok){
 learning.events.push({topic,ok:Boolean(ok),time:Date.now(),ms:Math.min(600000,activeQuestionTime()),score:mastery(state.stats)});
 learning.events.at(-1).score=globalScore(state.stats,learning.events);storeSection('learning',learning);questionElapsed=0;questionSince=Date.now();
}
function studyDays(){const result={};for(const e of learning.events){const k=dayId(e.time);result[k]=(result[k]||0)+1;}return result;}
function streak(days){const d=new Date();if(!days[dayId(d)])d.setDate(d.getDate()-1);let n=0;while(days[dayId(d)]){n++;d.setDate(d.getDate()-1);}return n;}
function expandExample(id,index){const r=findEntry(id);if(!index)return r;const frame=extraSentences[entries.indexOf(r)][index-1];const [before,after]=frame.split('~');return {...r,before,after};}
function ruleLink(id){return '<a href="#fiche/'+id+'">'+findEntry(id).name+'</a>';}

function reviewPage(){
 const ids=due();
 const scheduled=state.stats.map((s,i)=>({s,i})).filter(o=>o.s.seen).sort((a,b)=>a.s.due-b.s.due);
 return '<h1>Révisions uniquement</h1><p>'+ids.length+' règle(s) arrivée(s) à échéance.</p>'+(state.session?action('resume','Reprendre la séance en cours'):ids.length?action('review','Réviser les règles dues'):'')+scheduled.map(({s,i})=>'<div class="row">'+ruleLink(rulePages[i])+' · boîte '+s.box+' · '+new Date(s.due).toLocaleDateString('fr-FR')+'</div>').join('');
}
const drillRefs={
 ordre:'3-0 3-2 3-0 1-7 6-1 6-0 6-0 3-5 6-0 2-0 2-8 0-2 4-2 5-5 3-8 4-1 1-1 6-4 8-1 3-5',
 ponctuation:'6-0 1-0 8-11 8-11 8-11 7-1 0-12 0-12 0-17 7-5 6-4 6-2 8-11 8-11 0-12 0-17',
 formes:'3-3 3-5 3-0 3-1 0-0 2-5 3-3 4-6 2-3 0-0 2-6 3-0 3-1 3-5 3-3 0-0 3-3 3-5',
 vocab:'5-5 0-1 8-2 0-16 2-3 0-1 0-2 0-1 0-1 2-8 3-3 5-6 3-3 2-2 2-0 5-6 0-1 2-0'
};
function drillRef(type,i){return drillRefs[type].split(' ')[i];}
