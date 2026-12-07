function options(values,current){return values.map(v=>'<option '+(String(v)===String(current)?'selected':'')+'>'+v+'</option>').join('');}
function applyPreferences(){document.documentElement.dataset.theme=prefs.theme;document.documentElement.style.fontSize=prefs.size+'%';}
function voiceOptions(){
 const el=document.querySelector('#voice-select');if(!el)return;
 el.replaceChildren(new Option('Voix anglaise automatique',''));
 for(const v of englishVoices())el.add(new Option(v.name+' · '+v.lang+(v.localService?' · locale':''),v.voiceURI));
 el.value=prefs.voice;
}
function settingsPage(){
 return '<h1>Réglages</h1><section class="sheet settings"><h2>Mon entraînement</h2><label>Durée visée (minutes)<select data-pref="minutes">'+options([5,10,20],prefs.minutes)+'</select></label><label>Objectif quotidien (réponses)<select data-pref="goal">'+options([5,10,20,30],prefs.goal)+'</select></label><label>Thème<select data-pref="theme">'+options(['clair','sombre'],prefs.theme)+'</select></label><label>Taille du texte (%)<select data-pref="size">'+options([100,115,130],prefs.size)+'</select></label><label>Voix anglaise<select id="voice-select" data-pref="voice"></select></label><p>Une voix locale fonctionne aussi hors ligne.</p><button data-setting="reminder">'+(prefs.remind?'Désactiver':'Activer')+' le rappel quotidien</button><p>Le rappel fonctionne pendant que Shakespeare est ouverte.</p></section><section class="sheet settings"><h2>Ma sauvegarde</h2><button data-setting="export">Exporter ma progression (.json)</button><label>Importer une sauvegarde<input type="file" id="import-profile" accept=".json,application/json"></label><button data-setting="reset">Réinitialiser la progression</button><p id="settings-status" role="status"></p></section><a href="#methode">À propos de la méthode</a>';
}
function methodPage(){return '<h1>À propos de Shakespeare</h1><section class="sheet"><p>Shakespeare enseigne l’anglais aux francophones avec des exemples originaux. Le positionnement porte sur douze règles. Le score sur 100 combine la maîtrise de ces règles et la réussite récente. Les étiquettes A1 à C1 indiquent la difficulté pédagogique estimée des exercices. L’examen blanc fournit un diagnostic d’entraînement.</p><p>Une bonne réponse fait avancer la règle d’une boîte. Une erreur la fait reculer. Les rappels reviennent après 1, 3, 7, 14 ou 30 jours.</p><p>Références : <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference">British Council LearnEnglish</a> et <a href="https://dictionary.cambridge.org/grammar/british-grammar/">Cambridge English Grammar Today</a>.</p></section>';}
function globalScore(stats,events){
 const base=mastery(stats),recent=events.slice(-50);
 return recent.length?Math.round(.5*base+50*recent.filter(e=>e.ok).length/recent.length):base;
}
function dashboard(){
 const days=studyDays(),today=days[dayId(Date.now())]||0;
 return '<section class="shelf"><div><h2>'+ (state.positioned?globalScore(state.stats,learning.events)+' / 100':'Positionnement à effectuer')+'</h2><p>'+today+' / '+prefs.goal+' réponses aujourd’hui · '+streak(days)+' jour(s) de suite</p></div><a href="'+skillPath(examType)+'">Examen blanc</a></section>';
}
function studyStats(){
 const events=learning.events,days=studyDays(),misses={};
 for(const e of events)if(!e.ok&&findEntry(e.topic))misses[e.topic]=(misses[e.topic]||0)+1;
 const series=Array.from({length:30},(_,i)=>{const d=new Date();d.setDate(d.getDate()-29+i);const date=dayId(d),snapshot=events.filter(e=>dayId(e.time)===date).at(-1);return {date,n:days[date]||0,score:snapshot?.score};});
 const points=series.flatMap((v,i)=>v.score==null?[]:[(4+i*10)+','+(104-v.score)]);
 const peak=Math.max(1,...series.map(v=>v.n));
 const badges=[events.length>=1?'Première réponse':null,streak(days)>=3?'Trois jours de suite':null,events.length>=100?'Cent réponses':null,studio.history.some(h=>h.type===examType)?'Premier examen blanc':null].filter(Boolean);
 return dashboard()+'<section class="sheet"><h2>Les 30 derniers jours</h2><p>Réponses par jour</p><div class="bars">'+series.map(v=>'<i style="height:'+Math.max(3,60*v.n/peak)+'px" title="'+v.date+' · '+v.n+' réponses"></i>').join('')+'</div><p>Évolution du score sur 100</p><svg viewBox="0 0 300 110" width="100%" height="110" role="img" aria-label="Score de maîtrise sur trente jours"><polyline points="'+points.join(' ')+'" fill="none" stroke="currentColor" stroke-width="2"/>'+points.map(p=>{const [cx,cy]=p.split(',');return '<circle cx="'+cx+'" cy="'+cy+'" r="2" fill="currentColor"/>';}).join('')+'</svg><details><summary>Données par date</summary>'+series.filter(v=>v.n).map(v=>'<p>'+v.date+' · '+v.n+' réponses · '+v.score+'/100</p>').join('')+'</details><p>Temps moyen par réponse : '+(events.length?Math.round(events.reduce((n,e)=>n+e.ms,0)/events.length/1000)+' s':'—')+'</p><h3>Notions les plus manquées</h3>'+Object.entries(misses).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,n])=>'<p>'+ruleLink(k)+' · '+n+' erreur(s)</p>').join('')+'<p>'+badges.join(' · ')+'</p></section>'+studio.history.map(h=>'<details><summary>'+h.type+' · '+new Date(h.time).toLocaleDateString('fr-FR')+'</summary>'+studioReport(h.type,h)+'</details>').join('');
}
document.addEventListener('change',async e=>{
 const k=e.target.dataset.pref;
 if(k){prefs[k]=['size','goal','minutes'].includes(k)?Number(e.target.value):e.target.value;storeSection('preferences',prefs);applyPreferences();}
 if(e.target.id!=='import-profile'||!e.target.files.length)return;
 const status=document.querySelector('#settings-status');
 try{const file=e.target.files[0];if(file.size>25000000)throw Error('Fichier trop volumineux.');const p=JSON.parse(await file.text());if(!validProfile(p))throw Error('Format ou contenu invalide.');if(confirm('Remplacer votre progression par cette sauvegarde ?'))replaceProfile(p);}
 catch(err){status.textContent='Import refusé. '+err.message;}
 e.target.value='';
});
document.addEventListener('click',async e=>{
 const op=e.target.closest('[data-setting]')?.dataset.setting;if(!op)return;
 const status=document.querySelector('#settings-status');
 if(op==='reset'&&confirm('Effacer la progression de Shakespeare sur cet appareil ?'))replaceProfile(emptyProfile());
 if(op==='export'){
 const url=URL.createObjectURL(new Blob([JSON.stringify(exportProfile(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='shakespeare-'+dayId(Date.now())+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
 }
 if(op==='reminder'){
 try{if(!('Notification' in window))throw Error();prefs.remind=!prefs.remind && (await Notification.requestPermission())==='granted';storeSection('preferences',prefs);render();document.querySelector('#settings-status').textContent=prefs.remind?'Rappel activé.':'Rappel désactivé.';}catch{status.textContent='Notifications indisponibles dans ce navigateur.';}
 }
});
async function remind(){
 if(!prefs.remind||!('Notification' in window)||Notification.permission!=='granted')return;
 const today=dayId(Date.now());if(prefs.lastReminder===today||(studyDays()[today]||0)>=prefs.goal)return;
 try{const reg=await navigator.serviceWorker?.getRegistration();if(reg)await reg.showNotification('Shakespeare',{body:'Votre séance du jour vous attend.'});else new Notification('Shakespeare',{body:'Votre séance du jour vous attend.'});prefs.lastReminder=today;storeSection('preferences',prefs);}catch{}
}
window.speechSynthesis?.addEventListener('voiceschanged',voiceOptions);
setInterval(remind,60000);
applyPreferences();

function exportProfile(){
 const p=readProfile();Object.assign(p.data,{[key]:state,[libraryKey]:practice,[drillKey]:drills,preferences:prefs,learning,studio});return p;
}
