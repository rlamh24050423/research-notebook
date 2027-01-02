'use strict';
const $ = id => document.getElementById(id);
const view = $('view');
const Runs=window.RNRuns;
const ARCHIVE_START = '2026-12-01';
const tabs = [['overview','Overview'],['experiments','Experiments'],['cellplate','Cell Plate'],['staining','Staining Layout'],['calculator','cDNA Synthesis'],['qpcr','qRT-PCR'],['plates','Plate View'],['merger','Data Merger'],['analysis','Analysis'],['primer','Primer Designer'],['document','Document']];
const CELL_PLATE_KEY='Cell Plate', GENE_KEY='Gene Library';
const cellPlateTypes={
  well6:{label:'6-well',rows:2,columns:3},
  well12:{label:'12-well',rows:3,columns:4},
  well24:{label:'24-well',rows:4,columns:6},
  well48:{label:'48-well',rows:6,columns:8},
  well96:{label:'96-well',rows:8,columns:12},
  dish:{label:'Cell culture dish',rows:1,columns:1},
  slide8:{label:'8-well slide',rows:2,columns:4}
};
const mapTypes = {if96:'96-well Staining Plate',slide:'Glass Slide',qpcr:'96-well qRT-PCR Plate',if8:'Archived 8-well Plate'};
const palette = ['#a97977','#ba9654','#77967a','#8b7da1','#658a9b'];
const wellColors = ['#e6eee3','#f0e4f1','#faedd3','#dfeef3','#f7e5df','#e4e7f8'];
const seoulToday = (now=new Date()) => {
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(part=>[part.type,part.value]));
  return parts.year+'-'+parts.month+'-'+parts.day;
};
const today=seoulToday();
const newId = () => globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2);
const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const record = object => object!==null&&typeof object==='object'&&!Array.isArray(object);
const textFields = (data,keys) => Object.fromEntries(keys.map(key=>[key,String(data[key]??'')]));
const dateValid = date => typeof date==='string'&&/^\d{4}-\d\d-\d\d$/.test(date)&&Number.isFinite(Date.parse(date))&&new Date(date).toISOString().slice(0,10)===date;
const archiveDateValid = date => dateValid(date)&&date>=ARCHIVE_START;
const getCalendarToday = (now=new Date()) => {const date=seoulToday(now);return date<ARCHIVE_START?ARCHIVE_START:date;};
const firstNoteDate=getCalendarToday();
const noteFor = date => ({date,title:'',objective:'',results:'',discussion:'',future:'',batches:[],tasks:[],maps:[],qpcrRuns:[],panels:[],photos:[],samples:[],targets:[]});
const batchFor = () => ({id:newId(),name:'',start:'',samples:'',conditions:'',history:'',protocol:'',checked:false,deleted:false,completedOn:''});
const mapFor = type => ({id:newId(),type,title:'',columns:4,wells:{},...(type==='qpcr'?{sampleList:'',targetList:'',layout:'plate'}:{})});
const activeNote = () => state.notes[state.active];
const collectionItem = (kind,id) => activeNote()[kind].find(item=>item.id===id);
const mapById = id => collectionItem('maps',id);
const pad = value => String(value).padStart(2,'0');
const imageData = data => typeof data==='string' && /^data:image\/[a-z0-9.+-]+;base64,[a-z0-9+/=\r\n]+$/i.test(data);
let state={version:2,active:firstNoteDate,notes:{[firstNoteDate]:noteFor(firstNoteDate)},deletedDates:[],cellPlates:[],cellPlatesUpdatedAt:'',genes:[]};
let tab='overview', editingDocument=false, documentPage=0, documentObserver;
let photoDate='', printSelection=null, imagePending=false, clipboardReading=false;
let cellSelected=new Map();
let selected=new Map(), anchors=new Map(), folds=new Map(), activeDrag=null;
let archiveMonth=firstNoteDate.slice(0,7);
let menuDate='', menuTrigger=null, copyMode='note';
function records(items){
  if(!Array.isArray(items)||items.some(item=>!record(item)||typeof item.id!=='string'||!item.id||item.id.includes('/'))||
    new Set(items.map(item=>item.id)).size!==items.length) throw Error('A saved record contains an invalid list.');
  return items;
}
function antibodiesOf(data){
  if(!Array.isArray(data)) return [];
  return data.filter(record).map(item=>textFields(item,['gene','host','wavelength']));
}
const antibodyText = rows => (rows||[]).map(row=>[row.gene,row.host,row.wavelength].filter(Boolean).join(' / ')).filter(Boolean).join('\n');
function shape(map){
  if(map.type==='qpcr') return Runs.shape(map);
  if(map.type==='slide') return {rows:2,columns:map.columns};
  if(map.type==='if8') return {rows:2,columns:4};
  return {rows:8,columns:12};
}
function coords(map){
  const {rows,columns}=shape(map);
  return Array.from({length:rows*columns},(_,i)=>String.fromCharCode(65+Math.floor(i/columns))+(i%columns+1));
}
function mapHasData(map){return Object.keys(map.wells).length>0||Object.keys(map.archivedWells||{}).length>0;}
function dayValue(start,date){
  if(!dateValid(start)||!dateValid(date)) return '—';
  return 'Day '+Math.round((Date.parse(date)-Date.parse(start))/86400000);
}
function cellCoords(type){
  if(typeof type==='object'){if(type.type==='dish')return Array.from({length:type.dishCount||1},(_,i)=>'A'+(i+1));type=type.type;}
  const {rows,columns}=cellPlateTypes[type];
  return Array.from({length:rows*columns},(_,i)=>String.fromCharCode(65+Math.floor(i/columns))+(i%columns+1));
}
function normalizeCellPlates(value){
  if(value===undefined) return [];
  return records(value).map(plate=>{
    if(!Object.hasOwn(cellPlateTypes,plate.type)||!record(plate.wells)) throw Error('Invalid Cell Plate layout.');
    const wells={};
    const dishCount=plate.type==='dish'?Math.max(1,Math.min(999,Math.trunc(Number(plate.dishCount)||1))):1;
    for(const key of cellCoords({...plate,dishCount})){
      if(!Object.hasOwn(plate.wells,key)) continue;
      const raw=plate.wells[key];
      if(!record(raw)) throw Error('Invalid Cell Plate well.');
      const well=textFields(raw,['date','cellLine','passage','kind','medium','other','status','vector','sorting','diffFrom','diffTo','thaw','transfection','confluency']);
      if(!['pre','post'].includes(well.sorting))well.sorting='';
      if(!['T','SC'].includes(well.kind)) well.kind='';
      if(!['used','poor'].includes(well.status)) well.status='';
      if(Object.values(well).some(Boolean)) wells[key]=well;
    }
    return {id:plate.id,type:plate.type,title:String(plate.title??''),wells,...(plate.type==='dish'?{dishCount}:{})};
  });
}
function normalize(input){
  if(!record(input)||![1,2].includes(input.version)||!record(input.notes)) throw Error('Choose a Research Notebook backup file.');
  const legacy=input.version===1, notes={};
  for(const [date,entry] of Object.entries(input.notes)){
    if(!dateValid(date)||!record(entry)) throw Error('A saved note contains an invalid date.');
    const n={...noteFor(date),...textFields(entry,['title','objective','results','discussion','future'])};
    if(legacy){
      n.future=String(entry.next??'');
      n.legacy=textFields(entry,['observations','reference']);
    }else if(record(entry.legacy)) n.legacy=entry.legacy;
    n.batches=records(entry.batches).map(b=>({...textFields(b,['id','name','start','samples','conditions','history','protocol']),checked:b.checked===true,deleted:b.deleted===true,completedOn:dateValid(b.completedOn)?b.completedOn:b.checked===true?date:'',
      ...(Array.isArray(b.clocks)?{clocks:b.clocks}:{}),
      ...(typeof b.copiedFrom==='string'?{copiedFrom:b.copiedFrom}:{})}));
    n.tasks=records(entry.tasks).map(t=>({...textFields(t,['id','text']),done:t.done===true}));
    n.panels=records(entry.panels).map(p=>{
      const panel={...textFields(p,['id','name']),antibodies:antibodiesOf(p.antibodies)};
      if(legacy) panel.legacy=textFields(p,['primary','secondary','fluor','memo']);
      else if(record(p.legacy)) panel.legacy=p.legacy;
      return panel;
    });
    n.maps=records(entry.maps).map(m=>{
      if(!Object.hasOwn(mapTypes,m.type)||!record(m.wells)) throw Error('A saved note contains an invalid plate.');
      const map={...textFields(m,['id','title','type']),columns:Math.min(4,Math.max(1,Math.trunc(Number(m.columns))||4)),wells:{}};
      if(map.type==='qpcr'){
        map.runId=typeof m.runId==='string'&&m.runId&&!m.runId.includes('/')?m.runId:map.id;
        map.layout=m.layout==='strip'?'strip':'plate';
        if(Runs.isStrip(map))map.stripCount=Runs.shape({type:'qpcr',layout:'strip',stripCount:m.stripCount}).rows;
      }
      for(const [oldKey,cell] of Object.entries(m.wells)){
        const spot=legacy&&m.type==='slide'?Number(oldKey.slice(1))-1:-1;
        const key=spot>=0?String.fromCharCode(65+Math.floor(spot/4))+(spot%4+1):oldKey;
        if(!record(cell)) throw Error('A saved plate contains an invalid position.');
        if(!coords(map).includes(key)){
          (map.archivedWells??={})[oldKey]=cell;
          continue;
        }
        const well=map.type==='qpcr'?textFields(cell,['sample','target']):{
          ...textFields(cell,['sample','features']),antibodies:antibodiesOf(cell.antibodies)
        };
        if(legacy){
          if(map.type!=='qpcr') well.features=String(cell.group??'');
          well.legacy=textFields(cell,map.type==='qpcr'?['rep','group','memo']:['panel','memo']);
        }else if(record(cell.legacy)) well.legacy=cell.legacy;
        map.wells[key]=well;
      }
      if(map.type==='qpcr'){
        for(const [field,key] of [['sample','sampleList'],['target','targetList']]){
          const daily=Array.isArray(entry[field+'s'])?entry[field+'s'].map(item=>item?.name??''):[];
          const used=Object.values(map.wells).map(well=>well[field]).filter(Boolean);
          map[key]=typeof m[key]==='string'?m[key]:[...new Set([...daily.filter(Boolean),...used])].join(', ');
        }
      }
      if(record(m.archivedWells)) map.archivedWells={...m.archivedWells,...map.archivedWells};
      return map;
    });
    const savedRuns=Array.isArray(entry.qpcrRuns)?entry.qpcrRuns.filter(id=>typeof id==='string'&&id&&!id.includes('/')):[];
    n.qpcrRuns=[...new Set([...savedRuns,...n.maps.filter(m=>m.type==='qpcr').map(Runs.runId)])];
    n.photos=legacy?[]:records(entry.photos).filter(p=>imageData(p.data)).map(p=>textFields(p,['id','name','caption','data']));
    for(const kind of ['samples','targets']){
      if(Array.isArray(entry[kind])) n[kind]=records(entry[kind]).map(item=>textFields(item,['id','name']));
      else {
        const field=kind==='samples'?'sample':'target';
        const values=n.maps.filter(m=>m.type==='qpcr').flatMap(m=>Object.values(m.wells).map(w=>w[field])).filter(Boolean);
        n[kind]=[...new Set(values)].map(name=>({id:newId(),name}));
      }
    }
    notes[date]=n;
  }
  const available=Object.keys(notes).filter(archiveDateValid).sort();
  const active=available.includes(input.active)?input.active:available.at(-1)||'';
  const deletedDates=Array.isArray(input.deletedDates)?[...new Set(input.deletedDates.filter(date=>archiveDateValid(date)&&!Object.hasOwn(notes,date)))]:[];
  return {version:2,active,notes,deletedDates,cellPlates:normalizeCellPlates(input.cellPlates),cellPlatesUpdatedAt:typeof input.cellPlatesUpdatedAt==='string'&&Number.isFinite(Date.parse(input.cellPlatesUpdatedAt))?new Date(input.cellPlatesUpdatedAt).toISOString():'',genes:window.RNPrimer.normalizeLibrary(input.genes)};
}
function status(message,error=false){
  const label=$('saveStatus');
  const confirmed=message==='Saved to OneDrive'&&lastSavedAt!==null&&!error;
  label.textContent=confirmed?message+' · '+lastSavedAt.toLocaleTimeString('en-GB',{hour12:false}):message;
  label.title=confirmed?'Last successful save from this device: '+lastSavedAt.toLocaleString():'';
  label.classList.toggle('error',error);
}
let cloudStore=null, serverRevision=0, syncedState=null, syncBusy=false, saveTimer=0, conflictDates=[];
let syncDirty=false, manualSavePending=false, lastSavedAt=null;
const sharedSnapshot = value => ({version:2,active:value.active,notes:value.notes,deletedDates:value.deletedDates,cellPlates:value.cellPlates||[],cellPlatesUpdatedAt:value.cellPlatesUpdatedAt||'',genes:value.genes||[]});
const clone = value => JSON.parse(JSON.stringify(value));
const emptySnapshot = () => ({version:2,active:'',notes:{},deletedDates:[],cellPlates:[],cellPlatesUpdatedAt:'',genes:[]});
function dateEntry(snapshot,date){
  if(date===GENE_KEY)return {note:snapshot.genes||[],deleted:false};
  if(date===CELL_PLATE_KEY) return {note:snapshot.cellPlates||[],deleted:false};
  return {note:snapshot.notes[date]||null,deleted:snapshot.deletedDates.includes(date)};
}
function same(left,right){
  return JSON.stringify(left)===JSON.stringify(right);
}

// Undo/redo history is local to this open page. Store only changed dates;
// applying remote records clears history rather than reverting another device.
const HISTORY_LIMIT=40, HISTORY_BUDGET=24*1024*1024;
const copyHistory=value=>typeof structuredClone==='function'?structuredClone(value):clone(value);
let historyBase=copyHistory(sharedSnapshot(state)), undoHistory=[], redoHistory=[];
function updateHistoryControls(){
  const blocked=Boolean(conflictDates.length||imagePending||activeDrag);
  $('undoAction').disabled=blocked||!undoHistory.length;
  $('redoAction').disabled=blocked||!redoHistory.length;
}
function resetHistory(){
  historyBase=copyHistory(sharedSnapshot(state));
  undoHistory=[];redoHistory=[];updateHistoryControls();
}
function setDateEntry(target,date,entry){
  if(date===GENE_KEY){target.genes=copyHistory(entry.note||[]);return;}
  if(date===CELL_PLATE_KEY){target.cellPlates=copyHistory(entry.note||[]);return;}
  if(entry.note) target.notes[date]=copyHistory(entry.note);
  else delete target.notes[date];
  target.deletedDates=target.deletedDates.filter(value=>value!==date);
  if(entry.deleted) target.deletedDates.push(date);
}
function historyTextGroup(element){
  if(!element||!element.matches('textarea,input[type=text],input:not([type])')) return '';
  const field=element.dataset.bind||element.dataset.catalog;
  const map=element.closest('.map')?.dataset.map||'';
  return field?state.active+'|'+map+'|'+field:'';
}
function recordHistory(group=''){
  const current=sharedSnapshot(state);
  const dates=new Set([CELL_PLATE_KEY,GENE_KEY,...[historyBase,current].flatMap(item=>[...Object.keys(item.notes),...item.deletedDates])]);
  const changes=[];
  for(const date of dates){
    const before=dateEntry(historyBase,date),after=dateEntry(current,date);
    if(!same(before,after)){
      changes.push({date,before:copyHistory(before),after:copyHistory(after)});
      setDateEntry(historyBase,date,after);
    }
  }
  const beforeActive=historyBase.active;
  historyBase.active=current.active;
  if(!changes.length) return;
  const now=Date.now(), last=undoHistory.at(-1);
  if(group&&last?.group===group&&now-last.time<850&&changes.length===1&&last.changes.length===1&&last.changes[0].date===changes[0].date){
    last.changes[0].after=changes[0].after;last.afterActive=current.active;last.time=now;
    last.bytes=JSON.stringify(last.changes).length*2;
    if(same(last.changes[0].before,last.changes[0].after)) undoHistory.pop();
  }else{
    undoHistory.push({changes,beforeActive,afterActive:current.active,group,time:now,bytes:JSON.stringify(changes).length*2});
  }
  redoHistory=[];
  let total=undoHistory.reduce((sum,item)=>sum+item.bytes,0);
  while(undoHistory.length>1&&(undoHistory.length>HISTORY_LIMIT||total>HISTORY_BUDGET)) total-=undoHistory.shift().bytes;
  updateHistoryControls();
}
function applyHistory(redo=false){
  if(conflictDates.length){notice('Resolve the sync conflict before using Undo or Redo.');return;}
  if(imagePending||activeDrag){notice('Finish the current operation first.');return;}
  const from=redo?redoHistory:undoHistory,to=redo?undoHistory:redoHistory;
  const entry=from.at(-1);
  if(!entry){notice(redo?'Nothing to redo.':'Nothing to undo.');return;}
  // Never replace a date that no longer matches the expected local history.
  if(entry.changes.some(item=>!same(dateEntry(state,item.date),redo?item.before:item.after))){
    resetHistory();notice('History cleared because the record changed.');return;
  }
  const previousDate=state.active,focused=document.activeElement,
    binding=focused?.dataset?.bind||'',catalog=focused?.dataset?.catalog||'',
    mapId=focused?.closest?.('.map')?.dataset.map||'',caret=focused?.selectionStart;
  from.pop();
  for(const item of entry.changes) setDateEntry(state,item.date,redo?item.after:item.before);
  if(entry.changes.some(item=>item.date===CELL_PLATE_KEY)) state.cellPlatesUpdatedAt=new Date().toISOString();
  const target=entry.changes.every(item=>[CELL_PLATE_KEY,GENE_KEY].includes(item.date))?previousDate:(redo?entry.afterActive:entry.beforeActive);
  if(target&&Object.hasOwn(state.notes,target)) state.active=target;
  else if(!Object.hasOwn(state.notes,state.active)) state.active=Object.keys(state.notes).filter(archiveDateValid).sort().at(-1)||'';
  if(state.active!==previousDate){tab='overview';editingDocument=false;documentPage=0;}
  selected.clear();anchors.clear();cellSelected.clear();activeDrag=null;
  if(state.active) revealArchive(state.active);
  // Prevent an undo/redo operation or subsequent typing from merging into an earlier group.
  entry.group='';if(to.length) to.at(-1).group='';
  to.push(entry);if(from.length) from.at(-1).group='';
  historyBase=copyHistory(sharedSnapshot(state));
  render();updateHistoryControls();
  if(state.active===previousDate&&(binding||catalog)){
    let editor;
    if(binding){
      focusBinding(binding);
      editor=document.activeElement;
    }else{
      editor=[...view.querySelectorAll('[data-catalog]')].find(el=>el.dataset.catalog===catalog&&el.closest('.map')?.dataset.map===mapId);
      editor?.focus();
    }
    if(typeof caret==='number'&&editor?.setSelectionRange){
      try{const position=Math.min(caret,editor.value.length);editor.setSelectionRange(position,position);}catch{}
    }
  }
  save(false);
  notice(redo?'Redid the last change.':'Undid the last change.');
}

