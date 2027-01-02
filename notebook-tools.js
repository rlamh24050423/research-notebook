(function(){
  'use strict';
  const host=document.getElementById('toolView');
  const tools={merger:{url:'./qpcr-merger.html?v=20270103-2',title:'qPCR Raw Data Merger',width:1450},analysis:{url:'./qpcr-analysis.html?v=20270103-2',title:'qRT-PCR Analysis',width:1400}};
  const frames=new Map(),contexts=new Map(),pending=new Map();
  let active=null,context=null,contextDate='';
  const token=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
  function send(entry){
    if(!entry?.frame.contentWindow)return;
    entry.frame.contentWindow.postMessage({type:'rn-tool-context',theme:document.documentElement.dataset.theme==='dark'?'dark':'light',context:entry.key==='analysis'?context:null,embedded:true},'*');
  }
  function fit(){
    const e=frames.get(active);if(!e||host.hidden||!host.clientWidth)return;
    const w=e.wrap.clientWidth;if(!w)return;
    const scale=Math.min(1,w/tools[active].width);
    const physicalHeight=Math.max(380,Math.min(1000,window.innerHeight-155-e.header.offsetHeight-13));
    e.wrap.style.height=physicalHeight+'px';
    e.frame.style.width=tools[active].width+'px';
    e.frame.style.height=(physicalHeight/scale)+'px';
    e.frame.style.transform='scale('+scale+')';
    e.frame.style.left=Math.max(0,(w-tools[active].width*scale)/2)+'px';
  }
  function create(key){
    const def=tools[key],shell=document.createElement('div'),header=document.createElement('section'),heading=document.createElement('div'),title=document.createElement('h2'),actions=document.createElement('div'),undo=document.createElement('button'),redo=document.createElement('button'),wrap=document.createElement('div'),frame=document.createElement('iframe');
    shell.className='stack rn-tool-shell';shell.hidden=true;
    header.className='section rn-tool-heading';heading.className='section-head';title.textContent=def.title;actions.className='actions';
    undo.type=redo.type='button';undo.textContent='Undo';redo.textContent='Redo';undo.title='Ctrl or Command + Z';redo.title='Ctrl or Command + Y';undo.disabled=redo.disabled=true;
    actions.append(undo,redo);heading.append(title,actions);header.append(heading);shell.append(header,wrap);
    wrap.className='rn-tool-frame';
    const history=command=>frame.contentWindow?.postMessage({type:'rn-tool-history-command',command},'*');
    undo.addEventListener('click',()=>history('undo'));redo.addEventListener('click',()=>history('redo'));
    header.addEventListener('keydown',event=>{
      if(!(event.ctrlKey||event.metaKey)||event.altKey)return;
      const key=event.key.toLowerCase();if(key!=='z'&&key!=='y')return;
      event.preventDefault();event.stopPropagation();
      const doRedo=key==='y'||event.shiftKey;
      if(!(doRedo?redo:undo).disabled)history(doRedo?'redo':'undo');
    });
    frame.title=def.title;frame.setAttribute('sandbox','allow-scripts allow-downloads allow-modals');
    frame.setAttribute('allow','clipboard-write');frame.referrerPolicy='no-referrer';
    const entry={key,shell,header,wrap,frame,undo,redo};frames.set(key,entry);
    frame.addEventListener('load',()=>send(entry));
    frame.src=def.url;wrap.append(frame);host.append(shell);
    return entry;
  }
  function tryPending(){
    for(const [key,item] of pending){
      if(api.onGraphs?.(item.date,item.batch,item.graphs))pending.delete(key);
    }
  }
  let retryTimer;
  function schedulePending(){
    clearTimeout(retryTimer);
    if(!pending.size)return;
    retryTimer=setTimeout(()=>{tryPending();schedulePending()},1800);
  }
  const api=window.RNTools={
    isTool:key=>Object.hasOwn(tools,key),
    show(key,date){
      if(!api.isTool(key))return;
      const e=frames.get(key)||create(key);active=key;
      if(key==='analysis'&&contextDate!==date){
        context=token();contextDate=date;contexts.set(context,date);
      }
      for(const entry of frames.values())entry.shell.hidden=entry!==e;
      host.hidden=false;fit();send(e);tryPending();
    },
    hide(){host.hidden=true;active=null},
    reset(){clearTimeout(retryTimer);pending.clear();contexts.clear();frames.clear();host.replaceChildren();host.hidden=true;active=null;context=null;contextDate=''},
    onGraphs:null
  };
  window.addEventListener('resize',fit);
  if(window.ResizeObserver)new ResizeObserver(fit).observe(host);
  new MutationObserver(()=>frames.forEach(send)).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  window.addEventListener('message',event=>{
    const entry=[...frames.values()].find(e=>e.frame.contentWindow===event.source);
    if(!entry||event.origin!=='null'||!event.data||typeof event.data!=='object')return;
    const d=event.data;
    if(d.type==='rn-tool-ready'){send(entry);return}
    if(d.type==='rn-tool-history-state'){if(typeof d.undo==='boolean'&&typeof d.redo==='boolean'){entry.undo.disabled=!d.undo;entry.redo.disabled=!d.redo;}return}
    if(entry.key!=='analysis'||d.type!=='rn-analysis-graphs'||!contexts.has(d.context)||typeof d.batch!=='string'||d.batch.length>160||!Array.isArray(d.graphs)||d.graphs.length>100)return;
    const seen=new Set();let length=0;
    const graphs=d.graphs.filter(g=>{
      if(!g||typeof g.key!=='string'||g.key.length>800||seen.has(g.key)||typeof g.caption!=='string'||g.caption.length>600||typeof g.data!=='string'||g.data.length>2000000||!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(g.data))return false;
      seen.add(g.key);length+=g.data.length;return true;
    });
    if(graphs.length!==d.graphs.length||!graphs.length||length>16000000)return;
    const date=contexts.get(d.context),key=date+'|'+d.batch;
    pending.set(key,{date,batch:d.batch,graphs});tryPending();schedulePending();
  });
})();
