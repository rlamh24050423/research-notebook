// OneDrive app-folder storage. Never send bearer tokens to preauthenticated URLs.
(function(root){
'use strict';
const GRAPH='https://graph.microsoft.com/v1.0', LIMIT=100*1024*1024, KEEP=5, CLEANUP_LIMIT=20;
const RE=/^rn-(?:v2-)?rev-(\d{12})\.json$/;
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function validState(s){return object(s)&&s.version===2&&typeof s.active==='string'&&object(s.notes)&&Array.isArray(s.deletedDates);}
function error(message,code){return Object.assign(new Error(message),{code});}
function secureUrl(value,graph=false){
  let u;try{u=new URL(value);}catch{throw error('Invalid Microsoft URL.');}
  if(u.protocol!=='https:'||u.username||u.password||u.port) throw error('Invalid Microsoft URL.');
  if(graph?u.origin!=='https://graph.microsoft.com'||!u.pathname.startsWith('/v1.0/'):
    !['1drv.com','onedrive.com','onedrive.live.com','storage.live.com','sharepoint.com','microsoft.com','microsoftpersonalcontent.com'].some(d=>u.hostname===d||u.hostname.endsWith('.'+d)))
    throw error('Unexpected Microsoft storage URL.');
  return u.href;
}
class GraphStore {
  constructor(token,fetcher=globalThis.fetch.bind(globalThis)){this.token=token;this.fetch=fetcher;this.rootId=null;this.lastSeen=0;this.lastId=null;this.lastTag=null;}
  async graph(path,options={}){
    const url=secureUrl(path.startsWith('https:')?path:GRAPH+path,true);
    const res=await this.fetch(url,{...options,cache:'no-store',redirect:'error',headers:{Authorization:'Bearer '+await this.token(),...options.headers}});
    if(!res.ok)throw error('OneDrive request failed ('+res.status+').',res.status);
    return res.status===204?null:res.json();
  }
  async folder(){
    if(!this.rootId){
      const item=await this.graph('/me/drive/special/approot?$select=id,folder');
      if(!item?.id||!item.folder)throw error('OneDrive app folder unavailable.');
      this.rootId=item.id;
    }
    return encodeURIComponent(this.rootId);
  }
  // qPCR exports live inside the already-authorized OneDrive app folder.
  async exportChildren(parent){
    let next='/me/drive/items/'+parent+'/children?$select=id,name,folder,file,size&$top=200';
    const items=[],seen=new Set();
    while(next){
      if(seen.has(next))throw error('Repeated OneDrive page.');
      seen.add(next);
      const page=await this.graph(next);
      if(!Array.isArray(page?.value))throw error('Invalid OneDrive folder response.');
      items.push(...page.value);
      next=page['@odata.nextLink']||null;
    }
    return items;
  }
  async ensureExportFolder(parent,name){
    const find=async()=> (await this.exportChildren(parent)).find(item=>item.name?.toLowerCase()===name.toLowerCase());
    let item=await find();
    if(!item){
      try{
        item=await this.graph('/me/drive/items/'+parent+'/children',{
          method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({name,folder:{},'@microsoft.graph.conflictBehavior':'fail'})
        });
      }catch(e){
        if(e.code!==409&&e.code!==412)throw e;
        item=await find();
      }
    }
    if(!item?.id||!item.folder||item.name?.toLowerCase()!==name.toLowerCase())throw error('A valid '+name+' folder could not be opened. Check OneDrive for a file with that name.');
    return encodeURIComponent(item.id);
  }
  async saveQPCRExport(kind,filename,blob){
    if(!['Merged','Analysis'].includes(kind))throw error('Invalid qPCR export folder.');
    if(typeof filename!=='string'||!blob||!Number.isSafeInteger(blob.size)||blob.size<=0||blob.size>LIMIT)
      throw error('Invalid export or file exceeds 100 MB.');
    if(!/\.(xlsx|png)$/i.test(filename)||(kind==='Merged'&&!/\.xlsx$/i.test(filename)))throw error('Invalid qPCR export format.');
    // Do not let filenames escape the selected app folder.
    const dot=filename.lastIndexOf('.'),ext=filename.slice(dot).toLowerCase();
    let stem=filename.slice(0,dot).replace(/[<>:"/\\|?*#%\u0000-\u001f]/g,'_').trim().replace(/^[.]+|[. ]+$/g,'').slice(0,130)||'qPCR';
    if(/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(stem))stem='_'+stem;
    const qpcr=await this.ensureExportFolder(await this.folder(),'qPCR');
    const parent=await this.ensureExportFolder(qpcr,kind);
    const existing=new Set((await this.exportChildren(parent)).map(i=>i.name?.toLowerCase()));
    for(let i=1;i<=1000;i++){
      const name=stem+(i===1?'':' ('+i+')')+ext;
      if(existing.has(name.toLowerCase()))continue;
      try{
        const saved=await this.graph('/me/drive/items/'+parent+':/'+encodeURIComponent(name)+':/content?@microsoft.graph.conflictBehavior=fail',{
          method:'PUT',headers:{'Content-Type':'application/octet-stream'},body:blob
        });
        if(!saved?.id||saved.name!==name||saved.size!==blob.size)throw error('OneDrive did not confirm the complete export.');
        return {name:saved.name,path:'qPCR/'+kind+'/'+saved.name};
      }catch(e){
        if(e.code!==409&&e.code!==412)throw e;
      }
    }
    throw error('Too many files with the same name. Choose a different file name.');
  }
  async list(){
    const parent=await this.folder();
    let next='/me/drive/items/'+parent+'/children?$select=id,name,file,eTag,size&$top=200', result=[];
    const seen=new Set();
    while(next){
      if(seen.has(next))throw error('Repeated OneDrive page.');
      seen.add(next);
      const page=await this.graph(next);
      if(!Array.isArray(page?.value))throw error('Invalid OneDrive folder response.');
      for(const item of page.value){
        const match=RE.exec(item.name||'');
        if(match&&item.file&&item.id&&Number(match[1])>0){
          // Old resumable upload sessions can leave empty placeholder files.
          // They contain no notebook data. Do not delete or overwrite them.
          if(item.size===0 && item.name.startsWith('rn-rev-'))continue;
          if(item.size===0)throw error('An incomplete OneDrive save exists. Download a backup and check the app folder.');
          result.push({...item,revision:Number(match[1])});
        }
      }
      next=page['@odata.nextLink']||null;
    }
    result.sort((a,b)=>b.revision-a.revision);
    if(result[0]&&result[1]?.revision===result[0].revision)throw error('Duplicate cloud revisions.');
    return result;
  }
  async read(since=null){
    const items=await this.list(), latest=items[0], revision=latest?.revision||0;
    if(revision<this.lastSeen||since!==null&&revision<since)throw error('Cloud revision missing. Do not overwrite; check OneDrive.');
    if(latest&&revision===this.lastSeen&&this.lastId&&(latest.id!==this.lastId||this.lastTag&&latest.eTag&&latest.eTag!==this.lastTag))throw error('Cloud snapshot was replaced externally.');
    if(since!==null&&revision===since)return {status:204};
    if(!latest)return {status:200,revision:0,state:null};
    if(latest.size>LIMIT)throw error('Cloud snapshot exceeds the 100 MB size limit.');
    const meta=await this.graph('/me/drive/items/'+encodeURIComponent(latest.id)+'?$select=id,name,size,eTag,@microsoft.graph.downloadUrl');
    if(meta.name!==latest.name||meta.id!==latest.id||meta.size>LIMIT||latest.eTag&&meta.eTag!==latest.eTag)throw error('Cloud snapshot changed; retry.');
    let downloadUrl=meta['@microsoft.graph.downloadUrl'];
    if(!downloadUrl){
      const full=await this.graph('/me/drive/items/'+encodeURIComponent(latest.id));
      if(full.name!==latest.name||full.id!==latest.id||full.size!==latest.size||latest.eTag&&full.eTag!==latest.eTag)throw error('Cloud snapshot changed; retry.');
      downloadUrl=full['@microsoft.graph.downloadUrl'];
    }
    if(!downloadUrl)throw error('OneDrive did not provide a download URL for the saved file.');
    const url=secureUrl(downloadUrl);
    const res=await this.fetch(url,{cache:'no-store',credentials:'omit',redirect:'error'});
    if(!res.ok)throw error('OneDrive download failed ('+res.status+').',res.status);
    const bytes=await res.arrayBuffer();if(bytes.byteLength>LIMIT)throw error('Cloud snapshot too large.');
    let data;try{data=JSON.parse(new TextDecoder().decode(bytes));}catch{throw error('Cloud snapshot is not readable JSON.');}
    if(data.revision!==revision||!validState(data.state))throw error('Cloud snapshot format is invalid.');
    this.lastSeen=revision;this.lastId=latest.id;this.lastTag=latest.eTag;
    return {status:200,revision,state:data.state};
  }
  async pruneAfterSave(saved,revision){
    // Only prune after an acknowledged upload; never prune on reads or failed saves.
    // A fresh full list must contain the just-saved revision as its newest item.
    const items=await this.list();
    const newest=items[0];
    if(items.length<=KEEP||!newest||newest.revision!==revision||
      newest.id!==saved.id||newest.size!==saved.size||
      !saved.eTag||newest.eTag!==saved.eTag)return;
    if(new Set(items.map(x=>x.revision)).size!==items.length||
      new Set(items.map(x=>x.id)).size!==items.length)return;
    // Require five distinct, complete-looking retained snapshots.
    if(!items.slice(0,KEEP).every(x=>Number.isSafeInteger(x.size)&&x.size>0&&x.size<=LIMIT&&x.eTag))return;
    // The current revision plus four predecessors are never deletion targets.
    // Only recognized app-created snapshot names; zero-byte legacy placeholders
    // and unrelated files (including manually exported backups) are excluded.
    const older=items.slice(KEEP).reverse().slice(0,CLEANUP_LIMIT);
    for(const old of older){
      if(!RE.test(old.name)||!old.eTag||old.size<=0||old.revision>=items[KEEP-1].revision)continue;
      try{
        await this.graph('/me/drive/items/'+encodeURIComponent(old.id),{
          method:'DELETE',headers:{'If-Match':old.eTag}
        });
      }catch(e){
        if(e.code===404)continue; // Another updated device may have pruned it.
        // Conflicts, lack of permission or throttling must not invalidate a valid save.
        break;
      }
    }
  }
  async write(base,state){
    if(!Number.isSafeInteger(base)||base<0||base>=999999999999||!validState(state))throw error('Invalid save.');
    const current=await this.read(base);
    if(current.status!==204)return {...current,status:409};
    const revision=base+1,name='rn-v2-rev-'+String(revision).padStart(12,'0')+'.json';
    const bytes=new TextEncoder().encode(JSON.stringify({revision,state}));
    if(bytes.length>LIMIT)throw error('Notebook exceeds 100 MB. Download a backup and reduce photo sizes.');
    let item;
    try{
      // Single-request upload avoids the empty placeholders created by resumable sessions.
      // Explicit conflictBehavior=fail prevents replacement of another device's revision.
      item=await this.graph('/me/drive/items/'+await this.folder()+':/'+name+':/content?@microsoft.graph.conflictBehavior=fail',{
        method:'PUT',headers:{'Content-Type':'application/octet-stream'},body:bytes
      });
      if(!item?.id||item.name!==name||item.size!==bytes.length)throw error('OneDrive did not confirm the complete save.');
    }catch(e){
      // A concurrent client or interrupted successful upload may have committed this revision.
      if(e.code===409||e.code===412){
        const latest=await this.read(base);
        if(latest.status!==204)return {...latest,status:409};
      }
      throw e;
    }
    this.lastSeen=revision;this.lastId=item.id;this.lastTag=item.eTag;
    // Cleanup is best-effort; failure must not invalidate the acknowledged save.
    try{await this.pruneAfterSave(item,revision);}catch{}
    return {status:201,revision};
  }
  request(path,body){
    if(body!==undefined)return this.write(body.revision,body.state);
    const match=/\?since=(\d+)$/.exec(path);
    return this.read(match?Number(match[1]):null);
  }
}
root.GraphStore=GraphStore;
if(typeof module!=='undefined')module.exports={GraphStore};
})(globalThis);
