(function(){
  'use strict';
  const host=document.getElementById('toolView');
  const modules=window.RNToolModules;
  const entries=new Map(),contexts=new Map(),pending=new Map();
  let active=null,context=null,contextDate='',retryTimer;
  const token=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
  function theme(){return document.documentElement.dataset.theme==='dark'?'dark':'light';}
  function tryPending(){for(const [key,item] of pending)if(api.onGraphs?.(item.date,item.batch,item.graphs))pending.delete(key);}
  function schedulePending(){clearTimeout(retryTimer);if(pending.size)retryTimer=setTimeout(()=>{tryPending();schedulePending()},1800);}
  function acceptGraphs(entry,contextId,batch,graphs){
    if(entries.get('analysis')!==entry||!contexts.has(contextId)||typeof batch!=='string'||batch.length>160||!Array.isArray(graphs)||!graphs.length||graphs.length>100)return;
    const seen=new Set();let length=0;
    const valid=graphs.filter(g=>{
      if(!g||typeof g.key!=='string'||g.key.length>800||seen.has(g.key)||typeof g.caption!=='string'||g.caption.length>600||typeof g.data!=='string'||g.data.length>2000000||!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(g.data))return false;
      seen.add(g.key);length+=g.data.length;return true;
    });
    if(valid.length!==graphs.length||length>16000000)return;
    const date=contexts.get(contextId);pending.set(date+'|'+batch,{date,batch,graphs:valid});tryPending();schedulePending();
  }
  function create(key){
    const panel=document.createElement('div');
    panel.className='rn-native-tool';panel.dataset.rnNativeTool=key;panel.dataset.theme=theme();panel.hidden=true;
    const root=panel.attachShadow({mode:'open'}),entry={panel,root,key};
    entries.set(key,entry);host.append(panel);
    try{
      modules[key](root,{getContext:()=>entries.get(key)===entry?context:null,publishGraphs:(contextId,batch,graphs)=>acceptGraphs(entry,contextId,batch,graphs),
        saveExport:(filename,blob)=>{
          if(entries.get(key)!==entry||!api.onSaveExport)throw Error('Connect to OneDrive first.');
          return api.onSaveExport(key==='merger'?'Merged':'Analysis',filename,blob);
        }});
    }catch(error){
      entries.delete(key);panel.remove();throw error;
    }
    return entry;
  }
  const api=window.RNTools={
    isTool:key=>Object.hasOwn(modules,key),
    show(key,date){
      if(!api.isTool(key))return;
      active=key;
      if(key==='analysis'&&contextDate!==date){context=token();contextDate=date;contexts.set(context,date);}
      host.hidden=false;host.querySelector('.rn-tool-error')?.remove();
      let e;
      try{e=entries.get(key)||create(key);}
      catch(error){for(const entry of entries.values())entry.panel.hidden=true;const msg=document.createElement('p');msg.className='notice rn-tool-error';msg.textContent='Could not open '+key+': '+error.message;host.querySelector('.rn-tool-error')?.remove();host.append(msg);console.error(error);return;}
      for(const entry of entries.values())entry.panel.hidden=entry!==e;
      e.panel.dataset.theme=theme();tryPending();
    },
    hide(){host.hidden=true;active=null;},
    reset(){clearTimeout(retryTimer);pending.clear();contexts.clear();entries.clear();host.replaceChildren();host.hidden=true;active=null;context=null;contextDate='';},
    onGraphs:null,onSaveExport:null
  };
  new MutationObserver(()=>{for(const entry of entries.values())entry.panel.dataset.theme=theme();}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();
