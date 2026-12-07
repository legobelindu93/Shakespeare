'use strict';
const app = document.querySelector('#app');
const key = 'shakespeare.atelier.v2';
const day = 86400000;
function load() {
  const initial = {positioned:false, stats:rules.map(()=>({stars:0, seen:0, due:0,box:0})), history:[], session:null};
  try {
    const current = JSON.parse(storage.getItem(key));
    if (current?.stats?.length === rules.length && Array.isArray(current.history)) return current;
    const old = JSON.parse(storage.getItem('shakespeare.practice.v1'));
    if (old?.seen?.length === 6 && old?.streak?.length === 6) {
      old.seen.forEach((seen,i) => {
        if (Number.isSafeInteger(seen) && seen > 0) initial.stats[i] = {seen,stars:Math.min(3,Number(old.streak[i])||0),due:Date.now()};
      });
    }
  } catch {}
  return initial;
}
const state = load();
for(const stat of state.stats)stat.box??=stat.seen?Math.max(1,Math.min(3,stat.stars)):0;
function save() {
  try { storage.setItem(key,JSON.stringify(state)); }
  catch { document.querySelector('#warning').textContent = 'Le stockage local est indisponible. Gardez cette page ouverte pour conserver la séance.'; }
}
const all = rules.map((_,i)=>i);
const acquired = ids => ids.filter(i=>state.stats[i].stars >= 3).length;
const due = () => all.filter(i=>state.stats[i].seen && state.stats[i].due <= Date.now());
const label = mode => mode === 'test' ? 'Positionnement' : mode === 'review' ? 'Révision' : chapters[Number(mode)].name;
const action = (name,text,primary=true) => '<button class="'+(primary?'cta':'')+'" data-action="'+name+'">'+text+'</button>';
function bestChapter() {
  const strength = chapter => chapter.ids.reduce((sum,id) => sum + state.stats[id].stars,0);
  return chapters.reduce((best,c,i) => strength(c) < strength(chapters[best]) ? i : best,0);
}
function home() {
  const session = state.session;
  const title = session ? label(session.mode) : state.positioned ? chapters[bestChapter()].name : 'Situez votre anglais.';
  const intro = session ? 'Retrouvez votre séance à la phrase '+Math.min(session.answers.length+1,session.total)+' sur '+session.total+'.' : state.positioned ? 'Votre prochaine séance donne la priorité aux règles qui demandent encore du travail.' : 'Douze phrases pour repérer vos acquis et choisir les règles à travailler en premier.';
  return '<h1>Mon parcours</h1>'+dashboard()+'<p><label>Durée de séance <select data-pref="minutes">'+options([5,10,20],prefs.minutes)+'</select> min</label> <a href="#revisions">Révisions uniquement</a></p><section class="hero"><div><span class="eyebrow">'+(session?'Séance en cours':state.positioned?'Séance conseillée':'Évaluation initiale')+'</span><h2>'+title+'</h2><p>'+intro+'</p>'+action(session?'resume':state.positioned?String(bestChapter()):'test',session?'Reprendre la séance →':state.positioned?'Commencer la séance →':'Faire le positionnement →')+'</div><aside><span class="big">'+acquired(all)+'/12</span>règles acquises</aside></section><div class="shelf"><div><h2>Bibliothèque de grammaire</h2><p>119 fiches et 595 phrases, des articles aux constructions avancées.</p></div><a href="#grammaire">Explorer les chapitres ↗</a></div><h2>Mes modules</h2><div class="grid">'+chapters.map((c,i)=>'<section class="card"><small>MODULE 0'+(i+1)+'</small><h3>'+c.name+'</h3><p>'+c.description+'</p><progress max="4" value="'+acquired(c.ids)+'" aria-label="Règles acquises"></progress><p>'+acquired(c.ids)+' / 4 règles acquises</p>'+(!session&&state.positioned?action(String(i),'Travailler ce module',false):'')+'</section>').join('')+'</div><h2>Révisions</h2><div class="row">'+(due().length?due().length+' règle(s) à revoir. ':'Vos prochains rappels apparaîtront ici.')+(due().length&&!session&&state.positioned?action('review','Réviser',false):'')+'</div>';
}
function start(mode) {
  if (!state.session) {
    const ids = mode==='test' ? chapters.flatMap(c=>c.ids) : mode==='review'?due():chapters[Number(mode)].ids;
    if (!ids.length) return;
    state.session={mode,ids,total:mode==='test'?ids.length:mode==='review'?ids.length:120,minutes:prefs.minutes,elapsed:0,answers:[],item:null,choice:null};
    prepare();
  }
  location.hash='seance';
  render();
}
function prepare() {
  const s=state.session;
  let id;
  if (s.mode==='test') id=s.ids[s.answers.length];
  else {
    const last=s.answers.at(-1)?.id;
    const candidates=s.mode==='review'?s.ids.filter(i=>!s.answers.some(a=>a.id===i)):s.ids.filter(i=>i!==last || s.ids.length===1);
    id=candidates.sort((a,b)=>state.stats[a].stars-state.stats[b].stars || state.stats[a].seen-state.stats[b].seen || a-b)[0];
  }
  const count=rules[id].length-2;
  // Vary the first example between rules, including correct sentences in the test.
  s.item={id,index:(state.stats[id].seen+[0,1,2,3,4][id%5])%count};
  s.choice=null; s.inspect=null;
  save();
}
// Un remplacement lexical se juge sur le mot entier. Pour les autres
// corrections, une lettre touchée ou le point d’insertion situe l’erreur.
const wholeWordChanges = new Set(['since/for','for/since','are/is','go/went','buys/bought','fly/flew','on/at','in/on','in/at','will/would','wrote/written']);
function errorZone(word, fix) {
  if (!word) return null;
  if (wholeWordChanges.has(word+'/'+fix)) return {whole:true};
  let start=0, end=word.length, next=fix.length;
  while(start<end && start<next && word[start]===fix[start]) start++;
  while(end>start && next>start && word[end-1]===fix[next-1]) {end--;next--;}
  return {start,end,added:fix.slice(start,next)};
}
function zoneHint(word,fix) {
  const z=errorZone(word,fix);
  if (!z) return 'La phrase est correcte.';
  if (z.whole) return 'Remplacez « '+word+' » par « '+fix+' ».';
  const position=z.start?'après « '+word.slice(0,z.start)+' »':'au début du mot';
  if(z.start===z.end) return 'Ajoutez « '+z.added+' » '+position+'.';
  const part=word.slice(z.start,z.end);
  return z.added?'Dans « '+word+' », remplacez « '+part+' » par « '+z.added+' ».':'Dans « '+word+' », retirez « '+part+' ».';
}
function markedWord(word,fix) {
  const z=errorZone(word,fix);
  if(z.whole) return '<mark>'+word+'</mark>';
  return word.slice(0,z.start)+'<mark>'+(word.slice(z.start,z.end)||'?')+'</mark>'+word.slice(z.end);
}
function picker(word) {
  let letters='';
  for(let i=0;i<=word.length;i++) {
    const where=i===0?'au début':i===word.length?'à la fin':'entre '+word[i-1]+' et '+word[i];
    letters+='<button class="gap" data-zone="gap" data-offset="'+i+'" aria-label="Lettre manquante '+where+'">┊</button>';
    if(i<word.length)letters+='<button class="letter" data-zone="letter" data-offset="'+i+'" aria-label="Caractère '+(i+1)+' : '+word[i]+'">'+word[i]+'</button>';
  }
  return '<section class="precision" aria-label="Localiser dans le mot"><b>Où se trouve l’erreur dans « '+word+' » ?</b><p>Cliquez sur une lettre à corriger, ou sur un trait pointillé là où il manque une lettre.</p><div class="letterbox">'+letters+'</div><button data-zone="whole">Le mot entier est à remplacer</button></section>';
}

