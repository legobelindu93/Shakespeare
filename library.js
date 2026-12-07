'use strict';
const entries = grammar.flatMap((group,chapter) => group.items.map((item,number)=>({...item, chapter, id:chapter+'-'+number})));
const findEntry = id=>entries.find(r=>r.id===id);
const libraryKey = 'shakespeare.library.v1';
let practice = {results:{},saved:[],round:null};
try {
  const prior = JSON.parse(storage.getItem(libraryKey));
  if (prior?.results && Array.isArray(prior.saved)) practice=prior;
} catch {}
function persistLibrary() {
  try {storage.setItem(libraryKey,JSON.stringify(practice));}
  catch {document.querySelector('#warning').textContent='Stockage indisponible. Gardez cette fenêtre ouverte pour conserver la séance.';}
}
const normalize = s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'');
let term='', filter='all', chapter='all';
function resultsList() {
  const selection=entries.filter(r=>(chapter==='all'||r.chapter===Number(chapter)) &&
    (filter==='all'||(filter==='saved'?practice.saved.includes(r.id):practice.results[r.id]===false)) &&
    normalize([r.name,r.note,r.before,r.right,r.after].join(' ')).includes(normalize(term.trim())));
  return '<p class="result-count">'+selection.length+' fiche'+(selection.length===1?'':'s')+'</p>'+
    (selection.length?selection.map(r=>'<a class="entry" href="#fiche/'+r.id+'"><span>'+r.name+'<small>'+grammar[r.chapter].title+'</small></span><span aria-hidden="true">↗</span></a>').join(''):'<p>Aucune fiche pour cette sélection. Essayez un autre mot ou changez de filtre.</p>');
}
function library() {
  return '<h1>Grammaire anglaise</h1><p class="lede">Retrouvez une règle, vérifiez un usage et exercez-vous sur une phrase.</p><div class="tools"><label>Rechercher<input id="search" type="search" placeholder="Ex. condition, since, should…"></label><label>Chapitre<select id="chapter"><option value="all">Tous les chapitres</option>'+grammar.map((g,i)=>'<option value="'+i+'" '+(String(i)===chapter?'selected':'')+'>'+g.title+'</option>').join('')+'</select></label><label>Afficher<select id="filter">'+[['all','Toutes les fiches'],['saved','Mes favoris'],['errors','Mes erreurs']].map(([v,n])=>'<option value="'+v+'" '+(v===filter?'selected':'')+'>'+n+'</option>').join('')+'</select></label></div><div class="library-actions">'+(practice.round?'<a class="cta" href="#atelier">Reprendre ma série</a>':'<button data-library="series" class="cta">Pratiquer cette sélection</button>')+' <a href="GRAMMAIRE.md" download>Sommaire Markdown ↓</a></div><section id="matches" aria-live="polite">'+resultsList()+'</section>';
}
function lesson(id) {
  const r=findEntry(id);
  if (!r) return library();
  const g=grammar[r.chapter];
  return '<a class="back" href="#grammaire">← Grammaire</a><p class="folio">'+g.title+'</p><h1>'+r.name+'</h1><article class="sheet reading"><p>'+r.note+'</p><blockquote lang="en">'+r.before+'<b>'+r.right+'</b>'+r.after+'</blockquote><details><summary>Quatre autres exemples · '+bandOf(id)+'</summary>'+extraSentences[entries.indexOf(r)].map(frame=>'<p lang="en">'+frame.replace('~',r.right)+'</p>').join('')+'</details><div class="library-actions"><button class="cta" data-library="single" data-id="'+id+'">'+(practice.round?'Reprendre ma série':'Tester cette règle')+'</button><button data-library="bookmark" data-id="'+id+'" aria-pressed="'+practice.saved.includes(id)+'">'+(practice.saved.includes(id)?'Retirer des favoris':'Garder en favori')+'</button></div><p><a href="'+g.file+'" download>Télécharger le chapitre (.md)</a> · <a href="'+g.source+'" target="_blank" rel="noopener">Approfondir avec le British Council ↗</a></p></article>';
}
function quiz() {
  const s=practice.round;
  if (!s) return library();
  if (s.pos===s.ids.length) return '<h1>Série terminée</h1><section class="sheet"><h2>'+s.score+' / '+s.ids.length+' réponses justes</h2><p>Les notions à revoir se trouvent dans « Mes erreurs ».</p><button class="cta" data-library="finish">Retour à la grammaire</button></section>';
  const r=expandExample(s.ids[s.pos],s.variants?.[s.pos]||0);
  clockQuestion('library/'+r.id+'/'+s.pos+'/'+(s.variants?.[s.pos]||0));
  const options=s.flip[s.pos]?[r.right,r.other]:[r.other,r.right];
  return '<a class="back" href="#grammaire">← Grammaire</a><p class="folio">'+grammar[r.chapter].title+'</p><h1>Complétez la phrase.</h1><article class="sheet"><small>'+bandOf(r.id)+' · Phrase '+(s.pos+1)+' sur '+s.ids.length+'</small><progress max="'+s.ids.length+'" value="'+s.pos+'" aria-label="Avancement"></progress><blockquote lang="en">'+r.before+'<b>'+(s.choice===null?'_____':r.right)+'</b>'+r.after+'</blockquote><div class="options">'+options.map((v,i)=>'<button data-library="answer" data-option="'+i+'" lang="en" '+(s.choice===null?'':'disabled')+'>'+v+'</button>').join(' ')+'</div>'+(s.choice===null?'':'<div role="status" class="feedback"><b>'+(practice.results[r.id]?'Bien vu.':'La réponse est « '+r.right+' ».')+'</b><p>'+r.note+'</p>'+ruleLink(r.id)+'</div><button class="cta" data-library="advance">'+(s.pos+1===s.ids.length?'Voir mon résultat':'Continuer')+'</button>')+'</article>';
}
function updateLibrary() {
  const matches=document.querySelector('#matches');
  if(matches) {
    matches.innerHTML=resultsList();
    const start=document.querySelector('[data-library=series]');
    if(start) start.disabled=!matches.querySelector('.entry');
  }
}
document.addEventListener('input',e=>{if(e.target.id==='search'){term=e.target.value;updateLibrary();}});
document.addEventListener('change',e=>{
  if(e.target.id==='chapter') chapter=e.target.value;
  if(e.target.id==='filter') filter=e.target.value;
  updateLibrary();
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-library]');
  if(!b)return;
  const cmd=b.dataset.library,id=b.dataset.id;
  const s=practice.round;
  if(cmd==='bookmark'){
    practice.saved=practice.saved.includes(id)?practice.saved.filter(x=>x!==id):[...practice.saved,id];
  } else if(cmd==='single'||cmd==='series'){
    if(!s){
      const ids=cmd==='single'?[id]:Array.from(document.querySelectorAll('#matches .entry'),a=>a.hash.split('/')[1]);
      if(!ids.length)return;
      for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}
      const target=state.positioned?Math.round(globalScore(state.stats,learning.events)/25):0;
      ids.sort((a,b)=>Number(practice.results[b]===false)-Number(practice.results[a]===false)||Math.abs(bands.indexOf(bandOf(a))-target)-Math.abs(bands.indexOf(bandOf(b))-target));
      const subset=ids.slice(0,8);
      practice.round={ids:subset,variants:subset.map(id=>(practice.counts?.[id]||0)%5),flip:subset.map(()=>Math.random()<0.5),pos:0,choice:null,score:0};
    }
    location.hash='atelier';
  } else if(cmd==='answer' && s && s.choice===null){
    const r=expandExample(s.ids[s.pos],s.variants?.[s.pos]||0);
    const correct=Number(b.dataset.option)===(s.flip[s.pos]?0:1);
    s.choice=Number(b.dataset.option);s.score+=Number(correct);practice.results[r.id]=correct;practice.counts??={};practice.counts[r.id]=(practice.counts[r.id]||0)+1;recordStudy(r.id,correct);
  } else if(cmd==='advance' && s && s.choice!==null){s.pos++;s.choice=null;}
  else if(cmd==='finish'){practice.round=null;location.hash='grammaire';}
  persistLibrary();render();
  if(cmd==='answer')document.querySelector('[data-library="advance"]')?.focus();
});
