(function(root){
'use strict';
const MAX_STRIPS=26;
const isStrip=m=>m.type==='qpcr'&&m.layout==='strip';
const runId=m=>m.runId||m.id;
function shape(m){return isStrip(m)?{rows:Math.max(1,Math.min(MAX_STRIPS,Math.trunc(Number(m.stripCount))||1)),columns:8}:{rows:8,columns:12};}
function coords(m){const {rows,columns}=shape(m);return Array.from({length:rows*columns},(_,i)=>String.fromCharCode(65+Math.floor(i/columns))+(i%columns+1));}
function groupRuns(maps){
 const groups=new Map();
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
const api={MAX_STRIPS,isStrip,runId,shape,coords,groupRuns,assigned,visibleRows,mixGroups,mixMarkup};
if(typeof module==='object'&&module.exports)module.exports=api;else root.RNRuns=api;
})(globalThis);
