(function(root){
'use strict';
const MAX_STRIPS=26;
const isStrip=m=>m.type==='qpcr'&&m.layout==='strip';
const runId=m=>m.runId||m.id;
function shape(m){return isStrip(m)?{rows:Math.max(1,Math.min(MAX_STRIPS,Math.trunc(Number(m.stripCount))||1)),columns:8}:{rows:8,columns:12};}
function coords(m){const {rows,columns}=shape(m);return Array.from({length:rows*columns},(_,i)=>String.fromCharCode(65+Math.floor(i/columns))+(i%columns+1));}
function groupRuns(maps,runIds=[]){
 const groups=new Map(runIds.map(id=>[id,{id,maps:[]}]));
 for(const m of maps){if(m.type!=='qpcr')continue;const id=runId(m);if(!groups.has(id))groups.set(id,{id,maps:[]});groups.get(id).maps.push(m);}
 return [...groups.values()].map(group=>({...group,maps:group.maps.slice().sort((a,b)=>Number(isStrip(a))-Number(isStrip(b)))}));
}
function assigned(w){return !!(String(w?.sample||'').trim()||String(w?.target||'').trim());}
function visibleRows(m){
 const {rows,columns}=shape(m),keys=coords(m);
 return Array.from({length:rows},(_,row)=>({row,keys:keys.slice(row*columns,(row+1)*columns)})).filter(r=>!isStrip(m)||r.keys.some(k=>assigned(m.wells[k])));
}
function mixGroups(maps){
 const counts=new Map();let unassigned=0;
 for(const m of maps){if(m.type!=='qpcr')continue;for(const key of coords(m)){
  const w=m.wells[key],sample=String(w?.sample||'').trim();
  if(sample)counts.set(sample,(counts.get(sample)||0)+1);
  else if(assigned(w))unassigned++;
 }}
 const grouped=new Map();
 for(const [sample,wells] of counts){if(!grouped.has(wells))grouped.set(wells,[]);grouped.get(wells).push(sample);}
 return {groups:[...grouped].map(([wells,samples])=>({wells,samples,sybr:(wells*11).toFixed(1),cdna:(wells*66/10).toFixed(1),total:(wells*176/10).toFixed(1)})),unassigned};
}
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mixMarkup(maps){
 const {groups,unassigned}=mixGroups(maps);
 return '<h4>qPCR Master Mix</h4><p class="muted">Per sample · 10% excess · assigned wells across this run</p>'+
 (groups.length?groups.map(g=>'<div class="run-mix-group"><h4>'+esc(g.samples.join(', '))+'</h4><p class="muted">'+g.wells+' wells per sample</p><div class="table-overflow"><table><thead><tr><th>Reagent</th><th>Volume (µL)</th></tr></thead><tbody><tr><td>SYBR Green</td><td><strong>'+g.sybr+'</strong></td></tr><tr><td>cDNA</td><td><strong>'+g.cdna+'</strong></td></tr><tr><td><strong>Total</strong></td><td><strong>'+g.total+'</strong></td></tr></tbody></table></div></div>').join(''):'<p class="muted">Assign a sample to wells to calculate Master Mix.</p>')+
 (unassigned?'<p class="notice">'+unassigned+' well(s) have a target but no sample; excluded from Master Mix.</p>':'');
}
// Target ink is independent of the sample background. One palette per note.
function hslHex(h,s,l){
 const a=s*Math.min(l,1-l), f=n=>{
  const k=(n+h/30)%12;
  return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0');
 };
 return '#'+f(0)+f(8)+f(4);
}
function luminance(hex){
 const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
 return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
}
function targetColors(maps){
 const names=new Set();
 for(const m of maps){
  if(m.type!=='qpcr')continue;
  for(const raw of String(m.targetList||'').split(',')){const name=raw.trim();if(name)names.add(name);}
  for(const w of Object.values(m.wells||{})){const name=String(w?.target||'').trim();if(name)names.add(name);}
 }
 const hues=[0,222,145,282,30,185,326,76,248,111,355,199];
 const colors=new Map(),lightUsed=new Set(),darkUsed=new Set();
 let i=0;
 for(const name of names){
  for(;;i++){
   const cycle=Math.floor(i/hues.length);
   const h=(hues[i%hues.length]+cycle*137.508)%360;
   const sat=[.88,.70,.98,.54][cycle%4];
   let l=[.29,.24,.32,.21][cycle%4],d=[.77,.84,.71,.88][cycle%4];
   let light=hslHex(h,sat,l),dark=hslHex(h,sat,d);
   // Keep at least 4.5:1 on the existing pale sample palette, and on dark empty wells.
   while(luminance(light)>.075){l-=.008;light=hslHex(h,sat,l);}
   while(luminance(dark)<.49){d+=.008;dark=hslHex(h,sat,d);}
   if(lightUsed.has(light)||darkUsed.has(dark))continue;
   colors.set(name,{light,dark});lightUsed.add(light);darkUsed.add(dark);i++;break;
  }
 }
 return colors;
}
const api={MAX_STRIPS,isStrip,runId,shape,coords,groupRuns,assigned,visibleRows,mixGroups,mixMarkup,targetColors};
if(typeof module==='object'&&module.exports)module.exports=api;else root.RNRuns=api;
})(globalThis);
