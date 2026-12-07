'use strict';
const vaultName='shakespeare.profile.v3';
const sections=['shakespeare.atelier.v2','shakespeare.library.v1','shakespeare.exercises.v1','shakespeare.practice.v1','preferences','learning','studio'];
function emptyProfile(){return {app:'Shakespeare',version:3,data:{}};}
let memoryProfile=emptyProfile();
function readProfile(){
  try{
    const raw=localStorage.getItem(vaultName);
    if(raw)return JSON.parse(raw);
    const profile=emptyProfile();
    for(const k of sections.slice(0,4)){const v=localStorage.getItem(k);if(v)profile.data[k]=JSON.parse(v);}
    return profile;
  }catch{return memoryProfile;}
}
const storage={
 getItem(k){return JSON.stringify(readProfile().data[k]??null);},
 setItem(k,v){const p=readProfile();p.data[k]=JSON.parse(v);localStorage.setItem(vaultName,JSON.stringify(p));memoryProfile=p;}
};
function storeSection(k,v){try{storage.setItem(k,JSON.stringify(v));}catch{document.querySelector('#warning').textContent='Sauvegarde indisponible sur cet appareil. Exportez votre progression.';}}
function validProfile(p){
  if(!p||p.app!=='Shakespeare'||p.version!==3||!p.data||Array.isArray(p.data)||typeof p.data!=='object')return false;
  const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
  const nat=n=>Number.isSafeInteger(n)&&n>=0;
  const arr=(v,max,test)=>Array.isArray(v)&&v.length<=max&&v.every(test);
  const safe=v=>typeof v==='string'?!/[<>&"\x00-\x08]/.test(v):v===null||typeof v!=='object'||Object.keys(v).every(k=>!['__proto__','constructor','prototype'].includes(k)&&safe(k)&&(['typed','draft','response','voice'].includes(k)&&typeof v[k]==='string'?true:safe(v[k])));
  if(!Object.keys(p.data).every(k=>sections.includes(k))||!safe(p.data))return false;
  const a=p.data[sections[0]],l=p.data[sections[1]],d=p.data[sections[2]],f=p.data.preferences,t=p.data.learning,x=p.data.studio;
  const rule=n=>nat(n)&&n<rules.length;
  const mode=m=>['test','review','0','1','2',0,1,2].includes(m);
  const answer=v=>obj(v)&&rule(v.id)&&nat(v.example)&&v.example<rules[v.id].length-2&&typeof v.ok==='boolean';
  if(a && !(obj(a)&&typeof a.positioned==='boolean'&&a.stats?.length===rules.length&&a.stats.every(v=>obj(v)&&nat(v.stars)&&v.stars<=3&&nat(v.seen)&&nat(v.due)&&(v.box===undefined||nat(v.box)&&v.box<=5))&&arr(a.history,100000,v=>obj(v)&&mode(v.mode)&&nat(v.time)&&arr(v.answers,150,answer))&&(!a.session||mode(a.session.mode)&&arr(a.session.ids,12,rule)&&a.session.ids.length&&rule(a.session.item?.id)&&nat(a.session.item.index)&&a.session.item.index<rules[a.session.item.id].length-2&&nat(a.session.total)&&a.session.total<=150&&arr(a.session.answers,a.session.total,answer))))return false;
  const entry=id=>typeof id==='string'&&Boolean(findEntry(id));
  if(l && !(obj(l)&&obj(l.results)&&Object.entries(l.results).every(([k,v])=>entry(k)&&typeof v==='boolean')&&arr(l.saved,119,entry)&&(!l.round||arr(l.round.ids,119,entry)&&l.round.ids.length&&nat(l.round.pos)&&l.round.pos<=l.round.ids.length&&Array.isArray(l.round.flip)&&nat(l.round.score))))return false;
  if(l?.counts && (!obj(l.counts)||!Object.entries(l.counts).every(([id,n])=>entry(id)&&nat(n))))return false;
  if(l?.round && (l.round.flip.length!==l.round.ids.length||!l.round.flip.every(v=>typeof v==='boolean')||l.round.variants && (!arr(l.round.variants,l.round.ids.length,n=>nat(n)&&n<=4)||l.round.variants.length!==l.round.ids.length)))return false;
  if(d && !(obj(d)&&obj(d.rounds)&&Object.entries(d.rounds).every(([k,v])=>Object.hasOwn(drillBank,k)&&v&&arr(v.ids,100,n=>nat(n)&&n<drillBank[k].length)&&nat(v.pos)&&v.pos<=v.ids.length&&Array.isArray(v.tiles)&&Array.isArray(v.selected)&&typeof v.typed==='string')&&arr(d.history,100000,v=>v&&Object.hasOwn(drillBank,v.type)&&nat(v.total)&&nat(v.score))))return false;
  if(f && !(obj(f)&&[5,10,20].includes(f.minutes)&&[5,10,20,30].includes(f.goal)&&['clair','sombre'].includes(f.theme)&&[100,115,130].includes(f.size)&&typeof f.voice==='string'))return false;
  if(t && !(obj(t)&&arr(t.events,1000000,e=>obj(e)&&nat(e.time)&&nat(e.ms)&&typeof e.ok==='boolean'&&typeof e.topic==='string'&&nat(e.score))))return false;
  if(x && !validStudio(x))return false;
  const old=p.data[sections[3]];if(old&&(!obj(old)||!arr(old.seen,6,nat)||old.seen.length!==6||!arr(old.streak,6,nat)||old.streak.length!==6))return false;
  return true;
}
function replaceProfile(profile){
 if(!validProfile(profile))throw Error('Fichier incompatible ou données invalides.');
 localStorage.setItem(vaultName,JSON.stringify(profile));location.reload();
}
