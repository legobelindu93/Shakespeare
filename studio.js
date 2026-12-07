const studio=JSON.parse(storage.getItem('studio'))||{rounds:{},history:[]};
const types=['Examen blanc',...Object.keys(skillBank)];
const examType=types[0];
function validStudio(v){
 const validRow=(k,i)=>Number.isInteger(i)&&i>=0&&i<(k===examType?entries.length:skillBank[k].length);
 const valid=(k,s)=>types.includes(k)&&s&&Array.isArray(s.ids)&&s.ids.length>0&&s.ids.length<=50&&s.ids.every(i=>validRow(k,i))&&Number.isInteger(s.pos)&&s.pos>=0&&s.pos<=s.ids.length&&Array.isArray(s.answers)&&s.answers.every(a=>typeof a.ok==='boolean'&&typeof a.response==='string')&&Array.isArray(s.flip)&&Array.isArray(s.variants)&&s.variants.every(n=>Number.isInteger(n)&&n>=0&&n<=4);
 return v&&v.rounds&&Array.isArray(v.history)&&Object.entries(v.rounds).every(([k,s])=>valid(k,s))&&v.history.every(h=>valid(h.type,h));
}
function skillPath(k){return '#studio/'+types.indexOf(k);}
function studioMenu(){
 return '<h2>Examens et compétences</h2><div class="grid">'+types.map(k=>'<a class="card" href="'+skillPath(k)+'"><h3>'+k+'</h3>'+ (studio.rounds[k]?'Reprendre':k===examType?'50 questions · diagnostic final':skillBank[k][0].band+' · '+skillBank[k].length+' questions')+'</a>').join('')+'</div>';
}
function englishVoices(){return (window.speechSynthesis?.getVoices()||[]).filter(v=>/^en\b/i.test(v.lang));}
function speakText(text){
 if(!window.speechSynthesis){document.querySelector('#audio-status').textContent='Synthèse vocale indisponible sur cet appareil.';return;}
 const voices=englishVoices(),u=new SpeechSynthesisUtterance(text);
 u.voice=voices.find(v=>v.voiceURI===prefs.voice)||voices.find(v=>v.localService)||voices[0]||null;
 u.lang=u.voice?.lang||'en-GB';u.rate=.88;speechSynthesis.cancel();
 u.onerror=e=>{if(e.error!=='interrupted'&&e.error!=='canceled'&&document.querySelector('#audio-status'))document.querySelector('#audio-status').textContent='Lecture impossible. Vérifiez la voix anglaise dans les réglages.';};
 speechSynthesis.speak(u);
}
function getSkill(k,s,n){
 if(k!==examType)return skillBank[k][s.ids[n]];
 const base=entries[s.ids[n]],r=expandExample(base.id,s.variants[n]);
 return {text:r.before+' _____ '+r.after,prompt:'Complétez la phrase.',right:r.right,other:r.other,note:r.note,ref:r.id,band:bandOf(r.id)};
}
function studioView(k){
 if(!types.includes(k))return studioMenu();
 const s=studio.rounds[k];
 const head='<a href="#exercices">← Exercices</a><h1>'+k+'</h1>';
 if(!s)return head+'<section class="sheet"><p>'+(k===examType?'50 questions distinctes. Les corrections et le diagnostic sont disponibles à la fin.':k==='Compréhension écrite'?'Lisez chaque texte puis répondez à ses quatre questions.':'Travaillez cette compétence et consultez la correction après chaque réponse.')+'</p><button class="cta" data-study="begin">Commencer</button></section>';
 if(s.pos===s.ids.length)return head+studioReport(k,s)+'<button data-study="finish">Terminer et enregistrer le bilan</button>';
 const r=getSkill(k,s,s.pos),done=s.answers.length>s.pos,audio=['Dictée','Compréhension orale'].includes(k),typed=['Traduction','Dictée'].includes(k);
 const choices=s.flip[s.pos]?[r.right,r.other]:[r.other,r.right];
 clockQuestion('studio/'+k+'/'+s.pos+'/'+s.ids[s.pos]);
 const body=audio? '':'<blockquote lang="'+(k==='Traduction'?'fr':'en')+'">'+r.text+'</blockquote>';
 return head+'<article class="sheet"><small>'+r.band+' · Question '+(s.pos+1)+' / '+s.ids.length+'</small>'+body+((audio||k==='Prononciation')?'<p><button data-study="speak">Écouter</button> <span id="audio-status" role="status"></span></p>':'')+'<p>'+(typed?(audio?'Transcrivez la phrase entendue.':'Traduisez en anglais.'):r.prompt)+'</p>'+(typed?'<label>Votre réponse<input id="studio-text" lang="en" autocomplete="off" spellcheck="false" '+(done?'disabled':'')+'></label> '+(!done?'<button data-study="submit">Valider</button>':''):choices.map((v,i)=>'<button data-study="option" data-i="'+i+'" '+(done?'disabled':'')+'>'+v+'</button>').join(' '))+(done?'<div role="status" class="feedback">'+(k===examType?'Réponse enregistrée.':(s.answers[s.pos].ok?'Bien vu. ':'À revoir. ')+r.right.split('~')[0]+'. '+r.note+' '+studyLinks(k,s,s.pos,r))+'</div><button class="cta" data-study="next">Continuer</button>':'')+'</article>';
}
function studioReport(k,s){
 const wrong=s.answers.filter(a=>!a.ok).length;
 return '<section class="sheet"><h2>'+ (s.answers.length-wrong)+' / '+s.answers.length+'</h2><p>'+ (wrong?'À reprendre dans le carnet ci-dessous.':'Toutes les réponses sont justes.')+'</p>'+s.answers.map((a,i)=>{const r=getSkill(k,s,i);return a.ok?'':'<details><summary>'+r.band+' · '+findEntry(r.ref).name+'</summary><p>'+r.text+'</p><p>'+r.right.split('~')[0]+'. '+r.note+'</p>'+studyLinks(k,s,i,r)+'</details>';}).join('')+'</section>';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-study]');if(!b)return;
 const k=types[Number(location.hash.split('/')[1])];if(!k)return;
 const op=b.dataset.study;let s=studio.rounds[k];
 if(op==='begin'&&!s){
   const pool=k===examType?entries:skillBank[k];
   const ids=k==='Compréhension écrite'?pool.map((_,i)=>i):shuffleDrill(pool.map((_,i)=>i)).slice(0,k===examType?50:6);
   s=studio.rounds[k]={ids,pos:0,answers:[],flip:ids.map(()=>Math.random()<.5),variants:ids.map(()=>Math.floor(Math.random()*5)),draft:''};
 }else if(!s)return;
 else if(op==='finish'&&s.pos===s.ids.length){studio.history.unshift({...s,type:k,time:Date.now()});delete studio.rounds[k];location.hash='activite';}
 else if(op==='next'&&s.answers.length>s.pos){s.pos++;s.draft='';}
 else{
  const r=getSkill(k,s,s.pos);
  if(op==='speak'){speakText(r.text);return;}
  if(s.answers.length>s.pos)return;
  const response=op==='submit'?document.querySelector('#studio-text').value.trim():(s.flip[s.pos]?[r.right,r.other]:[r.other,r.right])[Number(b.dataset.i)];
  if(!response)return;
  const ok=r.right.split('~').some(a=>plainAnswer(a)===plainAnswer(response));
  s.answers.push({ok,response});recordStudy(r.ref,ok);
 }
 storeSection('studio',studio);render();
 document.querySelector('[data-study=next]')?.focus();
});
document.addEventListener('input',e=>{if(e.target.id==='studio-text'){const s=studio.rounds[types[Number(location.hash.split('/')[1])]];s.draft=e.target.value;storeSection('studio',studio);}});
window.addEventListener('hashchange',()=>window.speechSynthesis?.cancel());

function studyLinks(k,s,i,r){return (k===examType?'':'<a href="#repere/'+types.indexOf(k)+'/'+s.ids[i]+'">Fiche de correction</a> · ')+ruleLink(r.ref);}
function referenceView(path){const [,t,n]=path.split('/');const k=types[Number(t)],r=skillBank[k]?.[Number(n)];if(!r)return studioMenu();return '<a href="'+skillPath(k)+'">← '+k+'</a><h1>Fiche de correction</h1><section class="sheet"><blockquote>'+r.text+'</blockquote><p>'+r.right.split('~')[0]+'</p><p>'+r.note+'</p>'+ruleLink(r.ref)+'</section>';}
