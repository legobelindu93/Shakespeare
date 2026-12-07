const drillKey='shakespeare.exercises.v1';
let drills={rounds:{},history:[]};
try {
  const prior=JSON.parse(storage.getItem(drillKey));
  if(prior?.rounds && Array.isArray(prior.history)) drills=prior;
} catch {}
function shuffleDrill(values) {
  const result=[...values];
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [result[i],result[j]]=[result[j],result[i]];
  }
  return result;
}
function drillButton(op,label,value='',disabled=false){
  return '<button data-drill="'+op+'" data-value="'+value+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
}
function drillMenu(){
  return '<h1>Exercices</h1><p>Choisissez une série de six questions.</p><div class="grid">'+Object.entries(drillTypes).map(([type,[title,description]])=>'<article class="card"><h2>'+title+'</h2><p>'+description+'</p><p>'+drillBank[type].length+' exercices</p>'+drillButton('open',drills.rounds[type]?'Reprendre':'Commencer',type)+'</article>').join('')+'</div>';
}
function prepareDrill(type,s){
  const row=drillBank[type][s.ids[s.pos]];
  s.selected=[];s.result=null;s.typed='';
  const tokens=type==='ordre'?row[1].split(' '):type==='vocab'?row.slice(2):type==='ponctuation'?row.slice(2):[];
  s.tiles=shuffleDrill(tokens);
  if(type==='ordre' && s.tiles.join(' ')===row[1])s.tiles.push(s.tiles.shift());
}
function drillScreen(type){
  const s=drills.rounds[type];
  if(!s)return drillMenu();
  const heading='<a class="back" href="#exercices">← Exercices</a><h1>'+drillTypes[type][0]+'</h1>';
  if(s.pos===s.ids.length)return heading+'<article class="sheet"><h2>'+s.score+' / '+s.ids.length+' réponses justes</h2>'+drillButton('finish','Terminer')+'</article>';
  clockQuestion('drill/'+type+'/'+s.pos+'/'+s.ids[s.pos]);
  const row=drillBank[type][s.ids[s.pos]],done=s.result!==null;
  let body='';
  if(type==='ordre'){
    body='<p>Traduisez en sélectionnant les mots dans l’ordre. Touchez un mot placé pour le retirer.</p><blockquote>'+row[0]+'</blockquote><div class="assembly" aria-label="Votre phrase" lang="en">'+(s.selected.map((n,i)=>drillButton('remove',s.tiles[n],i,done)).join(' ')||'Votre phrase…')+'</div><div class="options" lang="en">'+s.tiles.map((w,i)=>drillButton('pick',w,i,done||s.selected.includes(i))).join(' ')+'</div>';
    if(!done)body+=drillButton('check','Vérifier','',s.selected.length!==s.tiles.length);
  }else if(type==='formes'){
    body='<p>'+row[0]+'</p><blockquote lang="en">'+row[1]+'</blockquote><label>Votre réponse <input id="drill-text" lang="en" autocomplete="off" spellcheck="false" '+(done?'disabled':'')+'></label>';
    if(!done)body+=drillButton('check','Vérifier','',!s.typed.trim());
  }else{
    const vocab=type==='vocab';
    body='<p>'+(vocab?'Que signifie « '+row[1]+' » ici ?':row[0])+'</p><blockquote lang="en">'+(vocab?row[0]:row[1])+'</blockquote><div class="options">'+s.tiles.map((v,i)=>drillButton('option',v,i,done)).join(' ')+'</div>';
  }
  if(done){
    const solution=type==='ordre'?row[1]:type==='vocab'?row[1]+' signifie « '+row[2]+' ».':type==='formes'?row[1].replace('___',row[2]):row[1].includes('___')?row[1].replace('___',row[2]):row[1]+row[2];
    body+='<div class="feedback" role="status"><b>'+(s.result?'Bien vu.':'À retenir.')+'</b><p>'+solution+'</p><p>'+findEntry(drillRef(type,s.ids[s.pos])).note+'</p>'+ruleLink(drillRef(type,s.ids[s.pos]))+'</div>'+drillButton('next',s.pos+1===s.ids.length?'Voir mon résultat':'Continuer');
  }
  return heading+'<article class="sheet drill"><small>'+bandOf(drillRef(type,s.ids[s.pos]))+' · Question '+(s.pos+1)+' sur '+s.ids.length+'</small>'+body+'</article>';
}
function saveDrills(){
  try{storage.setItem(drillKey,JSON.stringify(drills));}catch{document.querySelector('#warning').textContent='Stockage local indisponible.';}
}
document.addEventListener('input',e=>{
  if(e.target.id!=='drill-text')return;
  const s=drills.rounds.formes;
  if(s && s.result===null){s.typed=e.target.value;saveDrills();document.querySelector('[data-drill=check]').disabled=!s.typed.trim();}
});
document.addEventListener('keydown',e=>{if(e.target.id==='drill-text' && e.key==='Enter')document.querySelector('[data-drill=check]:enabled')?.click();});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-drill]');
  if(!b||b.disabled)return;
  const op=b.dataset.drill,value=b.dataset.value,type=op==='open'?value:location.hash.split('/')[1];
  if(!Object.hasOwn(drillBank,type))return;
  let s=drills.rounds[type];
  if(op==='open'){
    if(!s){
      const ids=shuffleDrill(drillBank[type].map((_,i)=>i)).slice(0,6);
      s=drills.rounds[type]={ids,pos:0,score:0};prepareDrill(type,s);
    }
    location.hash='exercices/'+type;
  }else if(!s)return;
  else if(op==='finish' && s.pos===s.ids.length){
    drills.history.unshift({type,score:s.score,total:s.ids.length});
    delete drills.rounds[type];location.hash='exercices';
  }else if(op==='next' && s.result!==null && s.pos<s.ids.length){
    s.pos++;if(s.pos<s.ids.length)prepareDrill(type,s);
  }else if(s.result===null){
    const row=drillBank[type][s.ids[s.pos]];
    if(op==='pick')s.selected.push(Number(value));
    else if(op==='remove')s.selected.splice(Number(value),1);
    else if(op==='check'||op==='option'){
      const response=type==='ordre'?s.selected.map(i=>s.tiles[i]).join(' '):type==='formes'?s.typed.trim().toLowerCase():s.tiles[Number(value)];
      const alternatives={'The film had already started.':['The film already had started.','The film had started already.']};
      s.result=type==='ordre'?[row[1],...(alternatives[row[1]]||[])].some(a=>a.toLowerCase().replace(/[.?]/g,'')===response.toLowerCase().replace(/[.?]/g,'')):response===row[2];
      if(s.result)s.score++;recordStudy(drillRef(type,s.ids[s.pos]),s.result);
    }
  }
  saveDrills();render();
  if(op==='check'||op==='option')document.querySelector('[data-drill=next]')?.focus();
});