function mergeSnapshots(base,local,remote){
  const dates=new Set([CELL_PLATE_KEY,GENE_KEY,...[base,local,remote].flatMap(item=>[...Object.keys(item.notes),...item.deletedDates])]);
  const merged=emptySnapshot(), conflicts=[];
  merged.active=local.active;
  for(const date of dates){
    const before=dateEntry(base,date), mine=dateEntry(local,date), theirs=dateEntry(remote,date);
    let result=mine;
    if(same(before,mine)) result=theirs;
    else if(!same(before,theirs)&&!same(mine,theirs)) conflicts.push(date);
    if(date===GENE_KEY){merged.genes=result.note||[];}
    else if(date===CELL_PLATE_KEY){
      merged.cellPlates=result.note||[];
      if(same(mine,theirs)) merged.cellPlatesUpdatedAt=[local.cellPlatesUpdatedAt||'',remote.cellPlatesUpdatedAt||''].sort().at(-1);
      else merged.cellPlatesUpdatedAt=(result===theirs?remote:local).cellPlatesUpdatedAt||'';
    }
    else if(result.note) merged.notes[date]=result.note;
    else if(result.deleted) merged.deletedDates.push(date);
  }
  return {merged,conflicts};
}
async function request(path,body){
  if(!cloudStore) throw Error('Sign in to Microsoft first.');
  return cloudStore.request(path,body);
}
function prepareStartupNote(shared,now=new Date()){
  const snapshot=normalize(shared), date=getCalendarToday(now);
  const created=!Object.hasOwn(snapshot.notes,date);
  if(created) snapshot.notes[date]=noteFor(date);
  snapshot.deletedDates=snapshot.deletedDates.filter(deleted=>deleted!==date);
  snapshot.active=date;
  return {snapshot,created};
}
function applySnapshot(shared,preferredDate=state.active){
  const currentDate=state.active;
  state=normalize(shared);
  cellSelected.clear();
  if(Object.hasOwn(state.notes,preferredDate)) state.active=preferredDate;
  if(state.active!==currentDate){
    selected.clear();anchors.clear();activeDrag=null;documentPage=0;
    editingDocument=false;tab='overview';
  }
  if(state.active!==currentDate) revealArchive(state.active||getCalendarToday());
  resetHistory();
  render();
}
function save(group=''){
  if(group!==false) recordHistory(group);
  syncDirty=true;
  if(conflictDates.length) return;
  status('Saving to OneDrive…');
  clearTimeout(saveTimer);
  saveTimer=setTimeout(syncCycle,1500);
}
function requestManualSave(){
  if(conflictDates.length){status('Same record edited on both devices',true);return;}
  if(!syncedState){status('Connect to OneDrive before saving',true);return;}
  manualSavePending=true;
  clearTimeout(saveTimer);
  status(imagePending?'Waiting for photos…':'Saving to OneDrive…');
  syncCycle();
}
function showConflict(dates){
  manualSavePending=false;
  conflictDates=dates;
  updateHistoryControls();
  $('conflictBanner').hidden=false;
  $('conflictDates').textContent=dates.join(', ');
  status('Same record edited on both devices',true);
}
function fieldIsActive(){
  return Boolean(document.activeElement?.matches('input, textarea, select, [contenteditable]'));
}
async function syncCycle(){
  if(syncBusy||!syncedState||conflictDates.length) return;
  if(manualSavePending){
    if(imagePending){status('Waiting for photos…');return;}
    manualSavePending=false;
    syncDirty=true;
    clearTimeout(saveTimer);
    status('Saving to OneDrive…');
  }
  const writing=syncDirty;
  if(!writing&&(fieldIsActive()||imagePending||activeDrag||document.querySelector('dialog[open]'))) return;
  syncBusy=true;
  try{
    if(writing){
      const snapshot=clone(sharedSnapshot(state));
      const unchanged=same(snapshot,syncedState);
      let reply=unchanged?await request('/api/notes?since='+serverRevision):await request('/api/notes',{revision:serverRevision,state:snapshot});
      if(unchanged) reply=reply.status===204?{status:200,revision:serverRevision}:{...reply,status:409};
      if(reply.status===409){
        const remote=reply.state?normalize(reply.state):emptySnapshot();
        const {merged,conflicts}=mergeSnapshots(syncedState,sharedSnapshot(state),remote);
        if(conflicts.length){showConflict(conflicts);return;}
        const focused=fieldIsActive();
        if(focused&&(!same(dateEntry(state,state.active),dateEntry(merged,state.active))||(tab==='cellplate'&&!same(state.cellPlates,merged.cellPlates))||(tab==='primer'&&!same(state.genes,merged.genes)))) return;
        syncedState=remote;serverRevision=reply.revision;
        if(focused){state=normalize(merged);resetHistory();}
        else applySnapshot(merged);
        syncDirty=true;
        return;
      }
      syncedState=snapshot;
      serverRevision=reply.revision;
      lastSavedAt=new Date();
      const current=sharedSnapshot(state);
      syncDirty=!same(current,snapshot);
      if(syncDirty){clearTimeout(saveTimer);saveTimer=setTimeout(syncCycle,1500);}
    }else{
      const reply=await request('/api/notes?since='+serverRevision);
      if(reply.status!==204&&!syncDirty&&!fieldIsActive()&&!imagePending&&!activeDrag&&!document.querySelector('dialog[open]')){
        syncedState=reply.state?normalize(reply.state):emptySnapshot();
        serverRevision=reply.revision;
        lastSavedAt=null;
        applySnapshot(syncedState);
      }
    }
    status(syncDirty||manualSavePending?'Saving to OneDrive…':(lastSavedAt?'Saved to OneDrive':'OneDrive up to date'));
  }catch(error){
    status(error.code===401?'Sign-in required · OneDrive Account':(syncDirty?'Not saved · keep page open or use Backup':'OneDrive unavailable'),true);$('saveStatus').title=error.message;
  }finally{
    syncBusy=false;
    if(manualSavePending&&!conflictDates.length&&!imagePending){
      clearTimeout(saveTimer);
      saveTimer=setTimeout(syncCycle,0);
    }
  }
}
async function openSharedNotebook(){
  const reply=await request('/api/notes');
  syncedState=reply.state?normalize(reply.state):emptySnapshot();
  serverRevision=reply.revision;
  const {snapshot,created}=prepareStartupNote(syncedState);
  tab='overview';editingDocument=false;documentPage=0;
  applySnapshot(snapshot,snapshot.active);
  $('loadingScreen').hidden=true;
  $('pairScreen').hidden=true;
  $('shell').hidden=false;
  status('Connected to OneDrive');
  if(created) save(false);
}
async function initialize(){
  $('loadingScreen').hidden=false;
  $('pairScreen').hidden=true;
  status('Loading Research Notebook…');
  try{
    if(!window.RNAuth) throw Error('Build the website first (see START_HERE).');
    const account=await window.RNAuth.initialize();
    $('pairSubmit').disabled=false;
    if(account){
      cloudStore=new GraphStore(()=>window.RNAuth.token());
      await openSharedNotebook();
      return;
    }
    $('loadingScreen').hidden=true;
    $('pairScreen').hidden=false;
    status('Sign in to OneDrive');
  }catch(error){
    $('loadingScreen').hidden=true;
    $('pairScreen').hidden=false;
    $('pairStatus').textContent=error.message;
    status('OneDrive connection unavailable',true);
  }
}
$('pairSubmit').addEventListener('click',async ()=>{
  const button=$('pairSubmit');
  if(button.disabled)return;
  button.disabled=true;
  $('pairStatus').textContent='Connecting to Microsoft…';
  try{
    await window.RNAuth.login();
    cloudStore=new GraphStore(()=>window.RNAuth.token());
    await openSharedNotebook();
  }catch(error){$('pairStatus').textContent='Sign-in or OneDrive connection failed. '+(error.message||'Allow pop-ups and try again.');}
  finally{button.disabled=false;}
});
$('connectionInfo').addEventListener('click',()=>{
  $('accountName').textContent=window.RNAuth.account?.username||'Microsoft account';
  $('accountStatus').textContent='';
  $('accountDialog').showModal();
});
$('reconnect').addEventListener('click',async ()=>{
  const button=$('reconnect');
  button.disabled=true;$('signOut').disabled=true;
  $('accountStatus').textContent='Reconnecting…';
  try{
    await window.RNAuth.login();
    $('accountDialog').close();
    syncCycle();
  }catch(error){$('accountStatus').textContent='Reconnect failed. Allow pop-ups and use the same account.';}
  finally{button.disabled=false;$('signOut').disabled=false;}
});
$('signOut').addEventListener('click',async ()=>{
  if(syncBusy||syncDirty||manualSavePending||imagePending||conflictDates.length){
    $('accountStatus').textContent='Save pending edits or download a Backup first. Sign-out is blocked while edits are unsaved.';return;
  }
  $('signOut').disabled=true;$('reconnect').disabled=true;
  try{window.RNTools.reset();window.RNPrimer.reset();await window.RNAuth.logout();}
  catch(error){$('accountStatus').textContent='Could not sign out.';$('signOut').disabled=false;$('reconnect').disabled=false;}
});
$('backupNow').addEventListener('click',()=>download('Research_Notebook_Backup_'+today+'.json',JSON.stringify(state,null,2),'application/json'));
$('undoAction').addEventListener('click',()=>applyHistory(false));
$('redoAction').addEventListener('click',()=>applyHistory(true));
document.addEventListener('keydown',event=>{
  if(event.defaultPrevented||event.isComposing||event.altKey||!(event.ctrlKey||event.metaKey)||$('shell').hidden||event.composedPath().some(node=>node?.dataset?.rnNativeTool)) return;
  const key=event.key.toLowerCase();
  if(key!=='z'&&key!=='y') return;
  // Browser-native editing for unsaved form fields/dialogs; notebook fields use the journal.
  const target=event.target;
  if(document.querySelector('dialog[open]')||target?.matches?.('input,textarea,[contenteditable]')&&!target.dataset.bind&&!target.dataset.catalog) return;
  event.preventDefault();
  applyHistory(key==='y'||event.shiftKey);
});
$('manualSave').addEventListener('click',requestManualSave);
$('importBackup').addEventListener('click',()=>$('backupFile').click());
$('backupFile').addEventListener('change',async event=>{
  const file=event.target.files[0];
  event.target.value='';
  if(!file) return;
  try{
    if(conflictDates.length) throw Error('Resolve the sync conflict before importing.');
    const imported=normalize(JSON.parse(await file.text()));
    let added=0, skipped=0;
    for(const [date,note] of Object.entries(imported.notes)){
      if(Object.hasOwn(state.notes,date)&&noteHasContent(state.notes[date])){skipped++;continue;}
      state.notes[date]=note;
      state.deletedDates=state.deletedDates.filter(deleted=>deleted!==date);
      added++;
    }
    const restorePlates=imported.cellPlates.length&&!state.cellPlates.length;
    let restored=false;
    if(restorePlates&&await requestApproval('Restore Cell Plate layouts from this backup?','Restore')&&!state.cellPlates.length){state.cellPlates=imported.cellPlates;state.cellPlatesUpdatedAt=new Date().toISOString();restored=true;}
    const knownGenes=new Set(state.genes.map(g=>g.name.toLowerCase()));
    const newGenes=imported.genes.filter(g=>!knownGenes.has(g.name.toLowerCase()));
    state.genes.push(...newGenes);
    if(added||restored||newGenes.length){
      state.active=Object.hasOwn(imported.notes,imported.active)&&archiveDateValid(imported.active)?imported.active:
        Object.keys(state.notes).filter(archiveDateValid).sort().at(-1)||'';
      tab='overview'; editingDocument=false; documentPage=0;
      selected.clear();anchors.clear();activeDrag=null;
      if(state.active) revealArchive(state.active);
      render();save();
    }
    notice('Imported '+added+' note(s).'+(skipped?' Kept '+skipped+' existing date(s).':'' )+(restored?' Cell Plate restored.':'')+(newGenes.length?' '+newGenes.length+' gene(s) imported.':''));
  }catch(error){notice('Import failed: '+error.message);}
});
$('conflictBackup').addEventListener('click',()=>download('Research_Notebook_Unsynced_'+today+'.json',JSON.stringify(state,null,2),'application/json'));
$('useMacCopy').addEventListener('click',async ()=>{
  if(!await requestApproval('Load the OneDrive copy and discard edits still pending on this device? Download a Backup first if you want to keep them.','Load OneDrive Copy')) return;
  try{
    const reply=await request('/api/notes');
    const remote=reply.state?normalize(reply.state):emptySnapshot();
    const {merged,conflicts}=mergeSnapshots(syncedState,sharedSnapshot(state),remote);
    for(const date of conflicts){
      setDateEntry(merged,date,dateEntry(remote,date));
      if(date===CELL_PLATE_KEY) merged.cellPlatesUpdatedAt=remote.cellPlatesUpdatedAt||'';
    }
    syncedState=remote;serverRevision=reply.revision;
    conflictDates=[];$('conflictBanner').hidden=true;
    applySnapshot(merged);save();
  }catch(error){status(error.message,true);}
});
setInterval(syncCycle,20000);
window.addEventListener('focus',syncCycle);
let observedToday=getCalendarToday();
function checkDateRollover(){const now=getCalendarToday();if(now===observedToday)return;
  if(state.active===observedToday&&syncedState&&!syncBusy&&!fieldIsActive()&&!document.querySelector('dialog[open]')&&!imagePending&&!activeDrag){observedToday=now;openDate(now);}
  else if(state.active!==observedToday)observedToday=now;
}
setInterval(checkDateRollover,60000);
document.addEventListener('visibilitychange',()=>{if(syncDirty) syncCycle();if(!document.hidden)checkDateRollover();});
window.addEventListener('beforeunload',event=>{
  if(syncDirty||manualSavePending||imagePending){event.preventDefault();event.returnValue='';}
});
function revealArchive(date){
  archiveMonth=date.slice(0,7);
}
function openDate(date){
  if(!archiveDateValid(date)) return;
  state.notes[date]??=noteFor(date);
  state.deletedDates=state.deletedDates.filter(deleted=>deleted!==date);
  state.active=date;
  selected.clear();anchors.clear();cellSelected.clear();activeDrag=null;
  tab='overview';editingDocument=false;documentPage=0;
  revealArchive(date);
  save();render();
}
function action(name,label,id='',className='',description=''){
  const hint=description?' aria-label="'+esc(description)+'" title="'+esc(description)+'"':'';
  return '<button type="button" class="'+className+'" data-action="'+name+'" data-id="'+esc(id)+'"'+hint+'>'+label+'</button>';
}
function remove(name,id,label){
  return '<button type="button" class="icon remove" aria-label="'+esc(label)+'" title="'+esc(label)+'" data-action="'+name+'" data-id="'+esc(id)+'">×</button>';
}
function input(label,value,bind,{type='text',full=false}={}){
  return '<label class="field'+(full?' full':'')+'">'+esc(label)+'<input type="'+type+'" data-bind="'+esc(bind)+'" value="'+esc(value)+'"></label>';
}
function area(label,value,bind,full=false){
  return '<label class="field'+(full?' full':'')+'">'+esc(label)+'<textarea data-bind="'+esc(bind)+'">'+esc(value)+'</textarea></label>';
}
function experimentsFor(n){
  if(!n)return [];
  const timeline=new Map();
  for(const date of Object.keys(state.notes).sort()){
    if(date>n.date)break;
    for(const batch of state.notes[date].batches){
      if(batch.deleted){timeline.delete(batch.id);continue;}
      timeline.set(batch.id,{...batch,completedOn:batch.completedOn||(batch.checked?date:'')});
    }
  }
  return [...timeline.values()].filter(b=>!b.completedOn||b.completedOn>=n.date);
}
function editBatch(n,id){
  let b=n.batches.find(x=>x.id===id);
  if(!b){const previous=experimentsFor(n).find(x=>x.id===id);if(!previous)return null;b=clone(previous);n.batches.push(b);}
  return b;
}
function batchStatus(b){return b.completedOn||b.checked?'Completed':'';}
function batchHasContent(batch){
  return !batch.deleted&&[batch.name,batch.start,batch.samples,batch.conditions,batch.history,batch.protocol].some(value=>value.trim());
}
function previousDates(target,mode){
  return Object.keys(state.notes).filter(date=>{
    if(!archiveDateValid(date)||date>=target) return false;
    const note=state.notes[date];
    return mode==='experiments'?experimentsFor(note).some(batchHasContent):noteHasContent(note);
  }).sort().reverse();
}
function noteHasContent(n){
  return Boolean(n.title||n.objective||n.results||n.discussion||n.future||experimentsFor(n).some(batchHasContent)||n.tasks.length||n.maps.length||n.qpcrRuns?.length||n.panels.length||n.photos.length||n.samples.some(item=>item.name.trim())||n.targets.some(item=>item.name.trim())||Object.values(n.legacy||{}).some(Boolean));
}
function renderArchive(){
  $('archive').innerHTML=window.RNCalendar.renderCalendar({month:archiveMonth,active:state.active,today:getCalendarToday(),notes:state.notes,start:ARCHIVE_START});
}
function navigateArchive(month,focusSelector){
  if(month<ARCHIVE_START.slice(0,7))return;
  closeArchiveMenu();archiveMonth=month;renderArchive();
  if(focusSelector)$('archive').querySelector(focusSelector)?.focus({preventScroll:true});
}
const shortTabs=['Home','Exp.','Cell','Stain','cDNA','qPCR','Plate','Merge','Analysis','Primer','Doc'];
function renderTabs(){
  $('tabs').innerHTML=tabs.map(([key,label],index)=>'<button type="button" role="tab" id="tab-'+key+'" aria-controls="'+(window.RNTools.isTool(key)?'toolView':'view')+'" aria-selected="'+(key===tab)+'" tabindex="'+(key===tab?'0':'-1')+'" data-tab="'+key+'" title="'+esc(label)+'" aria-label="'+esc(label)+'"><span class="tab-long">'+label+'</span><span class="tab-short">'+shortTabs[index]+'</span></button>').join('');
  view.setAttribute('aria-labelledby','tab-'+tab);
  $('toolView').setAttribute('aria-labelledby','tab-'+tab);
}
function updateHeader(){
  const date=$('recordDate');
  date.textContent=state.active||'No note selected';date.dateTime=state.active;
  $('copyPrevious').hidden=tab==='experiments';
  $('copyPrevious').disabled=!state.active||!previousDates(state.active,'note').length;
  $('tabs').hidden=!state.active;
}
function render(){
  renderArchive();updateHeader();renderTabs();renderView();
}
function section(title,content,meta=''){
  return '<section class="section"><div class="section-head"><h2>'+esc(title)+'</h2>'+meta+'</div>'+content+'</section>';
}
function fold(key,title,content,{className='section',heading='h2',defaultOpen=true,meta=''}={}){
  const open=folds.get(key)??defaultOpen;
  return '<details class="fold '+className+'" data-fold="'+esc(key)+'"'+(open?' open':'')+'><summary><'+heading+'>'+esc(title)+'</'+heading+'>'+meta+
    '</summary><div class="fold-body">'+content+'</div></details>';
}
function todoProgress(n,automatic=experimentsFor(n).filter(batch=>batch.name.trim())){
  return {automatic,total:automatic.length+n.tasks.length,
    done:automatic.filter(batch=>batch.checked).length+n.tasks.filter(task=>task.done).length};
}
function todoCard(binding,done,content,tools='',label='Mark task complete'){
  return '<div class="task-row todo-card'+(done?' done':'')+'"><input type="checkbox" aria-label="'+esc(label)+
    '" data-bind="'+esc(binding)+'"'+(done?' checked':'')+'>'+content+(tools||'<span aria-hidden="true"></span>')+'</div>';
}
function manualTaskMarkup(task){
  const path='tasks/'+task.id+'/text';
  const content='<div class="manual-task"><button class="manual-task-display" type="button" data-action="edit-task" data-id="'+esc(task.id)+
    '"><span class="task-name">'+esc(task.text||'Add task')+'</span></button>'+
    '<input type="text" class="task-text" aria-label="Task" value="'+esc(task.text)+'" data-bind="'+esc(path)+'" hidden></div>';
  return todoCard('tasks/'+task.id+'/done',task.done,content,remove('remove-task',task.id,'Delete task'));
}
const notionPages=[['KT Lab','KT-Lung-Lab-32c0c313758380379235e466499b2427'],['Protocols','Protocols-3890c31375838068bd6cd11a78441677'],['Meeting','Lab-Meeting-3890c31375838056aa9af73dc30c99d6']];
function notionLinks(){return '<div class="actions notion-links">'+notionPages.map(([name,id])=>'<span class="notion-link-pair"><a class="share-link" href="notion://app.notion.com/p/'+id+'">'+name+'</a><a class="notion-web" href="https://app.notion.com/p/'+id+'" target="_blank" rel="noopener noreferrer" title="Open '+name+' in browser" aria-label="Open '+name+' in browser">↗</a></span>').join('')+'</div>';}
function isAnalysisGraph(photo){return typeof photo?.name==="string" && photo.name.startsWith("qPCR graph:");}
function overviewMarkup(n){
  const {automatic,done,total}=todoProgress(n);
  const tasks='<div class="progress" aria-hidden="true"><span id="progressBar" style="width:'+(total?done/total*100:0)+'%"></span></div><div class="task-list">'+
    automatic.map(batch=>{
      const date=dateValid(batch.start)?'<time datetime="'+esc(batch.start)+'">'+esc(batch.start)+'</time>':'<span aria-label="No start date">—</span>';
      const day=dateValid(batch.start)?dayValue(batch.start,n.date):'';
      const content=docField('Day',day)+docField('Samples',batch.samples)+docField('Conditions',batch.conditions)+
        docField('Progress',batch.history)+docField('Protocol / Reagent Lot / File',batch.protocol);
      const details='<details class="overview-experiment" data-fold="todo/'+esc(batch.id)+'"'+(folds.get('todo/'+batch.id)?' open':'')+'><summary>'+
        '<span class="experiment-date">'+date+'</span><span class="task-name">'+esc(batch.name)+'</span></summary>'+
        '<div class="experiment-details">'+(content||'<p class="muted">No details yet.</p>')+'</div></details>';
      return '<div class="task-row todo-card auto-project'+(batch.checked?' done':'')+'"><span></span>'+details+'<span class="project-status">'+(batchStatus(batch)||'')+'</span></div>';
    }).join('')+n.tasks.map(manualTaskMarkup).join('')+
    '</div><div class="actions" style="margin-top:10px">'+action('add-task','+ To-Do','','primary')+'</div>';
  const overviewPhotos=n.photos.filter(photo=>!isAnalysisGraph(photo));
  const photos=overviewPhotos.length?'<div class="photos">'+overviewPhotos.map(photo=>'<figure class="photo"><img src="'+esc(photo.data)+'" alt="'+esc(photo.caption||'Result photo')+'"><figcaption>'+remove('remove-photo',photo.id,'Delete photo')+'</figcaption>'+input('Caption',photo.caption,'photos/'+photo.id+'/caption')+'</figure>').join('')+'</div>':'';
  const results='<div class="result-editor">'+area('Results & Interpretation',n.results,'results')+photos+
    '<div class="actions" style="margin-top:9px">'+action('add-photos','+ Photos')+'</div></div>';
  return '<div class="stack">'+section('Note Details','<div class="fields">'+input('Record Title',n.title,'title',{full:true})+
    area('Objective',n.objective,'objective',true)+'</div>',notionLinks())+
    section('To-Do & Prep',tasks,'<span id="taskCount" class="muted">'+done+' / '+total+' complete</span>')+
    section('Results & Interpretation',results)+section('Discussion',area('Discussion',n.discussion,'discussion'))+
    section('Future Plan',area('Future Plan',n.future,'future'))+'</div>';
}
function experimentsMarkup(n){
  const batches=experimentsFor(n).map((batch,index)=>{
    const prefix='batches/'+batch.id+'/';
    const progress=fold('progress/'+batch.id,'Samples, Conditions & Progress','<div class="fields">'+
      input('Cell Line / Sample / Passage',batch.samples,prefix+'samples')+input('Media / Treatment / Control',batch.conditions,prefix+'conditions')+
      area('Progress / Changes',batch.history,prefix+'history',true)+input('Protocol / Reagent Lot / File',batch.protocol,prefix+'protocol',{full:true})+
      '</div>',{className:'inner-fold',heading:'h4',defaultOpen:false});
    return '<article class="batch" style="--accent:'+palette[index%palette.length]+'"><div class="stack"><div class="batch-top">'+input('Experiment / Batch',batch.name,prefix+'name')+
      input('Batch Start Date',batch.start,prefix+'start',{type:'date'})+'<div class="actions"><output class="muted" data-day="'+esc(batch.id)+'">'+dayValue(batch.start,n.date)+'</output>'+
      (batchStatus(batch)?'<strong class="project-status">Completed</strong>'+action('reopen-batch','Reopen',batch.id):action('complete-batch','Complete',batch.id))+remove('remove-batch',batch.id,'Delete experiment')+'</div></div>'+progress+'</div></article>';
  }).join('');
  return section('Ongoing Experiments','<div class="actions" style="margin-bottom:11px">'+action('add-batch','+ Experiment','','primary')+action('copy-experiments','Copy Experiments')+
    '</div><div class="stack">'+(batches||'<p class="muted">Add an experiment to start the batch record and its checklist entry.</p>')+'</div>');
}
function summarizeWell(map,well){
  if(!well) return '';
  if(map.type==='qpcr') return [well.sample,well.target].filter(Boolean).join(' · ');
  return [well.sample,well.features,antibodyText(well.antibodies)||well.legacy?.panel].filter(Boolean).join(' · ');
}
function colorFor(map,well){
  const value=well.sample||well.target||well.features||antibodyText(well.antibodies)||well.legacy?.panel||'';
  let hash=0;
  for(const char of value) hash=(hash*31+char.codePointAt(0))>>>0;
  return wellColors[hash%wellColors.length];
}
function markWells(card,map){
  const selection=selected.get(map.id)||new Set();
  for(const button of card.querySelectorAll('[data-well]')) button.setAttribute('aria-pressed',String(selection.has(button.dataset.well)));
}
function headerFields(map){
  return map.type==='qpcr'?['Sample','Target']:['Sample','Sample Features','Antibody Panel'];
}
function cellFields(map,w){
  if(map.type==='qpcr') return [w?.sample,w?.target];
  return [w?.sample,w?.features,antibodyText(w?.antibodies)||w?.legacy?.panel];
}
function wellsTable(map,selection=null){
  const keys=coords(map).filter(key=>selection?selection.has(key):map.wells[key]);
  if(!keys.length) return '<p class="muted">No positions assigned.</p>';
  return '<div class="table-overflow"><table><thead><tr><th scope="col">Position</th>'+headerFields(map).map(label=>'<th scope="col">'+label+'</th>').join('')+
    '</tr></thead><tbody>'+keys.map(key=>'<tr'+(selection?' class="selected-row"':'')+'><th scope="row">'+key+'</th>'+
      cellFields(map,map.wells[key]).map(value=>'<td style="white-space:pre-line">'+(value?esc(value):'—')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function antibodyRows(rows){
  return (rows.length?rows:[{}]).map(row=>{
    const field=(label,key)=>'<label class="field">'+label+'<input name="'+key+'" value="'+esc(row[key])+'"></label>';
    return '<div class="ab-row">'+field('Gene','gene')+field('Host','host')+field('Wavelength','wavelength')+
      remove('remove-well-row','','Remove antibody row')+'</div>';
  }).join('');
}
function catalogNames(map,kind){
  const text=map[kind==='samples'?'sampleList':'targetList']||'';
  return [...new Set(text.split(',').map(name=>name.trim()).filter(Boolean))];
}
function catalogMarkup(map,kind,label){
  const field=kind==='samples'?'sampleList':'targetList';
  return '<label class="field">'+esc(label)+'<input type="text" data-catalog="'+field+'" value="'+esc(map[field])+
    '" aria-describedby="catalog-'+esc(map.id)+'"></label>';
}
function plateCatalogs(map){
  if(map.type!=='qpcr') return '';
  return '<div class="plate-catalog"><div class="fields">'+catalogMarkup(map,'samples','Sample')+
    catalogMarkup(map,'targets','Target')+'</div><p id="catalog-'+esc(map.id)+'" class="muted">Separate entries with commas.</p></div>';
}
function qpcrChoices(map,selection){
  if(!selection.size) return '<p class="muted map-selection">Drag to select wells. Ctrl or Command + Click a well to add or exclude it.</p>';
  const keys=coords(map).filter(key=>selection.has(key));
  const label='<p class="map-selection muted"><strong>'+keys.length+' selected</strong> · '+keys.join(', ')+'</p>'+
    '<p class="muted">Ctrl or Command + Click to toggle a well. Ctrl or Command + Drag from a selected well to exclude a range.</p>';
  const options=['Sample','Target'].map(label=>{
    const field=label.toLowerCase(), kind=field+'s', names=catalogNames(map,kind);
    const current=new Set(keys.map(key=>map.wells[key]?.[field]||''));
    return '<div><strong>'+label+'</strong><div class="choices">'+
      (names.length?names.map((name,index)=>'<button type="button" data-action="assign-qpcr" data-id="'+kind+'/'+index+'" aria-pressed="'+
        (current.size===1&&current.has(name))+'">'+esc(name)+'</button>').join(''):'<p class="muted">Enter '+label.toLowerCase()+' names above.</p>')+
      '</div>'+action('clear-qpcr','Clear',field,'remove','Clear '+label)+'</div>';
  }).join('');
  return label+'<div class="fields catalog-slots">'+options+'</div><div class="actions" style="margin-top:9px">'+
    action('clear-selection','Deselect',map.id)+'</div>';
}
function mapEditor(map,selection){
  if(map.type==='qpcr') return qpcrChoices(map,selection);
  if(!selection.size) return '<p class="muted map-selection">Click a position or drag across a range. Shift-click extends from the last position.</p>';
  const existing=selection.size===1?map.wells[[...selection][0]]:undefined;
  const tag='<p class="map-selection muted"><strong>'+selection.size+' selected</strong> · '+esc(coords(map).filter(key=>selection.has(key)).join(', '))+'</p>';
  const editor=tag+'<form class="stain-editor" data-stain><div class="fields"><label class="field">Sample<input name="sample" value="'+esc(existing?.sample)+'"></label>'+
    '<label class="field">Sample Features<input name="features" value="'+esc(existing?.features)+'"></label></div>'+
    '<div class="ab-head"><strong>Antibody Panel</strong>'+action('add-well-row','+ Antibody')+'</div><div class="antibody-list">'+antibodyRows(existing?.antibodies||[])+'</div>'+
    (selection.size>1?'<p class="muted">Only filled fields are applied to all selected positions.</p>':'')+
    '<div class="actions"><button class="primary">Save</button>'+action('clear-stain','Clear',map.id,'remove','Clear Assignment')+action('clear-selection','Deselect',map.id)+'</div></form>';
  return fold('assign/'+map.id,'Position Assignment',editor,{className:'inner-fold',heading:'h4'});
}
function layoutLabel(map){return Runs.isStrip(map)?'8-well Strips':mapTypes[map.type];}
function mapMarkup(map){
  const {rows,columns}=shape(map), keys=coords(map), selection=selected.get(map.id)||new Set();
  const sampleColors=map.type==='qpcr'?runSampleColors(activeNote().maps.filter(m=>m.type==='qpcr'&&Runs.runId(m)===Runs.runId(map))):plateSampleColors(map,keys);
  const targetColors=map.type==='qpcr'?Runs.targetColors(activeNote().maps):new Map();
  let grid='<span></span>'+Array.from({length:columns},(_,i)=>'<span class="axis">'+(i+1)+'</span>').join('');
  for(let row=0;row<rows;row++){
    grid+='<span class="axis">'+String.fromCharCode(65+row)+'</span>';
    for(const key of keys.slice(row*columns,(row+1)*columns)){
      const well=map.wells[key], summary=summarizeWell(map,well), help=key+(summary?' · '+summary:'');
      const color=sampleColors.get(well?.sample)||(map.type!=='qpcr'&&summary?colorFor(map,well):null);
      grid+='<button type="button" class="well'+(color?' filled':'')+'" data-well="'+key+'" aria-pressed="'+selection.has(key)+'" aria-label="'+esc(help)+'" title="'+esc(help)+'"'+
        (color?' style="--well-color:'+color+'"':'')+'><span>'+key+'</span>'+
        (map.type==='qpcr'?(well?.sample?'<small>'+esc(well.sample)+'</small>':'')+(well?.target?'<small class="well-target" style="'+targetInkStyle(targetColors,well.target)+'">'+esc(well.target)+'</small>':''):
          (summary?'<small>'+esc(well.sample||well.features||well.antibodies?.[0]?.gene||well.legacy?.panel)+'</small>':''))+'</button>';
    }
  }
  const slide=map.type==='slide'?'<label class="field">Columns<select data-bind="maps/'+esc(map.id)+'/columns">'+
    [1,2,3,4].map(count=>'<option value="'+count+'"'+(count===columns?' selected':'')+'>'+count+'</option>').join('')+'</select></label>':'';
  const table='<div class="assignment-table">'+wellsTable(map,selection.size?selection:null)+'</div>'+archivedSlide(map);
  const assignments=map.type==='qpcr'?fold('assignments/'+map.id,'Position Assignments',table,{className:'inner-fold',heading:'h4'}):
    '<h4>Position Assignments</h4>'+table;
  const title='<div class="section-head"><h3 class="layout-title">'+esc(map.title||layoutLabel(map))+'</h3></div>';
  const content='<div class="map-top">'+input('Layout Name',map.title,'maps/'+map.id+'/title')+slide+(Runs.isStrip(map)&&Runs.shape(map).rows>1?action('remove-last-strip','− Strip',map.id,'','Remove last strip'):'')+remove('remove-map',map.id,'Delete layout')+'</div>'+
    plateCatalogs(map)+'<div class="grid-overflow"><div class="plate'+(columns===12?' dense':Runs.isStrip(map)?' strip-grid':'')+'" style="--columns:'+columns+'">'+grid+'</div></div>'+
    '<div class="editor-panel" style="margin-top:9px">'+mapEditor(map,selection)+'</div><div style="margin-top:9px">'+assignments+'</div>';
  return '<article class="map" data-map="'+esc(map.id)+'">'+title+content+'</article>';
}
function cellPlateById(id){return state.cellPlates.find(plate=>plate.id===id);}
function cellSelection(plate){return cellSelected.get(plate.id)||new Set();}
function cellUpdatedText(){
  if(!state.cellPlatesUpdatedAt) return 'Last updated: —';
  const value=new Date(state.cellPlatesUpdatedAt);
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Seoul'}).formatToParts(value).map(p=>[p.type,p.value]));
  return 'Last updated: '+parts.year+'-'+parts.month+'-'+parts.day+', '+parts.hour+':'+parts.minute;
}
function saveCellPlate(group=''){
  if(same(historyBase.cellPlates,state.cellPlates)) return;
  state.cellPlatesUpdatedAt=new Date().toISOString();
  const updated=view.querySelector('[data-cell-updated]');
  if(updated) updated.textContent=cellUpdatedText();
  save(group);
}
function cellPassage(value){
  const raw=String(value||'').trim();
  return raw?'P'+raw.replace(/^P\s*(?=\d)/i,''):'';
}
function cellShortDate(value){
  return dateValid(value)?value.slice(2).replace(/-/g,''):String(value||'');
}
function cellInfo(well){
  return ['date','cellLine','passage','kind','medium','other','vector','sorting','diffFrom','diffTo','thaw','transfection','confluency'].map(k=>String(well[k]||'').trim());
}
function cellColorKey(well){
  return JSON.stringify(['cellLine','vector','sorting','diffFrom','diffTo','medium','thaw','transfection'].map(k=>String(well[k]||'').trim()));
}
let cellColorMap=new Map();
function prepareCellColors(){
  cellColorMap=new Map();const used=new Set();
  const keys=[...new Set(state.cellPlates.flatMap(p=>Object.values(p.wells).filter(w=>cellInfo(w).some(Boolean)).map(cellColorKey)))].sort();
  const palette=[45,75,105,135,165,195,225,255,280,58,89,121,151,181,211,241,267];
  const slots=palette.length*24;
  for(const key of keys){
    let hash=2166136261;for(const c of key)hash=Math.imul(hash^c.codePointAt(0),16777619)>>>0;
    let index=hash%palette.length;while(used.has(index)&&used.size<slots)index=(index+1)%slots;used.add(index);
    const hue=palette[index%palette.length],shade=Math.floor(index/palette.length),sat=50+(shade%4)*9,light=80+Math.floor(shade/4)*3;
    cellColorMap.set(key,'hsl('+hue+' '+sat+'% '+light+'%)');
  }
}
function cellColor(well){return cellColorMap.get(cellColorKey(well))||'hsl(200 55% 88%)';}
function cellExtra(well){
  const diff=well.diffFrom||well.diffTo?[well.diffFrom||'?',well.diffTo||'?'].join(' → ')+(well.diffFrom&&well.diffFrom===well.diffTo?' (control)':''):'';
  return [well.vector?'Infection: '+well.vector:'',well.sorting==='pre'?'Pre-sorting':well.sorting==='post'?'Post-sorting':'',diff,well.thaw?'Thaw: '+cellShortDate(well.thaw):'',well.transfection?'Transfection: '+well.transfection:'',well.confluency!==''&&well.confluency!=null?well.confluency+'%':''].filter(Boolean);
}
function cellWellMarkup(plate,key){
  const well=plate.wells[key]||{}, filled=cellInfo(well).some(Boolean);
  const used=well.status==='used', poor=well.status==='poor';
  const passage=cellPassage(well.passage);
  const cellLabel=String(well.cellLine||'')+passage;
  const details=[well.date,cellLabel,well.kind,well.medium,well.other,...cellExtra(well),used?'Used':poor?'Poor':''].filter(Boolean);
  const cls='cell-well'+(filled?' cell-filled':'')+(used?' cell-used':poor?' cell-poor':'');
  const contents=used?'<span class="cell-used-dash">-</span>':
    (!filled?'<span class="cell-position">'+key+'</span>':'')+
    (well.date?'<span class="cell-date">'+esc(cellShortDate(well.date))+'</span>':'')+
    (cellLabel?'<strong class="cell-line">'+esc(cellLabel)+'</strong>':'')+
    (well.kind?'<span class="cell-kind">['+esc(well.kind)+']</span>':'')+
    (well.medium?'<span class="cell-medium">'+esc(well.medium)+'</span>':'')+
    (well.other?'<span class="cell-other">'+esc(well.other)+'</span>':'')+cellExtra(well).map(v=>'<span class="cell-extra">'+esc(v)+'</span>').join('');
  return '<button type="button" class="'+cls+'"'+(filled?' style="--cell-color:'+cellColor(well)+'"':'')+' data-action="cell-select" data-id="'+esc(plate.id)+'/'+key+'" aria-pressed="'+cellSelection(plate).has(key)+'" aria-label="'+esc([key,...details].join(' · '))+'" title="'+esc([key,...details].join(' · '))+'">'+contents+'</button>';
}
function markCellStatus(plate,keys,status){
  if(!['','used','poor'].includes(status)) return;
  for(const key of keys){
    if(!cellCoords(plate).includes(key)) continue;
    const well={date:'',cellLine:'',passage:'',kind:'',medium:'',other:'',status:'',vector:'',sorting:'',diffFrom:'',diffTo:'',thaw:'',transfection:'',confluency:'',...plate.wells[key],status};
    if(Object.values(well).some(Boolean)) plate.wells[key]=well;else delete plate.wells[key];
  }
}
function cellEditor(plate){
  const keys=[...cellSelection(plate)];
  if(!keys.length) return '<p class="muted map-selection">Tap or click wells to select them; tap again to deselect.</p>';
  const multi=keys.length>1, common=field=>{
    const values=keys.map(k=>plate.wells[k]?.[field]||'');
    return values.every(v=>v===values[0])?values[0]:'';
  };
  const field=(label,name,type='text',mandatory=false)=>{
    const required=mandatory&&keys.some(k=>!String(plate.wells[k]?.[name]||'').trim());
    return '<label class="field">'+label+(mandatory?' *':'')+'<input name="'+name+'" type="'+type+'" value="'+esc(common(name))+'"'+(required?' required':'')+(['passage','other','vector','diffFrom','diffTo','transfection','confluency'].includes(name)?' autocomplete="off"':'')+(name==='confluency'?' min="0" max="100" step="any"':'')+'></label>';
  };
  const kind=common('kind');
  return '<form class="well-edit cell-edit" data-cell-edit="'+esc(plate.id)+'"><p class="map-selection"><strong>'+keys.length+' selected:</strong> '+esc(keys.join(', '))+'</p>'+
    '<div class="fields">'+field('Date','date','date',true)+field('Cell Line','cellLine','text',true)+field('Passaging Number','passage')+
    '<label class="field">Type<select name="kind">'+
    '<option value=""'+(!kind?' selected':'')+'>None</option>'+['T','SC'].map(v=>'<option value="'+v+'"'+(kind===v?' selected':'')+'>'+v+'</option>').join('')+
    '</select></label>'+field('Medium','medium')+field('Other','other')+
    field('Infection · Virus / Plasmid Vector','vector')+'<fieldset class="cell-sorting"><legend>Sorting</legend>'+[['','None'],['pre','Pre-sorting'],['post','Post-sorting']].map(([v,l])=>'<label class="choice"><input type="radio" name="sorting" value="'+v+'"'+(common('sorting')===v?' checked':'')+'>'+l+'</label>').join('')+'</fieldset>'+
    '<div class="full"><label class="field">Differentiation</label><div class="cell-differentiation">'+field('From','diffFrom')+'<span>→</span>'+field('To','diffTo')+'</div></div>'+
    (plate.type==='dish'?field('Thawing Date','thaw','date')+field('Transfection · Vector','transfection')+field('Confluency (%)','confluency','number'):'')+'</div>'+
    '<p class="notice" data-cell-error role="status"></p>'+
    (multi?'<p class="muted">Blank mixed fields retain individual values. Select None to remove T / SC.</p>':'')+
    '<div class="actions"><button type="submit" class="primary">Apply</button>'+action('cell-mark-used','Used',plate.id,'cell-used-action')+action('cell-mark-poor','Poor',plate.id,'cell-poor-action')+action('cell-mark-active','Active',plate.id)+action('cell-deselect','Deselect',plate.id)+action('cell-clear','Clear Wells',plate.id)+'</div></form>';
}
function moveCellPlate(id,delta){
  if(delta!==-1&&delta!==1) return false;
  const index=state.cellPlates.findIndex(plate=>plate.id===id), target=index+delta;
  if(index<0||target<0||target>=state.cellPlates.length) return false;
  [state.cellPlates[index],state.cellPlates[target]]=[state.cellPlates[target],state.cellPlates[index]];
  return true;
}
function cellMoveButton(plate,direction,disabled){
  const up=direction==='up', label=up?'Move plate up':'Move plate down';
  return '<button type="button" class="icon cell-move" data-action="cell-move-'+direction+'" data-id="'+esc(plate.id)+'" aria-label="'+label+'" title="'+label+'"'+(disabled?' disabled':'')+'>'+(up?'↑':'↓')+'</button>';
}
function cellPlateCard(plate,index){
  const {rows,columns,label}=cellPlateTypes[plate.type],keys=cellCoords(plate);
  const grid=plate.type==='dish'?'<div class="dish-grid">'+keys.map((k,i)=>'<div class="dish-slot"><span class="plate-axis">'+(i+1)+'</span>'+cellWellMarkup(plate,k)+'</div>').join('')+'</div>':'<div class="cell-grid'+'" style="--cell-cols:'+columns+'">'+
    '<span></span>'+Array.from({length:columns},(_,i)=>'<span class="plate-axis">'+(i+1)+'</span>').join('')+
    Array.from({length:rows},(_,i)=>'<span class="plate-axis">'+String.fromCharCode(65+i)+'</span>'+keys.slice(i*columns,(i+1)*columns).map(k=>cellWellMarkup(plate,k)).join('')).join('')+'</div>';
  return '<article class="map cell-plate-card" data-cell-plate="'+esc(plate.id)+'"><div class="section-head"><h3>'+esc(label)+' · '+(index+1)+'</h3><div class="actions cell-card-actions">'+(plate.type==='dish'?action('dish-add','+ Dish',plate.id)+action('dish-delete-selected','Delete Selected Dish',plate.id):'')+cellMoveButton(plate,'up',index===0)+cellMoveButton(plate,'down',index===state.cellPlates.length-1)+remove('cell-remove',plate.id,'Delete Cell Plate')+'</div></div>'+
    '<label class="field">Plate Name<input type="text" data-cell-title="'+esc(plate.id)+'" value="'+esc(plate.title)+'" placeholder="'+esc(label)+'"></label>'+
    '<div class="grid-overflow cell-grid-overflow">'+grid+'</div><div class="cell-editor-slot">'+cellEditor(plate)+'</div></article>';
}
function cellPlateMarkup(){
  prepareCellColors();
  const buttons=Object.entries(cellPlateTypes).map(([key,type])=>action('cell-add','+ '+esc(type.label),key)).join('');
  return section('Cell Plate','<p class="muted">Shared across all dates · latest layout saved to OneDrive.</p><div class="actions cell-add-buttons">'+buttons+'</div><div class="stack">'+state.cellPlates.map(cellPlateCard).join('')+'</div>','<span class="muted" data-cell-updated>'+esc(cellUpdatedText())+'</span>');
}
function refreshCellSelection(plate){
  const card=[...view.querySelectorAll('[data-cell-plate]')].find(el=>el.dataset.cellPlate===plate.id);
  if(!card) return;
  for(const button of card.querySelectorAll('[data-action="cell-select"]')) button.setAttribute('aria-pressed',String(cellSelection(plate).has(button.dataset.id.split('/')[1])));
  card.querySelector('.cell-editor-slot').innerHTML=cellEditor(plate);
}
function applyCellFields(plate,keys,values){
  const multi=keys.length>1, updates=[];
  for(const key of keys){
    if(!cellCoords(plate).includes(key)) continue;
    const well={date:'',cellLine:'',passage:'',kind:'',medium:'',other:'',status:'',vector:'',sorting:'',diffFrom:'',diffTo:'',thaw:'',transfection:'',confluency:'',...plate.wells[key]};
    for(const field of ['date','cellLine','passage','medium','other','vector','diffFrom','diffTo',...(plate.type==='dish'?['thaw','transfection','confluency']:[])]){
      const value=String(values[field]??'').trim();
      if(!multi||value||keys.every(k=>String(plate.wells[k]?.[field]||'')===String(plate.wells[keys[0]]?.[field]||''))) well[field]=value;
    }
    if(['','pre','post'].includes(values.sorting))well.sorting=values.sorting;
    if(well.confluency!==undefined&&well.confluency!==''&&(!Number.isFinite(Number(well.confluency))||Number(well.confluency)<0||Number(well.confluency)>100))throw Error('Confluency must be 0–100%.');
    if(['','T','SC'].includes(values.kind)) well.kind=values.kind;
    if(!dateValid(well.date)||!well.cellLine.trim()) throw Error('Date and Cell Line are required for every selected well.');
    updates.push([key,well]);
  }
  for(const [key,well] of updates) plate.wells[key]=well;
}
function runMarkup(run,index){
  const buttons=action('add-run-layout','+ 96-well',run.id+'/plate')+action('add-run-layout','+ 8-well strip',run.id+'/strip');
  return '<section class="qpcr-run" data-qpcr-run="'+esc(run.id)+'"><div class="section-head"><h3>Run '+(index+1)+'</h3><div class="actions">'+buttons+remove('remove-run',run.id,'Delete Run')+'</div></div>'+
    (run.maps.length?'<div class="stack">'+run.maps.map(mapMarkup).join('')+'</div><div class="qpcr-master-mix" data-run-mix>'+Runs.mixMarkup(run.maps)+'</div>':'<p class="muted">Choose a plate or strip to start this run.</p>')+'</section>';
}
function mapSection(n,isQPCR){
  if(isQPCR){
    const runs=Runs.groupRuns(n.maps,n.qpcrRuns);
    return section('qRT-PCR Plate Design','<div class="actions" style="margin-bottom:11px">'+action('add-run','+ Run','','primary')+'</div><p class="muted run-help">Add a new run for a different time. Add layouts inside a run for simultaneous runs.</p><div class="stack">'+(runs.map(runMarkup).join('')||'<p class="muted">Add a run to start.</p>')+'</div>');
  }
  const maps=n.maps.filter(map=>map.type!=='qpcr');
  return section('Staining Layout','<div class="actions" style="margin-bottom:11px">'+action('add-map','+ 96-well','if96','primary')+action('add-map','+ Slide','slide')+'</div><div class="stack">'+(maps.map(mapMarkup).join('')||'<p class="muted">Add a layout to assign positions.</p>')+'</div>');
}
function addRunLayout(n,type,id=null){
  if(!['plate','strip'].includes(type))return null;
  if(id&&!Runs.groupRuns(n.maps,n.qpcrRuns).some(run=>run.id===id))return null;
  if(!id)id=createRun(n);
  const group=n.maps.filter(m=>m.type==='qpcr'&&Runs.runId(m)===id);
  if(type==='strip'){
    const stack=group.find(m=>Runs.isStrip(m)&&Runs.shape(m).rows<Runs.MAX_STRIPS);
    if(stack){stack.stripCount=Runs.shape(stack).rows+1;return stack;}
  }
  const layout=mapFor('qpcr');
  layout.runId=id||layout.id;layout.layout=type==='strip'?'strip':'plate';
  if(type==='strip')layout.stripCount=1;
  for(const [field,source] of [['sampleList','samples'],['targetList','targets']]){
    layout[field]=group.length?[...new Set(group.flatMap(m=>(m[field]||'').split(',').map(x=>x.trim()).filter(Boolean)))].join(', '):
      n[source].map(item=>item.name).join(', ');
  }
  n.maps.push(layout);return layout;
}
function createRun(n){
  const id=newId();
  n.qpcrRuns=[...new Set([...Runs.groupRuns(n.maps,n.qpcrRuns).map(run=>run.id),id])];
  return id;
}
function removeRun(n,id){
  const run=Runs.groupRuns(n.maps,n.qpcrRuns).find(r=>r.id===id);
  if(!run)return false;
  n.maps=n.maps.filter(m=>!(m.type==='qpcr'&&Runs.runId(m)===id));
  n.qpcrRuns=(n.qpcrRuns||[]).filter(r=>r!==id);
  return true;
}
function refreshRunMix(map){
  if(map.type!=='qpcr')return;
  const id=Runs.runId(map),run=[...view.querySelectorAll('[data-qpcr-run]')].find(el=>el.dataset.qpcrRun===id);
  if(run)run.querySelector('[data-run-mix]').innerHTML=Runs.mixMarkup(activeNote().maps.filter(m=>m.type==='qpcr'&&Runs.runId(m)===id));
}
function previewPalette(index){
  const hues=[2,28,50,128,205,236,278];
  const saturation=[75,83,75,43,66,50,55];
  const family=index%hues.length;
  const cycle=Math.floor(index/hues.length);
  const lightness=[88,83,93,86,91,85,92][cycle%7];
  return 'hsl('+hues[family]+' '+saturation[family]+'% '+lightness+'%)';
}
function plateSampleColors(map,wells){
  const names=[...new Set(wells.map(key=>map.wells[key]?.sample).filter(Boolean))];
  return new Map(names.map((name,index)=>[name,map.type==='qpcr'?Runs.sampleColor(index):previewPalette(index)]));
}
function runSampleColors(maps){
  const names=[...new Set(maps.flatMap(m=>coords(m).map(key=>m.wells[key]?.sample).filter(Boolean)))];
  return new Map(names.map((name,index)=>[name,Runs.sampleColor(index)]));
}
function targetInkStyle(colors,target){
  const ink=colors.get(String(target||'').trim());
  return ink?'--target-ink:'+ink.light+';--target-ink-dark:'+ink.dark:'';
}
function platePreview(map,index,compact=false,runColors=null,targetColors=Runs.targetColors([map])){
  const wells=coords(map), strip=Runs.isStrip(map), {columns}=shape(map), allColors=runColors||plateSampleColors(map,wells);
  const names=[...new Set(wells.map(k=>map.wells[k]?.sample).filter(Boolean))], colors=new Map(names.map(name=>[name,allColors.get(name)]));
  const numbered='<span></span>'+Array.from({length:columns},(_,i)=>'<span class="plate-axis">'+(i+1)+'</span>').join('');
  const rows=Runs.visibleRows(map).map(({row,keys})=>'<span class="plate-axis">'+String.fromCharCode(65+row)+'</span>'+
    keys.map(key=>{
      const {sample='',target=''}=map.wells[key]||{};
      if(strip&&!Runs.assigned(map.wells[key]))return '<span class="strip-gap" aria-hidden="true"></span>';
      const tooltip=[key,sample,target].filter(Boolean).join(' · ');
      return '<div class="preview-well" data-preview-well="'+key+'" title="'+esc(tooltip)+'" aria-label="'+esc(tooltip)+'"'+
        (sample?' style="--sample-color:'+colors.get(sample)+'"':'')+'><span class="plate-target"'+' style="'+targetInkStyle(targetColors,target)+(compact?';--target-chars:'+Math.max(1,Array.from(target).length):'')+'"'+'>'+esc(target)+'</span></div>';
    }).join('')).join('');
  const legend=names.length?'<ul>'+names.map(name=>'<li style="--sample-color:'+colors.get(name)+'">'+esc(name)+'</li>').join('')+'</ul>':'<p class="muted">No samples assigned.</p>';
  return '<article class="plate-card'+(compact?' plate-card-compact':'')+(strip?' strip-card':'')+'"><h3>'+esc(map.title||(strip?'8-well Strips':'Plate '+(index+1)))+'</h3><div class="plate-preview-layout">'+
    '<div class="plate-preview-grid" aria-label="'+(strip?'8-well strips':'96-well plate')+'">'+numbered+rows+'</div><aside class="plate-legend"><h4>Samples</h4>'+legend+'</aside></div></article>';
}
function runPreview(n,compact=false){
  const targetColors=Runs.targetColors(n.maps);
  return Runs.groupRuns(n.maps,n.qpcrRuns).map((run,index)=>{
    const colors=runSampleColors(run.maps),cards=run.maps.map((map,i)=>mapHasData(map)?platePreview(map,i,compact,colors,targetColors):'').join('');
    return cards?'<section class="run-preview"><h3>Run '+(index+1)+'</h3>'+(compact?cards:'<div class="stack">'+cards+'</div>')+'</section>':'';
  }).join('');
}
function platePreviewSection(n){
  const previews=runPreview(n);
  return section('qRT-PCR Plates & Strips',previews?'<div class="stack">'+previews+'</div>':'<p class="muted">Assign wells in qRT-PCR to preview layouts here.</p>');
}
function documentPlates(n){
  const cards=runPreview(n,true);
  return cards?'<section class="doc-plates"><h2>qRT-PCR Plates</h2>'+cards+'</section>':'';
}
function documentMarkup(n){return '<article class="doc">'+documentContent(n)+'</article>';}
function documentContent(n){
  const exp=experimentsFor(n).filter(batchHasContent);
  return '<time class="doc-date" datetime="'+n.date+'">'+n.date+'</time><h1>' +esc(n.title||'Research Note')+'</h1>'+
    (n.objective?'<p class="doc-objective"><strong>Objective</strong> '+esc(n.objective)+'</p>':'')+
    (exp.length?'<section class="doc-experiments"><h2>Ongoing Experiments</h2>'+exp.map(b=>'<div class="doc-block"><h3>'+esc(b.name||'Experiment')+(batchStatus(b)?' · Completed':'')+'</h3>'+
    docField('Batch Start Date',dateValid(b.start)?b.start+' · '+dayValue(b.start,n.date):b.start)+docField('Samples',b.samples)+docField('Conditions',b.conditions)+
    docField('Progress',b.history)+docField('Protocol / Reagent Lot / File',b.protocol)+'</div>').join('')+'</section>':'')+
    documentPlates(n)+(n.results||n.photos.length?'<section><h2>Results &amp; Interpretation</h2>'+(n.results?'<p>'+esc(n.results)+'</p>':'')+
      documentPhotos(n.photos)+'</section>':'')+
    (n.discussion.trim()?'<section><h2>Discussion</h2><p>'+esc(n.discussion)+'</p></section>':'')+
    (n.future.trim()?'<section><h2>Future Plan</h2><p>'+esc(n.future)+'</p></section>':'');
}
function photoRows(photos){
  const rows=[];
  const append=items=>{for(let i=0;i<items.length;i+=3)rows.push(items.slice(i,i+3));};
  append(photos.filter(photo=>!isAnalysisGraph(photo)));
  const batches=new Map(),legacy=[];
  for(const photo of photos.filter(isAnalysisGraph)){
    // Stored graph identity is qPCR graph:<batch>:["reference","target","control"].
    // Read the identity, not the editable caption, to retain the correct grouping.
    const marker=photo.name.indexOf(":[");
    let key;
    try{key=JSON.parse(photo.name.slice(marker+1));}catch{}
    if(marker<0||!Array.isArray(key)||key.length<2){legacy.push(photo);continue;}
    const batch=JSON.stringify([photo.name.slice(0,marker),key[0]]);
    if(!batches.has(batch))batches.set(batch,new Map());
    const targets=batches.get(batch),target=key[1];
    if(!targets.has(target))targets.set(target,[]);
    targets.get(target).push(photo);
  }
  for(const targets of batches.values()){
    const groups=[...targets.values()];
    // If independent controls are present, start a separate row for each gene.
    // Single-control experiments retain the ordinary three-per-row layout.
    if(groups.some(group=>group.length>1))for(const group of groups)append(group);
    else append(groups.flat());
  }
  append(legacy);
  return rows;
}
function documentPhotos(photos,editable=false){
  if(!photos.length) return '';
  return '<div class="doc-photos">'+photoRows(photos).map(row=>'<div class="doc-photo-row">'+row.map(photo=>{
    const caption=editable?input('Caption',photo.caption,'photos/'+photo.id+'/caption')+remove('remove-photo',photo.id,'Delete photo'):
      esc(photo.caption);
    return '<figure><img src="'+esc(photo.data)+'" alt="'+esc(photo.caption||'Result photo')+'">'+(editable||caption?'<figcaption>'+caption+'</figcaption>':'')+'</figure>';
  }).join('')+'</div>').join('')+'</div>';
}
function documentEditorMarkup(n){
  const experiments=experimentsFor(n).map(batch=>{
    const path='batches/'+batch.id+'/';
    return '<div class="doc-block"><div class="fields">'+input('Experiment / Batch',batch.name,path+'name')+
      input('Batch Start Date',batch.start,path+'start',{type:'date'})+input('Samples',batch.samples,path+'samples')+
      input('Conditions',batch.conditions,path+'conditions')+area('Progress',batch.history,path+'history',true)+
      input('Protocol / Reagent Lot / File',batch.protocol,path+'protocol',{full:true})+'</div>'+
      '<div class="section-head" style="margin-top:8px"><output class="muted" data-day="'+esc(batch.id)+'">'+dayValue(batch.start,n.date)+'</output>'+
      (batchStatus(batch)?'<strong>Completed</strong>'+action('reopen-batch','Reopen',batch.id):action('complete-batch','Complete',batch.id))+remove('remove-batch',batch.id,'Delete experiment')+'</div></div>';
  }).join('');
  return '<article class="doc doc-editor"><div class="editor-page"><time class="doc-date" datetime="'+n.date+'">'+n.date+'</time><div class="stack">'+
    '<div class="doc-title-edit">'+input('Record Title',n.title,'title')+'</div>'+
    '<div class="doc-objective-edit">'+area('Objective',n.objective,'objective')+'</div></div>'+
    '<section class="doc-experiments"><h2>Ongoing Experiments</h2>'+experiments+action('add-batch','+ Experiment')+'</section></div>'+
    '<div class="editor-page">'+documentPlates(n)+'<section><h2>Results &amp; Interpretation</h2>'+area('Results',n.results,'results')+documentPhotos(n.photos,true)+
    '<div class="actions" style="margin-top:9px">'+action('add-photos','+ Photos')+'</div></section>'+
    '<section><h2>Discussion</h2>'+area('Discussion',n.discussion,'discussion')+'</section>'+
    '<section><h2>Future Plan</h2>'+area('Future Plan',n.future,'future')+'</section></div></article>';
}
function docField(label,value){return String(value??'').trim()?'<p><strong>'+label+'</strong> '+esc(value)+'</p>':'';}
function archivedSlide(map){
  const entries=Object.entries(map.archivedWells||{});
  return entries.length?'<h4>Archived Slide Positions</h4>'+entries.map(([key,w])=>docField(esc(key),[w.sample,w.group,w.panel,w.memo].filter(Boolean).join(' · '))).join(''):'';
}
function documentPreview(n){
  return '<div class="doc-pager" role="group" aria-label="Document pages">'+
    action('previous-page','‹','','','Previous page')+'<output class="muted" aria-live="polite">1 / 1</output>'+
    action('next-page','›','','','Next page')+'</div>'+
    '<div class="doc-paper-fit"><div class="doc-paper-frame"><article class="doc doc-sheet" aria-label="Document preview"><div class="doc-page-window"><div class="doc-page-content"></div></div>'+
    '<template class="doc-source">'+documentContent(n)+'</template></article></div></div>';
}
// The document is always laid out at full A4 dimensions, then visually scaled as a whole.
function fitPaperPreview(fit,frame,sheet){
  const available=fit.clientWidth, width=sheet.offsetWidth, height=sheet.offsetHeight;
  if(!available||!width||!height) return;
  const scale=Math.min(1,available/width);
  frame.style.width=width*scale+'px';
  frame.style.height=height*scale+'px';
  sheet.style.transform='scale('+scale+')';
}
function documentTextSlice(node,start,end){
  const clone=node.cloneNode(false);
  const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
  let offset=0, first=null,last=null,from=0,to=0;
  for(let text=walker.nextNode();text;text=walker.nextNode()){
    const length=text.length;
    if(!first&&start<offset+length){first=text;from=Math.max(0,start-offset);}
    if(end>offset&&end<=offset+length){last=text;to=end-offset;break;}
    offset+=length;
  }
  if(first&&last){
    const range=document.createRange();
    range.setStart(first,from);range.setEnd(last,to);
    clone.append(range.cloneContents());
  }
  return clone;
}
function paginateDocument(viewport,source){
  if(!viewport.clientWidth||!viewport.clientHeight) return;
  viewport.style.overflowY='hidden';
  const height=viewport.clientHeight, pages=[];
  let page, wrappers;
  function startPage(){
    page=document.createElement('div');page.className='doc-page-content';
    wrappers=new Map();pages.push(page);viewport.replaceChildren(page);
    viewport.scrollTop=0;
  }
  function parentFor(ancestors){
    let parent=page;
    for(const original of ancestors){
      if(!wrappers.has(original)){
        const copy=original.cloneNode(false);
        parent.append(copy);wrappers.set(original,copy);
      }
      parent=wrappers.get(original);
    }
    return parent;
  }
  function prune(parent){
    while(parent!==page&&!parent.childNodes.length){
      const dead=parent;parent=parent.parentNode;dead.remove();
      for(const [key,value] of wrappers) if(value===dead) wrappers.delete(key);
    }
  }
  function fits(){return page.offsetHeight<=height;}
  function tryAdd(node,ancestors){
    const parent=parentFor(ancestors);parent.append(node);
    if(fits()) return true;
    node.remove();prune(parent);return false;
  }
  function addText(node,ancestors){
    const value=node.textContent;
    let pos=0;
    while(pos<value.length){
      let low=pos+1,high=value.length,best=pos;
      while(low<=high){
        const mid=Math.floor((low+high)/2), candidate=documentTextSlice(node,pos,mid);
        const parent=parentFor(ancestors);parent.append(candidate);
        const okay=fits();candidate.remove();prune(parent);
        if(okay){best=mid;low=mid+1;}else high=mid-1;
      }
      if(best===pos){
        if(page.childNodes.length){startPage();continue;}
        // A renderable page always fits at least one normal line. Retain exceptional content with scrolling.
        parentFor(ancestors).append(documentTextSlice(node,pos,value.length));break;
      }
      if(best<value.length){
        const space=value.slice(pos,best).search(/\s+[^\s]*$/);
        if(space>=Math.max(1,best-pos-24)) best=pos+space+1;
        // Never split a UTF-16 surrogate pair.
        if(best>pos+1&&/[\uD800-\uDBFF]/.test(value[best-1])) best--;
      }
      parentFor(ancestors).append(documentTextSlice(node,pos,best));pos=best;
      if(pos<value.length) startPage();
    }
  }
  function add(node,ancestors=[]){
    if(tryAdd(node.cloneNode(true),ancestors)) return;
    // These containers can be split between child blocks but photo rows and individual plates stay together.
    if(node.matches('section,.doc-block,.doc-photos')&&node.children.length){
      for(const child of node.children) add(child,[...ancestors,node]);
      return;
    }
    if(node.matches('p,h1,h2,h3')&&node.textContent.length>1){
      addText(node,ancestors);return;
    }
    if(page.childNodes.length) startPage();
    if(!tryAdd(node.cloneNode(true),ancestors)){
      // Very tall photo/caption or plate: retain the full content, allowing vertical scrolling on that page.
      parentFor(ancestors).append(node.cloneNode(true));
    }
  }
  startPage();
  for(const node of source.content.children) add(node);
  viewport.rnPages=pages;
  updateDocumentPages();
}
function updateDocumentPages(delta=0){
  const viewport=view.querySelector('.doc-page-window');
  if(!viewport) return;
  const pages=viewport.rnPages||[];
  const count=Math.max(1,pages.length);
  documentPage=Math.min(count-1,Math.max(0,documentPage+delta));
  if(pages[documentPage]&&viewport.firstElementChild!==pages[documentPage]){
    viewport.replaceChildren(pages[documentPage]);viewport.scrollTop=0;
  }
  // Normal pages are fixed-size; only exceptional oversized blocks need internal scrolling.
  viewport.style.overflowY=pages[documentPage]?.offsetHeight>viewport.clientHeight?'auto':'hidden';
  const pager=view.querySelector('.doc-pager');
  if(!pager) return;
  pager.querySelector('output').textContent=(documentPage+1)+' / '+count;
  pager.querySelector('[data-action="previous-page"]').disabled=documentPage===0;
  pager.querySelector('[data-action="next-page"]').disabled=documentPage===count-1;
  fitDocumentPlateTargets(viewport);
}
function fitTargetSize(limit,maxSize,measured){
  return measured>limit?maxSize*Math.max(0.1,limit)/measured:maxSize;
}
function fitDocumentPlateTargets(scope){
  const labels=scope.querySelectorAll('.plate-card-compact .plate-target');
  if(!labels.length) return;
  const context=document.createElement('canvas').getContext('2d');
  if(!context) return;
  for(const label of labels){
    if(!label.clientWidth||!label.textContent) continue;
    const maxPx=8;
    context.font=maxPx+'px '+getComputedStyle(label).fontFamily;
    const size=fitTargetSize(label.clientWidth-2,maxPx,context.measureText(label.textContent).width);
    label.style.setProperty('--target-fit',size+'px');
  }
}
function watchDocumentPages(){
  const container=view.querySelector('.doc-page-window');
  if(!container){
    const stage=view.querySelector('.doc-stage');
    if(stage) fitDocumentPlateTargets(stage);
    return;
  }
  const source=view.querySelector('.doc-source');
  const fit=view.querySelector('.doc-paper-fit'), paperFrame=view.querySelector('.doc-paper-frame'), sheet=view.querySelector('.doc-sheet');
  const scalePaper=()=>{if(container.isConnected) fitPaperPreview(fit,paperFrame,sheet);};
  let frame=0;
  const refresh=()=>{
    if(!container.isConnected) return;
    if(frame) cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      frame=0;
      if(!container.isConnected) return;
      scalePaper();
      paginateDocument(container,source);
    });
  };
  scalePaper();refresh();
  if(document.fonts) document.fonts.ready.then(refresh);
  if(typeof ResizeObserver==='function'){
    // Device rotation or narrow screens only change the visual scale, not page breaks.
    documentObserver=new ResizeObserver(scalePaper);
    documentObserver.observe(fit);
  } else {
    const onResize=()=>{if(container.isConnected) scalePaper();else window.removeEventListener('resize',onResize);};
    window.addEventListener('resize',onResize);
  }
  // Preload source images and give every clone a stable aspect ratio before measuring.
  const images=Array.from(source.content.querySelectorAll('img'));
  if(images.length) Promise.all(images.map(original=>new Promise(resolve=>{
    const image=new Image();
    image.onload=()=>{
      if(image.naturalWidth&&image.naturalHeight){
        original.width=image.naturalWidth;original.height=image.naturalHeight;
      }
      resolve();
    };
    image.onerror=resolve;image.src=original.src;
  }))).then(refresh);
}
function renderView(){
  documentObserver?.disconnect();
  const n=activeNote();
  if(n&&window.RNTools.isTool(tab)){view.hidden=true;window.RNTools.show(tab,state.active);return;}
  window.RNTools.hide();view.hidden=false;
  if(!n){view.innerHTML='<p class="muted">Select a date to open a note.</p>';return;}
  switch(tab){
    case 'calculator':window.RNQPCR.mount(view);break;
    case 'primer':window.RNPrimer.mount(view,{get:()=>state.genes,save:gene=>{if(conflictDates.length)throw Error('Resolve sync conflict first.');const i=state.genes.findIndex(x=>x.name.toLowerCase()===gene.name.toLowerCase());if(i<0)state.genes.push(gene);else state.genes[i]=gene;save();},remove:gene=>{if(conflictDates.length)throw Error('Resolve sync conflict first.');state.genes=state.genes.filter(x=>x.name!==gene);save();}});break;
    case 'overview':view.innerHTML=overviewMarkup(n);break;
    case 'experiments':view.innerHTML=experimentsMarkup(n);break;
    case 'cellplate':view.innerHTML=cellPlateMarkup();break;
    case 'staining':view.innerHTML=mapSection(n,false);break;
    case 'qpcr':view.innerHTML=mapSection(n,true);break;
    case 'plates':view.innerHTML=platePreviewSection(n);break;
    case 'document':
      view.innerHTML='<div class="actions doc-toolbar">'+action('edit-document',editingDocument?'Done':'Edit')+
        action('show-export','Export','','primary')+action('backup','Backup')+'</div><div class="doc-stage">'+
        (editingDocument?documentEditorMarkup(n):documentPreview(n))+'</div>';
      watchDocumentPages();
      break;
  }
}
// User-initiated qPCR artifact saves use the same authenticated app-folder store.
window.RNTools.onSaveExport=async(kind,filename,blob)=>{
  if(!cloudStore||!window.RNAuth?.account)throw Error('Connect to OneDrive before saving.');
  return cloudStore.saveQPCRExport(kind,filename,blob);
};
// Native tool modules keep raw qPCR tables in memory. Only generated PNG graphs enter notes.
window.RNTools.onGraphs=(date,batch,graphs)=>{
  const note=state.notes[date];if(!note)return true;if(conflictDates.length||imagePending)return false;
  const prefix='qPCR graph:'+batch+':',previous=new Map(note.photos.filter(p=>p.name.startsWith(prefix)).map(p=>[p.name,p]));
  const next=graphs.map(g=>{
    const name=prefix+g.key,old=previous.get(name);
    return {id:old?.id||newId(),name,caption:old?.caption??g.caption,data:g.data};
  });
  if(!next.length)return true;
  const unchanged=next.length===previous.size&&next.every(p=>previous.get(p.name)?.data===p.data);
  if(unchanged)return true;
  note.photos=[...note.photos.filter(p=>!p.name.startsWith(prefix)),...next];
  save();
  if(state.active===date&&tab==='document')renderView();
  notice(next.length+' qPCR graph(s) added to Document.');
  return true;
};
function notice(message=''){$('notice').textContent=message;}
function chooseTab(next,focus=false){
  tab=next;updateHeader();renderTabs();renderView();notice();
  if(focus) $('tab-'+next).focus();
}
$('tabs').addEventListener('click',event=>{
  const button=event.target.closest('[data-tab]');
  if(button) chooseTab(button.dataset.tab,true);
});
$('tabs').addEventListener('keydown',event=>{
  let index=tabs.findIndex(([key])=>key===tab);
  switch(event.key){
    case 'ArrowLeft':index=(index+tabs.length-1)%tabs.length;break;
    case 'ArrowRight':index=(index+1)%tabs.length;break;
    case 'Home':index=0;break;
    case 'End':index=tabs.length-1;break;
    default:return;
  }
  event.preventDefault();chooseTab(tabs[index][0],true);
});
$('archive').addEventListener('change',event=>{
  if(event.target.matches('[data-calendar-month]'))navigateArchive(event.target.value,'[data-calendar-month]');
});
$('archive').addEventListener('click',event=>{
  const shift=event.target.closest('[data-calendar-shift]');
  if(shift){const delta=Number(shift.dataset.calendarShift);navigateArchive(window.RNCalendar.shiftMonth(archiveMonth,delta),'[data-calendar-shift="'+delta+'"]:not(:disabled)');return;}
  if(event.target.closest('[data-calendar-today]')){closeArchiveMenu();notice();openDate(getCalendarToday());return;}
  if(event.target.closest('[data-calendar-current]')&&state.active){navigateArchive(state.active.slice(0,7),'[aria-current=date]');return;}
  const button=event.target.closest('[data-date]');
  if(button){closeArchiveMenu();notice();openDate(button.dataset.date);$('archive').querySelector('[aria-current=date]')?.focus({preventScroll:true});return;}
  const options=event.target.closest('[data-note-menu]');
  if(options) showArchiveMenu(options,0,0);
});
function closeArchiveMenu(returnFocus=false){
  $('archiveMenu').hidden=true;
  if(returnFocus) menuTrigger?.focus();
  menuDate='';menuTrigger=null;
}
function showArchiveMenu(button,x,y){
  const date=button.dataset.date||button.dataset.noteMenu;
  if(!Object.hasOwn(state.notes,date)) return;
  const menu=$('archiveMenu'), box=button.getBoundingClientRect();
  menuDate=date;menuTrigger=button;menu.hidden=false;
  menu.style.left=Math.max(4,Math.min(x||box.left,window.innerWidth-menu.offsetWidth-5))+'px';
  menu.style.top=Math.max(4,Math.min(y||box.bottom,window.innerHeight-menu.offsetHeight-5))+'px';
  $('deleteDate').focus({preventScroll:true});
}
$('archive').addEventListener('contextmenu',event=>{
  const button=event.target.closest('[data-date]');
  if(!button||!Object.hasOwn(state.notes,button.dataset.date)) return;
  event.preventDefault();
  showArchiveMenu(button,event.clientX,event.clientY);
});
$('archive').addEventListener('keydown',event=>{
  const button=event.target.closest('[data-date]');
  if(!button||!(event.key==='ContextMenu'||(event.key==='F10'&&event.shiftKey))||!Object.hasOwn(state.notes,button.dataset.date)) return;
  event.preventDefault();showArchiveMenu(button,0,0);
});
document.addEventListener('pointerdown',event=>{
  if(!$('archiveMenu').contains(event.target)) closeArchiveMenu();
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!$('archiveMenu').hidden){event.preventDefault();closeArchiveMenu(true);}
});
window.addEventListener('resize',()=>closeArchiveMenu());
function deleteNote(date){
  if(!Object.hasOwn(state.notes,date)) return;
  const revisions=state.notes[date].batches;
  if(revisions.length){
    const next=Object.keys(state.notes).filter(d=>d>date).sort()[0]||new Date(Date.parse(date)+86400000).toISOString().slice(0,10);
    const target=state.notes[next]??=noteFor(next);
    state.deletedDates=state.deletedDates.filter(d=>d!==next);
    for(const b of revisions)if(!target.batches.some(x=>x.id===b.id))target.batches.push(clone({...b,completedOn:b.completedOn||(b.checked?date:'')}));
  }
  delete state.notes[date];
  state.deletedDates.push(date);
  if(state.active===date){
    const dates=Object.keys(state.notes).filter(archiveDateValid).sort().reverse(), next=dates.find(key=>key<date)||dates[0];
    if(next){openDate(next);return;}
    state.active='';tab='overview';editingDocument=false;selected.clear();anchors.clear();activeDrag=null;
  }
  save();render();
}
$('deleteDate').addEventListener('click',async ()=>{
  const date=menuDate;
  if(!date) return;
  if(imagePending&&photoDate===date){closeArchiveMenu(true);notice('Wait for the photo upload to finish.');return;}
  closeArchiveMenu(true);
  if(!await requestApproval('Delete the note dated '+date+'?','Delete')) return;
  deleteNote(date);notice('Deleted the note dated '+date+'.');
  const current=$('archive').querySelector('[aria-current=date]');
  (current||$('newNote')).focus({preventScroll:true});
});
$('newNote').addEventListener('click',()=>{
  $('newDate').value=getCalendarToday();$('dateDialog').showModal();
});
$('dateForm').addEventListener('submit',event=>{
  event.preventDefault();
  $('dateDialog').close();notice();openDate($('newDate').value);
});
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-close]');
  if(button) $(button.dataset.close).close();
});
function requestApproval(message,label){
  const dialog=$('confirmDialog');
  if(dialog.open) return Promise.resolve(false);
  dialog.returnValue='';
  $('confirmTitle').textContent=label==='Delete'?'Delete Record':'Confirm';
  $('confirmMessage').textContent=message;
  $('confirmAction').textContent=label;
  return new Promise(resolve=>{
    dialog.addEventListener('close',()=>resolve(dialog.returnValue==='approve'),{once:true});
    dialog.showModal();
  });
}
function showCopyDialog(mode){
  const dates=previousDates(state.active,mode), experiments=mode==='experiments';
  if(!dates.length){
    notice(experiments?'No earlier notes contain experiments to copy.':'No earlier notes are available.');
    return;
  }
  copyMode=mode;
  $('copyTitle').textContent=experiments?'Copy Experiments':'Copy Note';
  $('sourceDate').innerHTML=dates.map(date=>'<option value="'+date+'">'+date+' · '+esc(state.notes[date].title||'Untitled note')+'</option>').join('');
  $('sourceDate').value=dates[0];
  $('copyHint').textContent=experiments?'Experiments will be added to '+state.active+'.':
    noteHasContent(activeNote())?'Copying replaces the contents of '+state.active+'.':'The copy will use the current note date.';
  $('copyDialog').showModal();
}
$('copyPrevious').addEventListener('click',()=>showCopyDialog('note'));
function copyNote(source,target){
  const revisions=state.notes[target]?.batches||[];
  state.notes[target]={...JSON.parse(JSON.stringify(state.notes[source])),date:target,batches:revisions};
  openDate(target);
}
function copyExperiments(source,target){
  const existing=state.notes[target].batches;
  const copied=new Set(existing.map(batch=>batch.copiedFrom));
  const present=new Set(experimentsFor(state.notes[target]).map(b=>b.id));
  const additions=experimentsFor(state.notes[source]).filter(batch=>batchHasContent(batch)&&!present.has(batch.id)&&!copied.has(source+'/'+batch.id))
    .map(batch=>({...JSON.parse(JSON.stringify(batch)),id:newId(),checked:false,completedOn:'',deleted:false,copiedFrom:source+'/'+batch.id}));
  existing.push(...additions);
  return additions.length;
}
$('copyForm').addEventListener('submit',async event=>{
  event.preventDefault();
  const source=$('sourceDate').value,target=state.active;
  if(!previousDates(target,copyMode).includes(source)) return;
  if(copyMode==='experiments'){
    const count=copyExperiments(source,target);
    $('copyDialog').close();
    if(count) save();
    chooseTab('experiments');
    view.querySelector('[data-action="copy-experiments"]')?.focus({preventScroll:true});
    notice(count?'Copied '+count+' experiment'+(count===1?'':'s')+' from '+source+'.':'The experiments from this note were already copied.');
    return;
  }
  if(imagePending){$('copyHint').textContent='Wait for the photo upload to finish.';return;}
  if(noteHasContent(activeNote())&&!await requestApproval('Replace the contents of '+target+' with the note from '+source+'?','Replace')) return;
  $('copyDialog').close();copyNote(source,target);notice('Copied the note from '+source+'.');
});
function updateProgress(){
  const {done,total}=todoProgress(activeNote());
  $('taskCount').textContent=done+' / '+total+' complete';
  $('progressBar').style.width=(total?done/total*100:0)+'%';
}
view.addEventListener('toggle',event=>{
  const key=event.target.dataset.fold;
  if(key&&event.target.isConnected) folds.set(key,event.target.open);
},true);
view.addEventListener('input',event=>{
  const element=event.target;
  if(element.dataset.cellTitle){
    const plate=cellPlateById(element.dataset.cellTitle);
    if(plate){plate.title=element.value;saveCellPlate('cell-title/'+plate.id);}
    return;
  }
  if(element.dataset.catalog){
    const card=element.closest('.map'), map=mapById(card.dataset.map);
    const field=element.dataset.catalog;
    const siblings=activeNote().maps.filter(m=>m.type==='qpcr'&&Runs.runId(m)===Runs.runId(map));
    for(const sibling of siblings){
      sibling[field]=element.value;
      const other=[...view.querySelectorAll('.map[data-map]')].find(el=>el.dataset.map===sibling.id);
      if(other&&other!==card){const input=other.querySelector('[data-catalog="'+field+'"]');if(input)input.value=element.value;}
      if(other&&selected.get(sibling.id)?.size)showSelection(other,sibling);
    }
    if(field==='targetList')refreshTargetColors();
    save(historyTextGroup(element));return;
  }
  if(!element.dataset.bind||element.tagName==='SELECT') return;
  const [kind,id,field]=element.dataset.bind.split('/');
  const value=element.type==='checkbox'?element.checked:element.value;
  if(!id) activeNote()[kind]=value;
  else if(kind==='batches'){const batch=editBatch(activeNote(),id);if(!batch)return;batch[field]=value;}
  else collectionItem(kind,id)[field]=value;
  if(kind==='maps'&&field==='title') element.closest('.map').querySelector('.layout-title').textContent=value||layoutLabel(mapById(id));
  if(kind==='photos'&&field==='caption'){
    const photo=collectionItem(kind,id);
    element.closest('figure').querySelector('img').alt=value||'Result photo';
  }
  if(kind==='title'){
    const summary=$('archive').querySelector('[data-current-note-title]');
    if(summary)summary.textContent=value||'Untitled note';
    const row=$('archive').querySelector('[aria-current=date]');
    if(row){
      const label=state.active+' · '+(value||'Untitled note')+(state.active===getCalendarToday()?' · Today':'');
      row.setAttribute('aria-label',label);row.title=label;
    }
  }
  if(kind==='batches'&&field==='start') element.closest('.batch,.doc-block').querySelector('output').value=dayValue(value,state.active);
  if(element.type==='checkbox'){
    element.closest('.task-row').classList.toggle('done',value);
    updateProgress();
  }
  if(['title','objective','results','discussion','future'].includes(kind)) updateHeader();
  save(historyTextGroup(element));
});
view.addEventListener('change',async event=>{
  const element=event.target;
  const parts=element.dataset.bind?.split('/');
  if(element.tagName!=='SELECT'||parts?.[2]!=='columns') return;
  const map=mapById(parts[1]), columns=Number(element.value);
  const lost=Object.keys(map.wells).filter(key=>Number(key.slice(1))>columns);
  if(lost.length&&!await requestApproval('Delete the assignments in the columns being removed?','Delete')){
    element.value=String(map.columns);return;
  }
  lost.forEach(key=>delete map.wells[key]);
  map.columns=columns;selected.delete(map.id);anchors.delete(map.id);
  save();replaceCard(element.closest('.map'),map);
});
function showSelection(card,map){
  markWells(card,map);
  const selection=selected.get(map.id)||new Set();
  card.querySelector('.editor-panel').innerHTML=mapEditor(map,selection);
  card.querySelector('.assignment-table').innerHTML=wellsTable(map,selection.size?selection:null);
}
function refreshTargetColors(){
  const colors=Runs.targetColors(activeNote().maps);
  for(const card of view.querySelectorAll('.map[data-map]')){
    const map=mapById(card.dataset.map);
    if(map?.type!=='qpcr')continue;
    for(const well of card.querySelectorAll('[data-well]')){
      const label=well.querySelector('.well-target');
      if(label)label.style.cssText=targetInkStyle(colors,map.wells[well.dataset.well]?.target);
    }
  }
}
function replaceCard(card,map){
  const scroller=card.querySelector('.grid-overflow'), scroll=scroller.scrollLeft;
  const template=document.createElement('template');
  template.innerHTML=mapMarkup(map);
  const updated=template.content.firstElementChild;
  card.replaceWith(updated);
  updated.querySelector('.grid-overflow').scrollLeft=scroll;
  if(map.type==='qpcr'){
    const group=activeNote().maps.filter(m=>m.type==='qpcr'&&Runs.runId(m)===Runs.runId(map)),colors=runSampleColors(group);
    for(const member of group){
      const other=[...view.querySelectorAll('.map[data-map]')].find(el=>el.dataset.map===member.id);
      if(!other)continue;
      for(const well of other.querySelectorAll('[data-well]')){
        const color=colors.get(member.wells[well.dataset.well]?.sample);
        well.classList.toggle('filled',!!color);
        if(color)well.style.setProperty('--well-color',color);else well.style.removeProperty('--well-color');
      }
    }
    refreshRunMix(map);
    refreshTargetColors();
  }
  return updated;
}
function rectangle(map,from,to){
  const all=coords(map), {columns}=shape(map), a=all.indexOf(from), b=all.indexOf(to);
  if(a<0||b<0) return [];
  const aRow=Math.floor(a/columns),bRow=Math.floor(b/columns),aCol=a%columns,bCol=b%columns;
  return all.filter((_,index)=>{
    const row=Math.floor(index/columns),col=index%columns;
    return row>=Math.min(aRow,bRow)&&row<=Math.max(aRow,bRow)&&col>=Math.min(aCol,bCol)&&col<=Math.max(aCol,bCol);
  });
}
function selectionFor(map,from,to,base=new Set(),toggle=false){
  const result=new Set(base);
  if(toggle&&result.has(from)) result.delete(from);
  else for(const key of rectangle(map,from,to)) result.add(key);
  return result;
}
view.addEventListener('pointerdown',event=>{
  const well=event.target.closest('[data-well]');
  if(!well||event.button!==0||!event.isPrimary) return;
  const card=well.closest('.map'), map=mapById(card.dataset.map), grid=well.closest('.plate');
  event.preventDefault();
  const key=well.dataset.well, previous=selected.get(map.id)||new Set();
  const additive=event.shiftKey||event.metaKey||event.ctrlKey;
  const from=(event.shiftKey&&anchors.get(map.id))||key;
  const exclude=map.type==='qpcr'&&!event.shiftKey&&(event.metaKey||event.ctrlKey)&&previous.has(key);
  activeDrag={id:event.pointerId,card,map,grid,from,last:key,base:additive?previous:new Set(),previous,exclude};
  selected.set(map.id,selectionFor(map,from,key,activeDrag.base,additive&&!event.shiftKey));
  if(!event.shiftKey) anchors.set(map.id,key);
  markWells(card,map);
  grid.setPointerCapture(event.pointerId);
});
view.addEventListener('pointermove',event=>{
  const drag=activeDrag;
  if(!drag||event.pointerId!==drag.id) return;
  const well=document.elementFromPoint(event.clientX,event.clientY)?.closest('[data-well]');
  if(!well||well.closest('.map')!==drag.card||well.dataset.well===drag.last) return;
  drag.last=well.dataset.well;
  const selection=drag.exclude?new Set(drag.base):selectionFor(drag.map,drag.from,drag.last,drag.base);
  if(drag.exclude) for(const key of rectangle(drag.map,drag.from,drag.last)) selection.delete(key);
  selected.set(drag.map.id,selection);
  markWells(drag.card,drag.map);
});
function finishDrag(event,cancelled){
  const drag=activeDrag;
  if(!drag||event.pointerId!==drag.id) return;
  activeDrag=null;
  if(cancelled) selected.set(drag.map.id,drag.previous);
  showSelection(drag.card,drag.map);
  if(!cancelled) drag.grid.querySelector('[data-well="'+drag.last+'"]')?.focus({preventScroll:true});
}
view.addEventListener('pointerup',event=>finishDrag(event,false));
view.addEventListener('pointercancel',event=>finishDrag(event,true));
view.addEventListener('lostpointercapture',event=>finishDrag(event,true));
function selectWell(event,well){
  const card=well.closest('.map'), map=mapById(card.dataset.map), key=well.dataset.well;
  if(event.detail!==0) return;
  const additive=event.shiftKey||event.metaKey||event.ctrlKey;
  const from=(event.shiftKey&&anchors.get(map.id))||key;
  const base=additive?(selected.get(map.id)||new Set()):new Set();
  selected.set(map.id,selectionFor(map,from,key,base,additive&&!event.shiftKey));
  if(!event.shiftKey) anchors.set(map.id,key);
  showSelection(card,map);
}
function storeWell(map,key,well){
  const hasValues=map.type==='qpcr'?[well.sample,well.target].some(Boolean):
    [well.sample,well.features,antibodyText(well.antibodies)].some(Boolean);
  if(hasValues||Object.values(well.legacy||{}).some(Boolean)) map.wells[key]=well;
  else delete map.wells[key];
}
function updateQPCR(map,field,value){
  for(const key of selected.get(map.id)||[]) storeWell(map,key,{...map.wells[key],[field]:value});
}
function updateStaining(map,values){
  const keys=selected.get(map.id)||new Set();
  const patch=keys.size===1?values:Object.fromEntries(Object.entries(values).filter(([key,value])=>key==='antibodies'?value.length>0:Boolean(value)));
  if(!Object.keys(patch).length) return false;
  for(const key of keys) storeWell(map,key,{...map.wells[key],...patch});
  return true;
}
function rowsFromForm(form){
  return [...form.querySelectorAll('.ab-row')].map(row=>Object.fromEntries(['gene','host','wavelength'].map(key=>[key,row.querySelector('[name='+key+']').value.trim()]))).filter(row=>Object.values(row).some(Boolean));
}
view.addEventListener('submit',event=>{
  const form=event.target;
  if(form.dataset.cellEdit){
    event.preventDefault();
    const plate=cellPlateById(form.dataset.cellEdit);
    if(!plate) return;
    const keys=[...cellSelection(plate)];
    if(!keys.length) return;
    const data=Object.fromEntries(new FormData(form));
    try{applyCellFields(plate,keys,data);}catch(error){form.querySelector('[data-cell-error]').textContent=error.message;return;}
    cellSelected.delete(plate.id);saveCellPlate();renderView();notice('Cell Plate updated.');return;
  }
  const card=form.closest('.map');
  if(!card) return;
  event.preventDefault();
  const map=mapById(card.dataset.map), keys=selected.get(map.id);
  if(!keys?.size) return;
  if(!form.hasAttribute('data-stain')) return;
  const data=new FormData(form);
  if(!updateStaining(map,{sample:data.get('sample').trim(),features:data.get('features').trim(),antibodies:rowsFromForm(form)})){
    notice('Enter at least one value to apply to the selected wells.');return;
  }
  save();replaceCard(card,map);notice('Saved '+keys.size+' position'+(keys.size===1?'.':'s.'));
});
function beginTaskEdit(editor){
  editor.dataset.previous=editor.value;
  editor.previousElementSibling.hidden=true;
  editor.hidden=false;
  editor.focus();
}
function finishTaskEdit(editor,returnFocus=false){
  if(editor.hidden) return;
  const title=editor.previousElementSibling;
  title.querySelector('.task-name').textContent=editor.value||'Add task';
  editor.hidden=true;
  title.hidden=false;
  if(returnFocus) title.focus();
}
view.addEventListener('focusout',event=>{
  const editor=event.target;
  if(editor.matches('.manual-task .task-text')) finishTaskEdit(editor);
});
view.addEventListener('keydown',event=>{
  const editor=event.target;
  if(event.isComposing||!editor.matches('.manual-task .task-text')) return;
  if(event.key!=='Enter'&&event.key!=='Escape') return;
  event.preventDefault();
  if(event.key==='Escape'&&editor.value!==editor.dataset.previous){
    editor.value=editor.dataset.previous;
    editor.dispatchEvent(new Event('input',{bubbles:true}));
  }
  finishTaskEdit(editor,true);
});
function focusBinding(binding){
  if(!binding) return;
  const editor=[...view.querySelectorAll('[data-bind]')].find(element=>element.dataset.bind===binding);
  if(editor?.matches('.manual-task .task-text')) beginTaskEdit(editor);
  else editor?.focus();
}
view.addEventListener('click',async event=>{
  const well=event.target.closest('[data-well]');
  if(well){selectWell(event,well);return;}
  const button=event.target.closest('[data-action]');
  if(!button) return;
  const {action:what,id}=button.dataset, n=activeNote();
  const card=button.closest('.map[data-map]'), map=card?mapById(card.dataset.map):null;
  let focus;
  notice();
  switch(what){
    case 'cell-add':{
      if(!Object.hasOwn(cellPlateTypes,id)) return;
      const dish=id==='dish'?state.cellPlates.findLast(p=>p.type==='dish'):null;
      if(dish){dish.dishCount=Math.min(999,(dish.dishCount||1)+1);}else state.cellPlates.push({id:newId(),type:id,title:'',wells:{},...(id==='dish'?{dishCount:1}:{})});
      saveCellPlate();renderView();return;
    }
    case 'dish-add':{
      const plate=cellPlateById(id);if(!plate||plate.type!=='dish')return;
      plate.dishCount=Math.min(999,(plate.dishCount||1)+1);saveCellPlate();renderView();return;
    }
    case 'dish-delete-selected':{
      const plate=cellPlateById(id);if(!plate||plate.type!=='dish')return;
      const selectedKeys=cellSelection(plate);if(!selectedKeys.size){notice('Select a dish first.');return;}
      if(!await requestApproval('Delete selected dishes?','Delete'))return;
      const keep=cellCoords(plate).filter(k=>!selectedKeys.has(k)),wells={};
      keep.forEach((k,i)=>{if(plate.wells[k])wells['A'+(i+1)]=plate.wells[k];});
      if(!keep.length)state.cellPlates=state.cellPlates.filter(p=>p!==plate);
      else{plate.dishCount=keep.length;plate.wells=wells;}
      cellSelected.delete(id);saveCellPlate();renderView();return;
    }
    case 'cell-move-up':
    case 'cell-move-down':{
      if(!moveCellPlate(id,what==='cell-move-up'?-1:1)) return;
      saveCellPlate();renderView();
      const moved=[...view.querySelectorAll('[data-cell-plate]')].find(el=>el.dataset.cellPlate===id);
      const controls=moved?.querySelector('.cell-card-actions');
      controls?.scrollIntoView({block:'nearest',inline:'nearest'});
      const preferred=controls?.querySelector('[data-action="'+what+'"]:not(:disabled)');
      (preferred||controls?.querySelector('.cell-move:not(:disabled)'))?.focus({preventScroll:true});
      return;
    }
    case 'cell-select':{
      const [plateId,key]=id.split('/'), plate=cellPlateById(plateId);
      if(!plate||!cellCoords(plate).includes(key)) return;
      const keys=cellSelection(plate);
      if(keys.has(key)) keys.delete(key);else keys.add(key);
      cellSelected.set(plateId,keys);refreshCellSelection(plate);return;
    }
    case 'cell-deselect':{
      const plate=cellPlateById(id);
      if(plate){cellSelected.delete(id);refreshCellSelection(plate);}
      return;
    }
    case 'cell-mark-used':
    case 'cell-mark-poor':
    case 'cell-mark-active':{
      const plate=cellPlateById(id),keys=plate?[...cellSelection(plate)]:[];
      if(!keys.length) return;
      markCellStatus(plate,keys,what==='cell-mark-used'?'used':what==='cell-mark-poor'?'poor':'');
      cellSelected.delete(id);saveCellPlate();renderView();return;
    }
    case 'cell-clear':{
      const plate=cellPlateById(id), keys=plate?[...cellSelection(plate)]:[];
      if(!keys.length||!await requestApproval('Clear the selected Cell Plate wells?','Clear')) return;
      if(cellPlateById(id)!==plate) return;
      for(const key of keys) delete plate.wells[key];
      cellSelected.delete(id);saveCellPlate();renderView();return;
    }
    case 'cell-remove':{
      const plate=cellPlateById(id);
      if(!plate||!await requestApproval('Delete this shared Cell Plate layout?','Delete')) return;
      if(cellPlateById(id)!==plate) return;
      state.cellPlates=state.cellPlates.filter(p=>p.id!==id);cellSelected.delete(id);saveCellPlate();renderView();return;
    }
    case 'clear-selection':
      selected.delete(id);anchors.delete(id);showSelection(card,map);return;
    case 'assign-qpcr':{
      const [kind,index]=id.split('/');
      const value=catalogNames(map,kind)[Number(index)];
      if(!value||!selected.get(map.id)?.size) return;
      updateQPCR(map,kind==='samples'?'sample':'target',value);
      save();
      const updated=replaceCard(card,map);
      [...updated.querySelectorAll('[data-action="assign-qpcr"]')].find(choice=>choice.dataset.id===id)?.focus({preventScroll:true});
      notice('Assigned '+value+'.');return;
    }
    case 'clear-qpcr':
      updateQPCR(map,id,'');save();replaceCard(card,map);return;
    case 'clear-stain':
      if(await requestApproval('Clear the selected staining assignments?','Clear')){
        for(const key of selected.get(id)||[]) delete map.wells[key];
        save();replaceCard(card,map);
      }
      return;
    case 'add-well-row':{
      const list=card.querySelector('.antibody-list');
      list.insertAdjacentHTML('beforeend',antibodyRows([{}]));list.lastElementChild.querySelector('input').focus();return;
    }
    case 'remove-well-row':{
      const row=button.closest('.ab-row'),list=row.parentElement;
      if(list.children.length===1) for(const field of row.querySelectorAll('input')) field.value='';
      else row.remove();
      return;
    }
    case 'copy-experiments':showCopyDialog('experiments');return;
    case 'add-batch':{
      const batch=batchFor();n.batches.push(batch);focus='batches/'+batch.id+'/name';break;
    }
    case 'complete-batch':{const b=editBatch(n,id);if(!b)return;b.checked=true;b.completedOn=n.date;break;}
    case 'reopen-batch':{const b=editBatch(n,id);if(!b)return;b.checked=false;b.completedOn='';break;}
    case 'remove-batch':{
      if(!await requestApproval('Remove this experiment from this date onward? Earlier notes are retained.','Delete')) return;
      if(activeNote()!==n)return;
      const b=editBatch(n,id);if(!b)return;b.deleted=true;break;
    }
    case 'edit-task':beginTaskEdit(button.nextElementSibling);return;
    case 'add-task':{
      const task={id:newId(),text:'',done:false};n.tasks.push(task);focus='tasks/'+task.id+'/text';break;
    }
    case 'remove-task':n.tasks=n.tasks.filter(task=>task.id!==id);break;
    case 'add-run':{
      const runId=createRun(n);
      save();renderView();
      const box=[...view.querySelectorAll('[data-qpcr-run]')].find(el=>el.dataset.qpcrRun===runId);
      box?.querySelector('[data-action="add-run-layout"]')?.focus();
      return;
    }
    case 'remove-run':{
      const run=Runs.groupRuns(n.maps,n.qpcrRuns).find(r=>r.id===id);
      if(!run)return;
      if(run.maps.some(mapHasData)&&!await requestApproval('Delete this run and all its layouts and assignments?','Delete'))return;
      if(activeNote()!==n)return;
      for(const member of run.maps){selected.delete(member.id);anchors.delete(member.id);}
      if(removeRun(n,id)){save();renderView();}
      return;
    }
    case 'add-run-layout':{
      const [group,type]=id.split('/');
      const layout=addRunLayout(n,type,group);
      if(!layout)return;
      focus='maps/'+layout.id+'/title';break;
    }
    case 'add-map':{
      const layout=mapFor(id);
      if(id==='qpcr'&&!n.maps.some(map=>map.type==='qpcr')){
        layout.sampleList=n.samples.map(item=>item.name).join(', ');
        layout.targetList=n.targets.map(item=>item.name).join(', ');
      }
      n.maps.push(layout);focus='maps/'+layout.id+'/title';break;
    }
    case 'remove-last-strip':{
      if(!map||!Runs.isStrip(map)||Runs.shape(map).rows<=1)return;
      const last=String.fromCharCode(65+Runs.shape(map).rows-1);
      const keys=coords(map).filter(k=>k.startsWith(last));
      if(keys.some(k=>Runs.assigned(map.wells[k]))&&!await requestApproval('Delete the last strip and its assignments?','Delete'))return;
      if(activeNote()!==n||mapById(id)!==map)return;
      keys.forEach(k=>delete map.wells[k]);map.stripCount=Runs.shape(map).rows-1;
      selected.delete(id);anchors.delete(id);break;
    }
    case 'remove-map':
      if(mapHasData(map)&&!await requestApproval('Delete this layout and its assignments?','Delete')) return;
      n.maps=n.maps.filter(layout=>layout.id!==id);selected.delete(id);anchors.delete(id);break;
    case 'add-photos':
      if(imagePending||clipboardReading) return;
      photoDate=n.date;
      $('photoPasteTarget').value='';
      $('photoHint').textContent='';
      $('photoDialog').showModal();
      $('photoPasteTarget').focus();return;
    case 'remove-photo':
      if(!await requestApproval('Remove this photo from the note?','Delete')) return;
      n.photos=n.photos.filter(photo=>photo.id!==id);break;
    case 'edit-document':
      editingDocument=!editingDocument;renderView();
      if(editingDocument) focusBinding('title');
      else view.querySelector('[data-action="edit-document"]')?.focus();
      return;
    case 'previous-page':updateDocumentPages(-1);return;
    case 'next-page':updateDocumentPages(1);return;
    case 'show-export':showExport();return;
    case 'backup':download('Research_Notebook_Backup_'+today+'.json',JSON.stringify(state,null,2),'application/json');return;
    default:return;
  }
  save();renderView();focusBinding(focus);
});
function readPhoto(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>{
      if(imageData(reader.result)) resolve({id:newId(),name:file.name||'',caption:'',data:reader.result});
      else reject(Error('Unsupported photo format.'));
    };
    reader.onerror=()=>reject(reader.error);
    reader.readAsDataURL(file);
  });
}
async function attachPhotos(files,date){
  const target=state.notes[date];
  if(!files.length||!target||imagePending||conflictDates.length) return false;
  imagePending=true;updateHistoryControls();notice('Adding photos…');
  try{
    const photos=await Promise.allSettled(files.map(readPhoto));
    const accepted=photos.filter(item=>item.status==='fulfilled').map(item=>item.value);
    // Do not write into a stale note if a sync operation replaced it.
    if(state.notes[date]!==target||conflictDates.length){
      notice('The note changed while adding photos. Please try again.');
      return false;
    }
    if(!accepted.length){notice('No supported image could be read.');return false;}
    target.photos.push(...accepted);
    save();
    if(activeNote()===target&&(tab==='overview'||tab==='document')) renderView();
    notice(accepted.length===files.length?accepted.length+' photo(s) added.':accepted.length+' added. '+(files.length-accepted.length)+' could not be read.');
    return true;
  }finally{
    imagePending=false;updateHistoryControls();
    if(manualSavePending) syncCycle();
  }
}
function pastedImages(data){
  if(!data) return [];
  const items=Array.from(data.items||[]).filter(item=>item.kind==='file'&&item.type.startsWith('image/')).map(item=>item.getAsFile()).filter(Boolean);
  return items.length?items:Array.from(data.files||[]).filter(file=>file.type.startsWith('image/'));
}
async function acceptDialogPhotos(files,date){
  if(!files.length||imagePending||!$('photoDialog').open) return;
  $('photoDialog').close();
  await attachPhotos(files,date);
}
$('photoChooseFiles').addEventListener('click',()=>{
  if(!imagePending&&!clipboardReading) $('photoFiles').click();
});
$('photoFiles').addEventListener('change',async event=>{
  const files=Array.from(event.target.files||[]),date=photoDate;
  event.target.value='';
  if(files.length) await acceptDialogPhotos(files,date);
});
$('photoDialog').addEventListener('paste',async event=>{
  event.preventDefault();
  if(imagePending||clipboardReading) return;
  const files=pastedImages(event.clipboardData);
  if(!files.length){$('photoHint').textContent='No image found. Copy an image, not its link, and paste again.';return;}
  await acceptDialogPhotos(files,photoDate);
});
$('photoPasteTarget').addEventListener('input',event=>{event.target.value='';});
$('photoPasteButton').addEventListener('click',async ()=>{
  if(imagePending||clipboardReading) return;
  const dialog=$('photoDialog'), date=photoDate, hint=$('photoHint');
  if(!navigator.clipboard?.read){
    hint.textContent='Paste into the box below using Ctrl or Command + V, or touch and hold and choose Paste.';
    $('photoPasteTarget').focus();return;
  }
  clipboardReading=true;$('photoPasteButton').disabled=true;$('photoChooseFiles').disabled=true;
  try{
    const files=[];
    for(const item of await navigator.clipboard.read()){
      const mime=item.types.find(type=>type.startsWith('image/'));
      if(mime) files.push(await item.getType(mime));
    }
    if(!dialog.open||date!==photoDate) return;
    if(!files.length){hint.textContent='No image found on the clipboard.';$('photoPasteTarget').focus();return;}
    await acceptDialogPhotos(files,date);
  }catch(error){
    if(dialog.open){hint.textContent='Clipboard access is unavailable. Paste into the box below instead.';$('photoPasteTarget').focus();}
  }finally{
    clipboardReading=false;$('photoPasteButton').disabled=false;$('photoChooseFiles').disabled=false;
  }
});
function download(name,content,type){
  const url=URL.createObjectURL(content instanceof Blob?content:new Blob([content],{type}));
  const link=document.createElement('a');
  link.href=url;link.download=name;document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function exportableDates(){
  return Object.keys(state.notes).filter(date=>archiveDateValid(date)&&noteHasContent(state.notes[date])).sort();
}
function showExport(){
  const dates=exportableDates(), current=dates.includes(state.active)?state.active:dates.at(-1);
  if(!dates.length){notice('Add a note before exporting.');return;}
  $('exportDates').innerHTML=dates.map(date=>'<label class="choice"><input type="checkbox" name="exportDate" value="'+date+'"'+(date===current?' checked':'')+'>'+date+' · '+esc(state.notes[date].title||'Untitled note')+'</label>').join('');
  $('exportFrom').value=current;$('exportTo').value=current;
  $('exportForm').elements.mode.value='dates';
  changeExportMode();$('exportDialog').showModal();
}
function changeExportMode(){
  const range=$('exportForm').elements.mode.value==='range';
  $('exportRange').hidden=!range;$('exportDates').hidden=range;$('exportHint').textContent='';
}
$('exportForm').addEventListener('change',event=>{
  if(event.target.name==='mode') changeExportMode();
});
function selectExportDates(dates,mode,from,to,chosen){
  if(mode==='range'){
    if(!dateValid(from)||!dateValid(to)||from>to) throw Error('Choose a valid start and end date.');
    return dates.filter(date=>date>=from&&date<=to);
  }
  return dates.filter(date=>chosen.includes(date));
}
const PDF_PAPER={width:595.28,height:841.89,margin:34,scale:2.5};
function pdfLines(context,value,width){
  const lines=[];
  for(const paragraph of String(value??'').split(/\r?\n/)){
    let line='';
    for(const word of paragraph.match(/\S+\s*|\s+/g)||[]){
      if(line&&context.measureText((line+word).trimEnd()).width>width){lines.push(line.trimEnd());line='';}
      if(context.measureText(word.trimEnd()).width<=width){line+=word;continue;}
      for(const char of word){
        if(line&&context.measureText(line+char).width>width){lines.push(line.trimEnd());line='';}
        line+=char;
      }
    }
    lines.push(line.trimEnd());
  }
  return lines;
}
function pdfPhoto(photo){
  return new Promise(resolve=>{
    const image=new Image();
    image.onload=()=>resolve(image);
    image.onerror=()=>resolve(null);
    image.src=photo.data;
  });
}
async function drawNotebookSheets(notes){
  const {width,height,margin,scale}=PDF_PAPER;
  const canvas=document.createElement('canvas');
  canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
  const context=canvas.getContext('2d',{alpha:false});
  if(!context) throw Error('This browser cannot create PDF pages.');
  context.scale(scale,scale);
  const columns=width-2*margin, limit=height-margin;
  const pages=[];
  let x,y;
  const font=(size,bold=false)=>{context.font=(bold?'bold ':'')+size+'px "Notebook Sans","Noto Sans KR","Noto Sans CJK KR","Apple SD Gothic Neo",sans-serif';};
  function fresh(){
    x=margin;y=margin;
    context.fillStyle='#ffffff';context.fillRect(0,0,width,height);
    context.textBaseline='top';
  }
  function finish(){
    const data=canvas.toDataURL('image/jpeg',0.91);
    if(!data.startsWith('data:image/jpeg;base64,')) throw Error('PDF page encoding failed.');
    const bytes=Uint8Array.from(atob(data.slice(data.indexOf(',')+1)),character=>character.charCodeAt(0));
    pages.push(bytes);
  }
  function fit(blockHeight){
    if(y+blockHeight<=limit||y===margin) return;
    finish();fresh();
  }
  function text(value,size=9,bold=false,spacing=4){
    size*=10/9;
    font(size,bold);
    const step=size*1.52;
    for(const line of pdfLines(context,value,columns)){
      fit(step);
      context.fillStyle='#202020';
      context.fillText(line,x,y);
      y+=step;
    }
    y+=spacing;
  }
  function field(label,value,size){
    if(String(value??'').trim()) text(label+'  '+value,size);
  }
  function heading(value){
    fit(32); y+=7;text(value,9,true,6);
  }
  function drawPlate(map,index,runColors,targetColors){
    const keys=coords(map),strip=Runs.isStrip(map),{columns:wellColumns}=shape(map),rows=Runs.visibleRows(map);
    const colors=new Map([...new Set(keys.map(k=>map.wells[k]?.sample).filter(Boolean))].map(name=>[name,runColors.get(name)]));
    const plateWidth=Math.min(columns,299),axis=10,cell=(plateWidth-axis)/wellColumns;
    const wellWidth=cell-1, wellHeight=16.5, rowHeight=wellHeight+1;
    fit(Math.min(rowHeight*rows.length+29,limit-margin));
    text(map.title||(strip?'8-well Strips':'Plate '+(index+1)),8,true,3);
    const anchor=x, header=y;
    font(5.5);context.fillStyle='#202020';
    for(let col=0;col<wellColumns;col++) context.fillText(String(col+1),anchor+axis+col*cell+2,header);
    y+=10;
    for(const {row,keys:rowKeys} of rows){
      fit(rowHeight);font(5.5);context.fillStyle='#202020';
      context.fillText(String.fromCharCode(65+row),anchor,y+2);
      for(let col=0;col<wellColumns;col++){
        const left=anchor+axis+col*cell,well=map.wells[rowKeys[col]];
        if(strip&&!Runs.assigned(well))continue;
        const {sample,target}=well||{};
        context.fillStyle=colors.get(sample)||'#f5f5f5';
        context.fillRect(left,y,wellWidth,wellHeight);
        if(target){
          const max=6;
          font(max);
          const size=fitTargetSize(wellWidth-3,max,context.measureText(target).width);
          font(size);context.fillStyle=targetColors.get(String(target).trim())?.light||'#202020';
          const textWidth=context.measureText(target).width;
          context.fillText(target,left+(wellWidth-textWidth)/2,y+(wellHeight-size)/2);
        }
      }
      y+=rowHeight;
    }
    y+=3;
    for(const [sample,color] of colors){
      font(6);
      const lines=pdfLines(context,sample,plateWidth-13);
      for(const [index,line] of lines.entries()){
        fit(8);
        if(!index){context.fillStyle=color;context.fillRect(x,y+1,6,5);}
        context.fillStyle='#202020';context.fillText(line,x+9,y);
        y+=8;
      }
    }
    y+=3;
  }
  for(const note of notes){
    fresh();
    text(note.date,8);
    text(note.title||'Research Note',16,true,6);
    field('Objective',note.objective,12);
    const experiments=experimentsFor(note).filter(batchHasContent);
    if(experiments.length){
      heading('Ongoing Experiments');
      for(const batch of experiments){
        fit(20);text((batch.name||'Experiment')+(batchStatus(batch)?' · Completed':''),8,true);
        field('Batch Start Date',dateValid(batch.start)?batch.start+' · '+dayValue(batch.start,note.date):batch.start,7.5);
        field('Samples',batch.samples,7.5);
        field('Conditions',batch.conditions,7.5);
        field('Progress',batch.history,7.5);
        field('Protocol / Reagent Lot / File',batch.protocol,7.5);
      }
    }
    const runs=Runs.groupRuns(note.maps,note.qpcrRuns);
    if(runs.some(run=>run.maps.some(mapHasData))){
      const targetColors=Runs.targetColors(note.maps);
      heading('qRT-PCR Plates');runs.forEach((run,i)=>{
        if(!run.maps.some(mapHasData))return;
        text('Run '+(i+1),8,true,3);const colors=runSampleColors(run.maps);
        run.maps.forEach((m,j)=>{if(mapHasData(m))drawPlate(m,j,colors,targetColors);});
      });
    }
    if(note.results||note.photos.length){
      heading('Results & Interpretation');
      if(note.results) text(note.results);
      const photoGap=8, photoWidth=(columns-2*photoGap)/3;
      const captionSize=8*10/9, captionStep=captionSize*1.52, rowGap=7;
      for(const row of photoRows(note.photos)){
        const items=await Promise.all(row.map(async photo=>{
          const image=await pdfPhoto(photo);
          const caption=image?photo.caption:(photo.caption?photo.caption+' (image unavailable)':'Image unavailable');
          font(captionSize);
          const lines=caption?pdfLines(context,caption,photoWidth):[];
          const ratio=image?Math.min(photoWidth/image.naturalWidth,(230*72/25.4)/image.naturalHeight):0;
          return {image,width:image?image.naturalWidth*ratio:0,height:image?image.naturalHeight*ratio:0,lines};
        }));
        const rowHeight=Math.max(...items.map(item=>item.height+(item.lines.length?3+item.lines.length*captionStep:0)))+rowGap;
        // Keep normal photo rows together; unusually long captions continue onto another page.
        fit(Math.min(rowHeight,limit-margin));
        const top=y;
        items.forEach((item,index)=>{
          const left=margin+index*(photoWidth+photoGap);
          if(item.image) context.drawImage(item.image,left,top,item.width,item.height);
          item.cursor=top+item.height+(item.lines.length?3:0);
        });
        while(true){
          let pending=false;
          font(captionSize);context.fillStyle='#202020';
          items.forEach((item,index)=>{
            const left=margin+index*(photoWidth+photoGap);
            while(item.lines.length&&item.cursor+captionStep<=limit){
              context.fillText(item.lines.shift(),left,item.cursor);
              item.cursor+=captionStep;
            }
            if(item.lines.length) pending=true;
          });
          if(!pending){y=Math.max(...items.map(item=>item.cursor))+rowGap;break;}
          finish();fresh();items.forEach(item=>{item.cursor=margin;});
        }
      }
    }
    if(note.discussion.trim()){heading('Discussion');text(note.discussion);}
    if(note.future.trim()){heading('Future Plan');text(note.future);}
    finish();
  }
  return {pages,pixelWidth:canvas.width,pixelHeight:canvas.height};
}
function buildNotebookPDF({pages,pixelWidth,pixelHeight}){
  const {width,height}=PDF_PAPER;
  const encoder=new TextEncoder(), parts=[], offsets=[0];
  let length=0;
  function append(value){
    const bytes=typeof value==='string'?encoder.encode(value):value;
    parts.push(bytes);length+=bytes.byteLength;
  }
  function object(number,content){
    offsets[number]=length;append(number+' 0 obj\n');
    for(const part of content) append(part);
    append('\nendobj\n');
  }
  append('%PDF-1.4\n');
  object(1,['<< /Type /Catalog /Pages 2 0 R >>']);
  object(2,['<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,index)=>(3+3*index)+' 0 R').join(' ')+'] >>']);
  for(const [index,image] of pages.entries()){
    const page=3+3*index, imageRef=page+1, contents=page+2;
    object(page,['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+width+' '+height+'] /Resources << /XObject << /Image '+imageRef+' 0 R >> >> /Contents '+contents+' 0 R >>']);
    object(imageRef,['<< /Type /XObject /Subtype /Image /Width '+pixelWidth+' /Height '+pixelHeight+
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+image.byteLength+' >>\nstream\n',image,'\nendstream']);
    const paint='q\n'+width+' 0 0 '+height+' 0 0 cm\n/Image Do\nQ\n';
    object(contents,['<< /Length '+paint.length+' >>\nstream\n'+paint+'endstream']);
  }
  const start=length;
  append('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  for(const offset of offsets.slice(1)) append(String(offset).padStart(10,'0')+' 00000 n \n');
  append('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
  return new Blob(parts,{type:'application/pdf'});
}
$('exportForm').addEventListener('submit',async event=>{
  event.preventDefault();
  const button=$('exportPDF');
  if(button.disabled) return;
  const data=new FormData(event.target);
  let dates;
  try{dates=selectExportDates(exportableDates(),data.get('mode'),$('exportFrom').value,$('exportTo').value,data.getAll('exportDate'));}
  catch(error){$('exportHint').textContent=error.message;return;}
  if(!dates.length){$('exportHint').textContent='Select at least one date with a note.';return;}
  button.disabled=true;
  $('exportHint').textContent='Preparing PDF…';
  try{
    if(document.fonts){
      await Promise.allSettled([document.fonts.load('400 14px "Notebook Sans"','연구 qPCR α'),document.fonts.load('700 14px "Notebook Sans"','연구 qPCR α')]);
      await document.fonts.ready;
    }
    const notes=dates.map(date=>state.notes[date]);
    const file=buildNotebookPDF(await drawNotebookSheets(notes));
    const name='Research_Notes_'+dates[0]+(dates.length>1?'_to_'+dates.at(-1):'')+'.pdf';
    download(name,file,'application/pdf');
    $('exportDialog').close();
    notice('PDF ready: '+name);
  }catch(error){$('exportHint').textContent='PDF export failed: '+error.message;}
  finally{button.disabled=false;}
});
function preparePrint(){
  $('printRoot').innerHTML=(printSelection||[state.active]).filter(date=>state.notes[date]).map(date=>documentMarkup(state.notes[date])).join('');
}
window.addEventListener('beforeprint',()=>{if(!printSelection) preparePrint();});
window.addEventListener('afterprint',()=>{printSelection=null;});
initialize();
