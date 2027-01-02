'use strict';
(function(global){
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const colors=['#b23c34','#bd7614','#26774a','#1c609a','#713ca7','#a52a77','#535353'];
  const links=[['UCSC Genome Browser','https://genome.ucsc.edu/index.html'],['BLAST','https://blast.ncbi.nlm.nih.gov/Blast.cgi'],['NCBI Primer BLAST','https://www.ncbi.nlm.nih.gov/tools/primer-blast/'],['IDT OligoAnalyzer','https://www.idtdna.com/pages/tools/oligoanalyzer?returnurl=%2Fcalc%2Fanalyzer'],['BIONICS','https://www.bionicsro.co.kr/']];
  const valid=/^[ACGTURYSWKMBDHVN]+$/i;
  const clean=s=>String(s??'').replace(/\s+/g,'');
  const canonical=s=>clean(s).toUpperCase().replace(/U/g,'T');
  const complement=s=>[...s].map(c=>{const upper=c.toUpperCase(),base=({A:'T',T:'A',U:'A',G:'C',C:'G',R:'Y',Y:'R',S:'S',W:'W',K:'M',M:'K',B:'V',V:'B',D:'H',H:'D',N:'N'}[upper]||upper);return c===upper?base:base.toLowerCase();}).join('');
  const reverseComplement=s=>[...complement(s)].reverse().join('');
  // FASTA Sequence Joiner: original ordered FASTA record parsing and cumulative boundaries.
  function parseFasta(raw){
    const lines=String(raw).replace(/^\uFEFF/,'').split(/\r\n|\n|\r/),records=[];let current=null;
    for(let i=0;i<lines.length;i++){
      const line=lines[i].trim();if(!line||line.startsWith(';'))continue;
      if(line.startsWith('>')){current={header:line.slice(1).trim()||'Segment '+(records.length+1),chunks:[]};records.push(current);continue;}
      const seq=clean(line);if(!valid.test(seq))throw Error('Invalid nucleotide at line '+(i+1)+'.');
      if(!current){current={header:'Direct input',chunks:[]};records.push(current);}current.chunks.push(seq);
    }
    if(!records.length)throw Error('Paste a FASTA sequence first.');
    let total=0;const rows=records.map((r,i)=>{const sequence=r.chunks.join('');if(!sequence)throw Error('Empty FASTA segment '+(i+1)+': '+r.header);const start=total+1;total+=sequence.length;return {header:r.header,start,end:total,sequence};});
    return {sequence:rows.map(r=>r.sequence).join(''),junctions:rows.slice(0,-1).map(r=>r.end),segments:rows.map(({header,start,end})=>({header,start,end}))};
  }
  function hits(sequence,query){
    if(!query||!valid.test(query))return [];
    sequence=canonical(sequence);query=canonical(query);
    const found=[];for(let i=sequence.indexOf(query);i>=0;i=sequence.indexOf(query,i+1))found.push({start:i+1,end:i+query.length});
    return found;
  }
  function mapPrimer(sequence,set){
    const f=clean(set.forward),r=clean(set.reverse);
    return {forward:hits(sequence,f),reverse:hits(sequence,reverseComplement(r)),error:!f||!r?'Enter both primers':(!valid.test(f)||!valid.test(r))?'Invalid nucleotide':!hits(sequence,f).length||!hits(sequence,reverseComplement(r)).length?'Sequence mismatch':''};
  }
  function normalizeLibrary(raw){
    if(!Array.isArray(raw))return [];
    const out=new Map();
    for(const g of raw){
      if(!g||typeof g!=='object')continue;const name=String(g.name??'').trim(),sequence=clean(g.sequence);
      if(!name||!valid.test(sequence))continue;
      const junctions=[...new Set((Array.isArray(g.junctions)?g.junctions:[]).filter(n=>Number.isInteger(n)&&n>0&&n<sequence.length))].sort((a,b)=>a-b);
      const segments=(Array.isArray(g.segments)?g.segments:[]).filter(x=>x&&Number.isInteger(x.start)&&Number.isInteger(x.end)&&x.start>=1&&x.end>=x.start&&x.end<=sequence.length).map(x=>({header:String(x.header||''),start:x.start,end:x.end}));
      const primers=(Array.isArray(g.primers)?g.primers:[]).filter(p=>p&&typeof p==='object').map(p=>{const set={name:String(p.name||''),forward:clean(p.forward),reverse:clean(p.reverse)};return {...set,positions:mapPrimer(sequence,set)};});
      const highlights=(Array.isArray(g.highlights)?g.highlights:[]).filter(h=>h&&Number.isInteger(h.start)&&Number.isInteger(h.end)&&h.start>=1&&h.end>=h.start&&h.end<=sequence.length&&/^#[0-9a-f]{6}$/i.test(h.color)).map(h=>({start:h.start,end:h.end,color:h.color}));
      out.set(name.toLowerCase(),{name,sequence,junctions,segments,variants:String(g.variants??''),other:String(g.other??''),primers,highlights});
    }return [...out.values()];
  }
  function tracks(features){
    const rows=[];for(const f of [...features].sort((a,b)=>a.start-b.start||a.end-b.end)){
      let t=rows.findIndex(last=>last<f.start);if(t<0)t=rows.length;rows[t]=f.end;f.track=t;
    }return rows.length;
  }
  const blankSet=()=>({name:'',forward:'',reverse:'',selected:true});
  const newDraft=()=>({name:'',raw:'',sequence:'',junctions:[],segments:[],variants:'',other:'',primers:[blankSet()],highlights:[],query:'',match:0,rawOpen:true,libraryFind:'',loadedName:''});
  let d=newDraft(),root=null,api=null,mode='library';
  const $=id=>root.querySelector('#'+id);
  const textInput=(id,label,value,type='text')=>'<label class="field">'+label+'<input id="'+id+'" type="'+type+'" autocomplete="off" '+(type==='number'?'min="0" step="1" ':'')+'value="'+esc(value)+'"></label>';
  function setStatus(msg,error=false){const el=$('pd-status');if(el){el.textContent=msg;el.classList.toggle('pd-error',error);}}
  function allFind(){return hits(d.sequence,clean(d.query));}
  function activeMatch(){return allFind()[d.match]||null;}
  function features(){
    const forward=[],reverse=[];
    d.primers.forEach((p,i)=>{
      const m=mapPrimer(d.sequence,p),name=p.name.trim()||'Primer '+(i+1),color=colors[i%colors.length];
      m.forward.forEach(h=>forward.push({...h,label:name+' F',color,direction:'f'}));
      m.reverse.forEach(h=>reverse.push({...h,label:name+' R',color,direction:'r'}));
    });
    return {forward,reverse};
  }
  function sequenceMarkup(){
    if(!d.sequence)return '';
    const seq=d.sequence,bottom=complement(seq),junctions=new Set(d.junctions),match=activeMatch(),{forward,reverse}=features();
    const width=60,blocks=[];
    for(let off=0;off<seq.length;off+=width){
      const start=off+1,end=Math.min(off+width,seq.length),count=end-start+1;
      const arrows=items=>{
        const visible=items.filter(f=>f.start<=end&&f.end>=start).map(f=>{
          const a=Math.max(f.start,start),b=Math.min(f.end,end);
          // Reserve sufficient columns for short primer labels as well as the actual arrow.
          return {...f,a,b,continuation:f.direction==='f'?f.end>end:f.start<start,start:a,end:Math.min(end,Math.max(b,a+Math.ceil(f.label.length*0.7)))};
        });
        const n=tracks(visible);let str='';
        for(let tr=0;tr<n;tr++){
          str+='<div class="pd-track" style="--n:'+count+'">'+visible.filter(f=>f.track===tr).map(f=>{
            const a=f.a-start+1,b=f.b-start+2;
            return '<span class="pd-arrow '+f.direction+(f.continuation?' pd-continuation':'')+'" style="grid-column:'+a+'/'+b+';--primer-color:'+f.color+'" title="'+esc(f.label)+'"><span>'+esc(f.label)+'</span></span>';
          }).join('')+'</div>';
        }
        return str;
      };
      const baseCells=sequence=>Array.from({length:count},(_,i)=>{
        const pos=start+i,highlight=d.highlights.findLast(h=>h.start<=pos&&h.end>=pos);
        return '<span class="pd-base'+(junctions.has(pos)?' junction':'')+(match&&pos>=match.start&&pos<=match.end?' found':'')+'" data-pos="'+pos+'"'+(highlight?' style="color:'+highlight.color+'"':'')+'>'+sequence[pos-1]+'</span>';
      }).join('');
      const tick=Array.from({length:count},(_,i)=>'<span>'+(i===0||((start+i)%10===0)?start+i:'')+'</span>').join('');
      blocks.push('<div class="pd-seq-block"><div class="pd-seq-core"><div class="pd-ticks" style="--n:'+count+'">'+tick+'</div>'+arrows(forward)+'<div class="pd-strand"><span class="pd-end">5′</span><div class="pd-bases" style="--n:'+count+'">'+baseCells(seq)+'</div><span class="pd-end">3′</span></div><div class="pd-strand"><span class="pd-end">3′</span><div class="pd-bases" style="--n:'+count+'">'+baseCells(bottom)+'</div><span class="pd-end">5′</span></div>'+arrows(reverse)+'</div></div>');
    }
    return blocks.join('');
  }
  function renderMap(){
    const map=$('pd-sequence');if(!map)return;map.innerHTML=sequenceMarkup();
    const matches=allFind();$('pd-find-count').textContent=d.query.trim()?(matches.length?(d.match+1)+' / '+matches.length:'No match'):'';
    $('pd-length').textContent=d.sequence?d.sequence.length+' bp'+(d.junctions.length?' · '+d.junctions.length+' junction(s)':''):'';
    $('pd-junctions').textContent=d.junctions.length?'Junctions after base: '+d.junctions.join(', '):'';
    $('pd-result').hidden=!d.sequence;
    if($('pd-save'))$('pd-save').disabled=!d.sequence;
    renderErrors();
  }
  function renderErrors(){
    root.querySelectorAll('[data-primer-error]').forEach(e=>{const p=d.primers[Number(e.dataset.primerError)],m=mapPrimer(d.sequence,p);e.textContent=(p.forward||p.reverse)?m.error:'';});
    root.querySelectorAll('[data-primer-pos]').forEach(e=>{const p=d.primers[Number(e.dataset.primerPos)],m=mapPrimer(d.sequence,p);e.textContent=d.sequence&&(!m.error)?'F: '+m.forward.map(h=>h.start+'–'+h.end).join(', ')+'  ·  R: '+m.reverse.map(h=>h.start+'–'+h.end).join(', '):'';});
  }
  function renderPrimers(){
    $('pd-primers').innerHTML=d.primers.map((p,i)=>'<article class="pd-primer"><div class="section-head"><label class="field pd-name">Primer Set Name<input autocomplete="off" data-primer="'+i+'" data-prop="name" value="'+esc(p.name)+'"></label><span class="pd-error" data-primer-error="'+i+'"></span><button type="button" class="icon" data-pd="remove-primer" data-i="'+i+'" title="Remove primer set">×</button></div><div class="fields">'+['forward','reverse'].map(k=>'<label class="field">'+(k==='forward'?'Forward':'Reverse')+' Primer (5′ → 3′)<div class="pd-input-copy"><input autocomplete="off" spellcheck="false" data-primer="'+i+'" data-prop="'+k+'" value="'+esc(p[k])+'"><button type="button" data-pd="copy-primer" data-i="'+i+'" data-strand="'+k+'">Copy</button></div></label>').join('')+'</div><div class="pd-primer-foot"><label class="choice"><input type="checkbox" data-primer="'+i+'" data-prop="selected" '+(p.selected?'checked':'')+'> Save this set</label><span class="muted" data-primer-pos="'+i+'"></span></div></article>').join('');
    renderErrors();
  }
  function renderLibrary(){
    const q=d.libraryFind.trim().toLowerCase();
    const genes=api.get().filter(g=>g.name.toLowerCase().includes(q)).sort((a,b)=>a.name.localeCompare(b.name));
    $('pd-library').innerHTML=genes.map(g=>'<button type="button" class="pd-gene-link" '+(d.loadedName===g.name?'aria-current="true"':'')+' data-pd="load-gene" data-name="'+esc(g.name)+'">'+esc(g.name)+'</button>').join('')||'<p class="muted">No genes found.</p>';
  }
  function render(){
    if(mode==='library'){
      root.innerHTML='<div class="stack primer-designer"><section class="section"><div class="section-head"><h2>Primer Designer</h2><button type="button" class="primary" data-pd="new-gene">+ New Gene</button></div><div class="actions pd-external">'+links.map(([label,url])=>'<a class="share-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>').join('')+'</div></section><section class="section"><div class="section-head"><h3>Gene Library</h3></div><input id="pd-library-find" autocomplete="off" placeholder="Find Gene Name" value="'+esc(d.libraryFind)+'"><div id="pd-library"></div><p id="pd-status" class="notice" role="status"></p></section></div>';
      renderLibrary();return;
    }
    if(mode==='view'){
      root.innerHTML='<div class="stack primer-designer"><section class="section"><div class="section-head"><h2>Gene Library</h2><div class="actions"><button type="button" data-pd="back-library">All Genes</button><button type="button" class="primary" data-pd="new-gene">+ New Gene</button></div></div><div class="actions pd-external">'+links.map(([label,url])=>'<a class="share-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>').join('')+'</div></section><div class="pd-workspace"><section class="section pd-library-panel"><input id="pd-library-find" autocomplete="off" placeholder="Find Gene Name" value="'+esc(d.libraryFind)+'"><div id="pd-library"></div></section><div class="stack pd-main"><section class="section"><div class="section-head"><h3>'+esc(d.name)+'</h3><div class="actions"><button type="button" data-pd="edit-gene">Edit Gene</button><button type="button" data-pd="delete-gene">Delete</button></div></div><div class="pd-gene-meta">'+(d.variants!==''?'<span><strong>Transcription Variants:</strong> '+esc(d.variants)+'</span>':'')+(d.other?'<span><strong>Other:</strong> '+esc(d.other)+'</span>':'')+'</div><div id="pd-result"><div class="section-head pd-result-head"><span id="pd-length" class="muted"></span><div class="actions"><button type="button" data-pd="copy-top">Copy Top</button><button type="button" data-pd="copy-bottom">Copy Bottom</button></div></div><div class="pd-find"><input id="pd-find" autocomplete="off" spellcheck="false" placeholder="Find sequence" value="'+esc(d.query)+'"><button type="button" data-pd="prev-match" aria-label="Previous match">‹</button><button type="button" data-pd="next-match" aria-label="Next match">›</button><span id="pd-find-count" class="muted"></span></div><div id="pd-sequence" tabindex="0" aria-label="DNA sequence: Ctrl+C top, Ctrl+Shift+C bottom"></div><p id="pd-junctions" class="muted"></p></div></section><section class="section"><h3>Saved Primer Sets</h3><div class="stack pd-saved-sets">'+d.primers.filter(p=>p.name||p.forward||p.reverse).map((p,i)=>'<article class="pd-primer"><div class="section-head"><strong>'+esc(p.name)+'</strong><span class="pd-error" data-primer-error="'+i+'"></span></div>'+['forward','reverse'].map(k=>'<div class="pd-saved-primer"><span>'+ (k==='forward'?'Forward':'Reverse')+' (5′ → 3′)</span><code>'+esc(p[k])+'</code><button type="button" data-pd="copy-primer" data-i="'+i+'" data-strand="'+k+'">Copy</button></div>').join('')+'<span class="muted" data-primer-pos="'+i+'"></span></article>').join('')+'</div><p id="pd-status" class="notice" role="status"></p></section></div></div></div>';
      renderLibrary();renderMap();return;
    }
    root.innerHTML='<div class="stack primer-designer"><section class="section"><div class="section-head"><h2>Primer Designer</h2><button type="button" data-pd="new-gene">+ New Gene</button></div><div class="actions pd-external">'+links.map(([label,url])=>'<a class="share-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>').join('')+'</div></section><div class="pd-workspace"><section class="section pd-library-panel"><div class="section-head"><h3>Gene Library</h3></div><input id="pd-library-find" autocomplete="off" placeholder="Find Gene Name" value="'+esc(d.libraryFind)+'"><div id="pd-library"></div></section><div class="stack pd-main"><section class="section"><div class="fields">'+textInput('pd-gene','Gene Name',d.name)+textInput('pd-variants','Transcription Variants',d.variants,'number')+'<label class="field full">Other<input id="pd-other" autocomplete="off" value="'+esc(d.other)+'"></label></div><details class="pd-raw" id="pd-raw" '+(d.rawOpen?'open':'')+'><summary>FASTA Input</summary><textarea id="pd-fasta" autocomplete="off" spellcheck="false" rows="5">'+esc(d.raw)+'</textarea><div class="actions"><button type="button" class="primary" data-pd="join">Join Sequences</button><button type="button" data-pd="clear-raw">Clear Input</button></div></details><div id="pd-result" '+(!d.sequence?'hidden':'')+'><div class="section-head pd-result-head"><strong id="pd-seq-name">'+esc(d.name||'Gene Sequence')+'</strong><span id="pd-length" class="muted"></span><div class="actions"><button type="button" data-pd="copy-top">Copy Top</button><button type="button" data-pd="copy-bottom">Copy Bottom</button></div></div><div class="pd-find"><input id="pd-find" autocomplete="off" spellcheck="false" placeholder="Find sequence" value="'+esc(d.query)+'"><button type="button" data-pd="prev-match" aria-label="Previous match">‹</button><button type="button" data-pd="next-match" aria-label="Next match">›</button><span id="pd-find-count" class="muted"></span><label class="pd-color-label">Text color <input id="pd-color" type="color" value="#1c609a"></label><button type="button" data-pd="color-match">Apply</button><button type="button" data-pd="clear-colors">Clear Colors</button></div><div id="pd-sequence" tabindex="0" aria-label="DNA sequence: Ctrl+C top, Ctrl+Shift+C bottom"></div><p id="pd-junctions" class="muted"></p></div></section><section class="section"><div class="section-head"><h3>Primer Sets</h3><button type="button" data-pd="add-primer">+ Primer Set</button></div><div id="pd-primers" class="stack"></div></section><section class="section"><div class="actions"><button type="button" class="primary" id="pd-save" data-pd="save-gene">Save Gene</button>'+(d.loadedName?'<button type="button" data-pd="delete-gene">Delete Saved Gene</button>':'')+'</div><p id="pd-status" class="notice" role="status"></p></section></div></div></div>';
    renderLibrary();renderPrimers();renderMap();
    const head=root.querySelector('.primer-designer .section-head');
    head.querySelector('[data-pd=new-gene]').insertAdjacentHTML('beforebegin','<div class="actions"><button type="button" data-pd="back-library">Back to Library</button>'+(mode==='view'?'<button type="button" data-pd="edit-gene">Edit Gene</button>':'')+'</div>');
    if(mode==='view'){
      $('pd-raw').hidden=true;$('pd-save').hidden=true;root.querySelector('[data-pd=add-primer]').hidden=true;
      root.querySelectorAll('[data-pd=remove-primer],.pd-primer-foot .choice,[data-pd=color-match],[data-pd=clear-colors],.pd-color-label').forEach(el=>el.hidden=true);
      root.querySelectorAll('input[data-primer],#pd-gene,#pd-variants,#pd-other').forEach(el=>{el.readOnly=true;});
    }
  }
  async function copy(s){if(!s){setStatus('No sequence to copy.',true);return;}try{await navigator.clipboard.writeText(s);}catch{const t=document.createElement('textarea');t.value=s;t.style.position='fixed';t.style.left='-9999px';document.body.append(t);t.select();let ok=false;try{ok=document.execCommand('copy');}finally{t.remove();}if(!ok)throw Error('Clipboard access unavailable.');}setStatus('Copied '+s.length+' bases.');}
  function selectedSequence(){const m=activeMatch();return m?d.sequence.slice(m.start-1,m.end):d.sequence;}
  function loadGene(g){const libraryFind=d.libraryFind;mode='view';d={...newDraft(),...structuredClone(g),primers:g.primers.map(p=>({...p,selected:true})),raw:'',rawOpen:false,libraryFind,loadedName:g.name};render();}
  function onInput(event){
    if(!root.contains(event.target)||!event.target.closest('.primer-designer'))return;
    const e=event.target;
    if(e.dataset.primer!==undefined){const p=d.primers[Number(e.dataset.primer)];if(!p)return;p[e.dataset.prop]=e.type==='checkbox'?e.checked:e.value;if(e.dataset.prop!=='selected')renderMap();return;}
    const bind={'pd-gene':'name','pd-variants':'variants','pd-other':'other','pd-fasta':'raw','pd-find':'query','pd-library-find':'libraryFind'};
    if(!bind[e.id])return;d[bind[e.id]]=e.value;
    if(e.id==='pd-find'){d.match=0;renderMap();scrollToMatch();}
    if(e.id==='pd-library-find')renderLibrary();
    if(e.id==='pd-gene')$('pd-seq-name').textContent=d.name||'Gene Sequence';
  }
  function scrollToMatch(){const p=activeMatch();if(p)$('pd-sequence').querySelector('[data-pos="'+p.start+'"]')?.scrollIntoView({block:'nearest',inline:'nearest'});}
  async function onClick(event){
    const e=event.target.closest('[data-pd]');if(!e||!root.contains(e))return;
    const what=e.dataset.pd,i=Number(e.dataset.i);
    try{
      if(what==='join'){
        const result=parseFasta(d.raw);if(result.sequence!==d.sequence){d.highlights=[];d.query='';d.match=0;}
        Object.assign(d,result,{rawOpen:false});$('pd-raw').open=false;$('pd-find').value=d.query;renderMap();setStatus('Sequence joined.');
      }else if(what==='clear-raw'){d.raw='';$('pd-fasta').value='';}
      else if(what==='new-gene'){if(mode==='edit'&&(d.sequence||d.raw||d.name)&&!confirm('Start a new gene? Unsaved edits will be discarded.'))return;const libraryFind=d.libraryFind;d={...newDraft(),libraryFind};mode='edit';render();}
      else if(what==='back-library'){if(mode==='edit'&&(d.sequence||d.raw||d.name)&&!confirm('Return to library? Unsaved edits will be discarded.'))return;const libraryFind=d.libraryFind;d={...newDraft(),libraryFind};mode='library';render();}
      else if(what==='edit-gene'){mode='edit';if(!d.primers.length)d.primers=[blankSet()];render();}
      else if(what==='add-primer'){d.primers.push(blankSet());renderPrimers();renderMap();root.querySelector('[data-primer="'+(d.primers.length-1)+'"]')?.focus();}
      else if(what==='remove-primer'){d.primers.splice(i,1);if(!d.primers.length)d.primers.push(blankSet());renderPrimers();renderMap();}
      else if(what==='copy-primer')await copy(clean(d.primers[i][e.dataset.strand]));
      else if(what==='copy-top')await copy(d.sequence);
      else if(what==='copy-bottom')await copy(reverseComplement(d.sequence));
      else if(what==='prev-match'||what==='next-match'){const n=allFind().length;if(n){d.match=(d.match+(what==='prev-match'?-1:1)+n)%n;renderMap();scrollToMatch();}}
      else if(what==='color-match'){const m=activeMatch();if(!m)throw Error('Find a sequence first.');d.highlights.push({...m,color:$('pd-color').value});renderMap();scrollToMatch();}
      else if(what==='clear-colors'){d.highlights=[];renderMap();}
      else if(what==='load-gene'){const g=api.get().find(g=>g.name===e.dataset.name);if(g){if(mode==='edit'&&(d.sequence||d.raw||d.name)&&!confirm('Open saved gene? Unsaved edits will be discarded.'))return;loadGene(g);}}
      else if(what==='save-gene'){
        const name=d.name.trim();if(!name||!d.sequence)throw Error('Gene name and joined sequence are required.');
        const primers=d.primers.filter(p=>p.selected&&(p.name.trim()||p.forward.trim()||p.reverse.trim())).map(p=>({name:p.name.trim(),forward:clean(p.forward),reverse:clean(p.reverse),positions:mapPrimer(d.sequence,p)}));
        if(primers.some(p=>!p.name||p.positions.error))throw Error('Correct or uncheck invalid primer sets before saving.');
        if(d.variants!==''&&(!Number.isInteger(Number(d.variants))||Number(d.variants)<0))throw Error('Enter a nonnegative whole number of variants.');
        const existing=api.get().find(g=>g.name.toLowerCase()===name.toLowerCase());if(existing&&!confirm('Update saved gene '+existing.name+'?'))return;
        api.save({name,sequence:d.sequence,junctions:[...d.junctions],segments:structuredClone(d.segments),variants:d.variants,other:d.other,primers,highlights:structuredClone(d.highlights)});
        const saved=api.get().find(g=>g.name.toLowerCase()===name.toLowerCase());d.libraryFind='';loadGene(saved);setStatus('Saved to notebook. OneDrive sync follows.');
      }else if(what==='delete-gene'){if(!d.loadedName||!confirm('Delete saved gene '+d.loadedName+'?'))return;api.remove(d.loadedName);d=newDraft();mode='library';render();setStatus('Gene deleted.');}
    }catch(error){setStatus(error.message,true);}
  }
  function onKey(event){
    if(!(event.ctrlKey||event.metaKey)||event.key.toLowerCase()!=='c'||!root.querySelector('.primer-designer')||root.hidden)return;
    if(event.target.matches?.('input,textarea,[contenteditable]'))return;
    if(!d.sequence||mode==='library')return;event.preventDefault();copy(event.shiftKey?reverseComplement(selectedSequence()):selectedSequence()).catch(e=>setStatus(e.message,true));
  }
  function mount(el,adapter){
    if(root!==el){root=el;root.addEventListener('input',onInput);root.addEventListener('click',onClick);root.addEventListener('keydown',onKey);root.addEventListener('toggle',e=>{if(e.target.id==='pd-raw')d.rawOpen=e.target.open;},true);}
    api=adapter;
    if(mode==='view'){
      const saved=api.get().find(g=>g.name===d.loadedName);
      if(!saved){const libraryFind=d.libraryFind;d={...newDraft(),libraryFind};mode='library';}
      else{const query=d.query,match=d.match,libraryFind=d.libraryFind;d={...newDraft(),...structuredClone(saved),primers:saved.primers.map(p=>({...p,selected:true})),loadedName:saved.name,rawOpen:false,query,match,libraryFind};}
    }
    render();
  }
  global.RNPrimer={reset:()=>{d=newDraft();mode='library';},mount,parseFasta,normalizeLibrary,mapPrimer,hits,reverseComplement,tracks};
})(typeof window!=='undefined'?window:globalThis);