const aimRadius = 9;
function placeAim(button,x,y) {
  const box=button.getBoundingClientRect();
  const marker=document.querySelector('#aim');
  marker.style.left=(x-box.left)+'px';
  marker.style.top=(y-box.top)+'px';
  button.append(marker);
  marker.hidden=false;
}
function aimAt(button,event) {
  const index=Number(button.dataset.word), s=state.session;
  const [,word,fix]=rules[s.item.id][s.item.index+2];
  const zone=errorZone(word,fix);
  const box=button.getBoundingClientRect();
  const point={x:(event.clientX-box.left)/box.width,y:(event.clientY-box.top)/box.height};
  let kind='miss', offset=-1;
  if(button.firstChild.textContent===word && zone) {
    if(zone.whole) kind='whole';
    else {
      const range=document.createRange();
      range.setStart(button.firstChild,zone.start);
      range.setEnd(button.firstChild,zone.end);
      const rect=range.getBoundingClientRect();
      const dx=Math.max(rect.left-event.clientX,0,event.clientX-rect.right);
      const dy=Math.max(rect.top-event.clientY,0,event.clientY-rect.bottom);
      if(Math.hypot(dx,dy)<=aimRadius) {
        kind=zone.start===zone.end?'gap':'letter';
        offset=zone.start;
      }
    }
  }
  answer(index,kind,offset,point);
}
function question() {
  const s=state.session;
  clockQuestion('core/'+s.mode+'/'+s.item.id+'/'+s.answers.length+(s.choice!==null?'/done':''));
  const [sentence,mistake,replacement]=rules[s.item.id][s.item.index+2];
  const words=sentence.split(' ');
  const done=s.choice!==null;
  const corrected=words.map(w=>w===mistake?replacement:w).join(' ');
  const feedback=done && s.mode!=='test' ? '<div class="feedback" role="status"><b>'+(s.answers.at(-1).ok?'Bien vu.':'À retenir.')+'</b><p lang="en">'+corrected+'</p><p>'+zoneHint(mistake,replacement)+'</p><p>'+rules[s.item.id][1]+'</p>'+ruleLink(rulePages[s.item.id])+'</div>':'';
  return '<a class="back" href="#parcours">← Mon parcours</a><h1>'+label(s.mode)+'</h1><section class="sheet"><small>Phrase '+(s.answers.length+(done?0:1))+(s.minutes&&s.mode!=='test'?' · séance de '+s.minutes+' min':' / '+s.total)+' · '+bandOf(rulePages[s.item.id])+'</small><progress max="'+s.total+'" value="'+s.answers.length+'" aria-label="Séance"></progress><p>Cliquez directement sur la faute. Si une lettre manque, visez sa place.</p><div class="sentence" lang="en">'+words.map((w,i)=>'<button data-word="'+i+'" '+(done?'disabled':'')+' class="'+(done&&s.mode!=='test'&&w===mistake?'marked ':'')+(s.choice===i||s.inspect===i?'picked':'')+'">'+ (done && s.mode!=='test' && w===mistake?markedWord(w,replacement):w)+'</button>').join(' ')+'<i id="aim" aria-hidden="true" hidden></i></div>'+(!done && Number.isInteger(s.inspect)?picker(words[s.inspect]):'')+(done?'':action('clean','Il n’y a pas de faute',false))+feedback+(done?action('next',s.answers.length===s.total?'Voir mon bilan →':'Phrase suivante →'):'')+(done && s.mode!=='test' && s.answers.length<s.total?action('end-session','Terminer ici',false):'')+'</section>';
}
function answer(index,kind,offset,point) {
  const s=state.session;
  if (!s || s.choice!==null) return;
  const {id,index:example}=s.item;
  const [sentence,error,fix]=rules[id][example+2];
  const zone=errorZone(error,fix);
  const hit=zone && (zone.whole ? kind==='whole' : zone.start===zone.end ? kind==='gap' && offset===zone.start : kind==='letter' && offset>=zone.start && offset<zone.end);
  const ok=index===-1?!error:sentence.split(' ')[index]===error && Boolean(hit);
  const stat=state.stats[id];
  stat.seen++;
  stat.stars=ok?Math.min(3,stat.stars+(s.mode==='test'?2:1)):0;
  Object.assign(stat,nextReview(stat.box,ok,Date.now()));
  if(s.minutes && s.mode!=='test'){s.elapsed=(s.elapsed||0)+Math.min(600000,activeQuestionTime());if(s.elapsed>=s.minutes*60000)s.total=s.answers.length+1;}
  recordStudy(rulePages[id],ok);
  s.choice=index; s.inspect=null;
  s.answers.push({id,example,ok,word:index,kind,offset,point});
  save();render();
  app.querySelector('[data-action="next"]')?.focus();
}
function finish() {
  const s=state.session;
  if (s.mode==='test') state.positioned=true;
  state.history.unshift({mode:s.mode,time:Date.now(),answers:s.answers});
  state.session=null;save();location.hash='bilan';render();
}
function summary() {
  const entry=state.history[0];
  if (!entry) return home();
  const missed=[...new Set(entry.answers.filter(a=>!a.ok).map(a=>a.id))];
  return '<h1>Bilan de séance</h1><section class="hero"><div><small>'+label(entry.mode)+'</small><h2>'+entry.answers.filter(a=>a.ok).length+' / '+entry.answers.length+' réponses justes</h2><p>'+(missed.length?'À retravailler en priorité : '+missed.map(i=>rules[i][0]).join(', ')+'.':'Toutes les phrases de cette séance ont été réussies.')+'</p><a href="#parcours">Retrouver mon parcours →</a></div></section><h2>Mes réponses</h2>'+entry.answers.map(({id,example,ok})=>{
    const [sentence,error,fix]=rules[id][example+2];
    return '<details><summary>'+(ok?'✓':'À revoir')+' · '+rules[id][0]+'</summary><p lang="en">'+sentence+'</p><p>'+(error?'Correction : <span lang="en">'+sentence.split(' ').map(w=>w===error?fix:w).join(' ')+'</span>':'La phrase est correcte.')+'</p><p>'+zoneHint(error,fix)+'</p><p>'+rules[id][1]+'</p>'+ruleLink(rulePages[id])+'</details>';
  }).join('');
}
function notebook() {
  return '<h1>Mon carnet</h1><p>Retrouvez les règles, un exemple et votre progression.</p>'+chapters.map(c=>'<h2>'+c.name+'</h2>'+c.ids.map(i=>{
    const [title,explanation,...examples]=rules[i];
    const sample=examples.find(e=>!e[1])[0];
    const stat=state.stats[i];
    return '<details><summary>'+title+' · '+(stat.seen?stat.stars+'/3':'À découvrir')+'</summary><p>'+explanation+'</p><p lang="en"><i>'+sample+'</i></p></details>';
  }).join('')).join('');
}
function activity() {
  return '<h1>Mon activité</h1><p>Bibliothèque : '+Object.keys(practice.results).length+' fiches pratiquées, dont '+Object.values(practice.results).filter(v=>v===false).length+' à revoir.</p><div class="grid"><div class="card"><h3>'+state.history.length+'</h3>Séances terminées</div><div class="card"><h3>'+state.stats.reduce((n,r)=>n+r.seen,0)+'</h3>Phrases travaillées</div><div class="card"><h3>'+acquired(all)+' / 12</h3>Règles acquises</div></div><h2>Historique</h2>'+(state.history.map(h=>'<div class="row"><time>'+new Date(h.time).toLocaleDateString('fr-FR')+'</time><b>'+label(h.mode)+'</b><br>'+h.answers.filter(a=>a.ok).length+' / '+h.answers.length+' réponses justes</div>').join('')||'<p>Votre première séance apparaîtra ici une fois terminée.</p>');
}
function render() {
  const page=location.hash.slice(1)||'parcours';
  if(!['seance','atelier'].includes(page)&&!page.startsWith('studio/')&&!page.startsWith('exercices/'))clockQuestion('pause');
  app.innerHTML=page.startsWith('repere/')?referenceView(page):page==='reglages'?settingsPage():page==='methode'?methodPage():page==='revisions'?reviewPage():page.startsWith('studio/')?studioView(types[Number(page.split('/')[1])]):page==='exercices'?drillMenu()+studioMenu():page.startsWith('exercices/')?drillScreen(page.split('/')[1]):page==='grammaire'?library():page.startsWith('fiche/')?lesson(page.slice(6)):page==='atelier'?quiz():page==='carnet'?notebook():page==='activite'?activity()+studyStats():page==='seance'&&state.session?question():page==='bilan'?summary():home();
  if(page==='reglages')voiceOptions();
  const draft=document.querySelector('#studio-text');if(draft)draft.value=studio.rounds[types[Number(page.split('/')[1])]]?.draft||'';
  const last=state.session?.answers.at(-1);
  const picked=app.querySelector('.sentence button.picked:disabled');
  if(picked && last?.point){const box=picked.getBoundingClientRect();placeAim(picked,box.left+last.point.x*box.width,box.top+last.point.y*box.height);}
  const typed=document.querySelector('#drill-text'); if(typed)typed.value=drills.rounds.formes.typed;
  const search=document.querySelector('#search'); if(search){search.value=term;updateLibrary();}
  const section=page.startsWith('studio/')?'exercices':page.startsWith('exercices/')?'exercices':page.startsWith('fiche/')||page==='atelier'?'grammaire':page==='seance'||page==='bilan'?'parcours':page;
  document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
app.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if (!button || button.disabled || (!button.hasAttribute('data-word')&&!button.dataset.zone&&!button.dataset.action) || (button.hasAttribute('data-library')||button.hasAttribute('data-drill'))) return;
  if (button.hasAttribute('data-word')) {
    if(event.detail || event.pointerType) return aimAt(button,event);
    state.session.inspect=Number(button.dataset.word); save(); render();
    app.querySelector('[data-zone]')?.focus({preventScroll:true}); return;
  }
  if(button.dataset.zone) return answer(state.session.inspect,button.dataset.zone,Number(button.dataset.offset));
  const command=button.dataset.action;
  if(command==='end-session' && state.session?.answers.length)return finish();
  if(command==='clean') return answer(-1);
  if(command==='next') {
    const s=state.session;
    if(s.answers.length===s.total) return finish();
    prepare();render();app.querySelector('[data-word]')?.focus();return;
  }
  start(command==='resume'?state.session.mode:command);
});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();app.focus();});
window.addEventListener('hashchange',()=>{render();app.focus({preventScroll:true});window.scrollTo(0,0)});
render();if(location.protocol !== 'file:' && 'serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js').catch(()=>{document.querySelector('#warning').textContent='Cache hors ligne indisponible sur cette origine.';});
}
