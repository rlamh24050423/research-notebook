(function(root){
'use strict';
const LIMIT=Object.freeze({n:142n,d:10n}), ZERO={n:0n,d:1n}, TWENTY={n:20n,d:1n}, FIVE={n:5n,d:1n}, HUNDRED={n:100n,d:1n}, PER_GENE={n:132n,d:10n};
function decimal(value){
  const raw=String(value??'').trim();
  if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)||raw.length>32) return null;
  const [a,b='']=raw.split('.');
  return {n:BigInt((a||'0')+b),d:10n**BigInt(b.length)};
}
const mul=(a,b)=>({n:a.n*b.n,d:a.d*b.d});
const div=(a,b)=>({n:a.n*b.d,d:a.d*b.n});
const sub=(a,b)=>({n:a.n*b.d-b.n*a.d,d:a.d*b.d});
const cmp=(a,b)=>a.n*b.d-b.n*a.d;
function fixed(value,places=1){
  const scale=10n**BigInt(places), scaled=(value.n*scale*2n+value.d)/(2n*value.d);
  const digits=String(scaled).padStart(places+1,'0');
  return places?digits.slice(0,-places)+'.'+digits.slice(-places):digits;
}
function exactHundredths(n){return (Number(n)/100).toFixed(2).replace(/\.?0+$/,'')||'0';}
function parseConcentration(raw){
  const value=String(raw??'').trim();
  const normalized=/^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(value)?value.replace(/,/g,''):value;
  const d=decimal(normalized);return d&&d.n>0n?d:null;
}
function parseGenes(raw){
  const text=String(raw??'').trim();
  const match=text.match(/^(?:(?:target\s*genes?|target|genes?|타겟)\s*)?(\d+)\s*(?:genes?|개)?$/i);
  if(!match) return null;
  const n=Number(match[1]);return Number.isSafeInteger(n)&&n>0&&n<=100000?n:null;
}
function targetStats(rows,target){
  const amount=decimal(target);
  if(!amount||amount.n<=0n) return {limited:0,unknown:0};
  let limited=0,unknown=0;
  for(const row of rows.filter(r=>!r.exclude)){
    const c=parseConcentration(row.concentration);
    if(!c){unknown++;continue;}
    if(cmp(amount,mul(c,LIMIT))>0n) limited++;
  }
  return {limited,unknown};
}
function rnaTables(rows,target){
  const amount=decimal(target);
  if(!amount||amount.n<=0n) throw Error('목표 RNA 양을 올바르게 입력해 주세요.');
  const included=rows.filter(r=>!r.exclude);
  if(!included.length) throw Error('샘플을 입력해 주세요.');
  if(included.some(r=>!String(r.number).trim())) throw Error('Sample Number를 확인해 주세요.');
  if(new Set(included.map(r=>String(r.number).trim())).size!==included.length) throw Error('Sample Number가 중복됩니다.');
  const table1=[],table3=[];
  for(const row of included){
    const c=parseConcentration(row.concentration), number=String(row.number).trim();
    if(!c){
      table1.push([number,'확인 필요','확인 필요','확인 필요']);
      table3.push([number,'확인 필요','확인 필요']);continue;
    }
    const capped=cmp(amount,mul(c,LIMIT))>0n, label=number+(capped?'*':'');
    const rna=capped?LIMIT:div(amount,c);
    const actual=capped?mul(c,LIMIT):amount, final=div(actual,FIVE);
    // Final display rounding is independent of the exact cap/available-gene calculations.
    const rnaDisplay=fixed(rna), waterDisplay=(142-Number(rnaDisplay.replace('.','')))/10;
    table1.push([label,String(row.concentration).trim()+' ng/µL',rnaDisplay+' µL',waterDisplay.toFixed(1)+' µL']);
    if(cmp(actual,HUNDRED)<0n) table3.push([label,'희석 불가','확인 필요']);
    else {const genes=div(final,PER_GENE);table3.push([label,fixed(sub(final,TWENTY))+' µL',String(genes.n/genes.d)]);}
  }
  const n=included.length, table2=[['RT Buffer',exactHundredths(220*n)],['Random Primer',exactHundredths(220*n)],['dNTP',exactHundredths(88*n)],['Total',exactHundredths(528*n)]];
  return [
    {title:'Table 1. RNA Sample Preparation',subtitle:'목표 RNA 양: '+target+' ng',headers:['Sample Number','Nanodrop Concentration','RNA Sample Volume','UPW Volume'],rows:table1,bold:[2,3]},
    {title:'Table 2. cDNA Conversion Master Mix',subtitle:n+' Samples × 1.1 (10% excess)',headers:['Reagent','Volume (µL)'],rows:table2,bold:[1],total:true},
    {title:'Table 3. cDNA Dilution',headers:['Sample Number','UPW to Add','Available Genes'],rows:table3,bold:[1,2]}
  ];
}
function masterMix(raw){
  const n=parseGenes(raw);
  if(!n) throw Error('Target gene 개수를 올바르게 입력해 주세요.');
  return [{title:'qPCR Master Mix',headers:['Reagent','Volume (µL)'],rows:[['SYBR Green',(22*n).toFixed(1)],['cDNA',(132*n/10).toFixed(1)],['Total',(352*n/10).toFixed(1)]],bold:[1],total:true}];
}
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function markdown(tables){
  const literal=value=>String(value).replace(/\\/g,'\\\\').replace(/\|/g,'\\|').replace(/\*/g,'\\*').replace(/\r?\n/g,' ');
  return tables.map(table=>'### '+table.title+'\n'+(table.subtitle?table.subtitle+'\n\n':'\n')+'| '+table.headers.map(literal).join(' | ')+' |\n| '+table.headers.map(()=> '---').join(' | ')+' |\n'+table.rows.map((row,i)=>'| '+row.map((v,j)=>{const cell=literal(v);return table.total&&i===table.rows.length-1||table.bold.includes(j)&&/\d/.test(v)?'**'+cell+'**':cell;}).join(' | ')+' |').join('\n')).join('\n\n');
}
function tableMarkup(tables,showTitle=true){
  return tables.map(table=>'<section class="qpcalc-result">'+(showTitle?'<h3>'+esc(table.title)+'</h3>':'')+(table.subtitle?'<p>'+esc(table.subtitle)+'</p>':'')+'<div class="table-overflow"><table><thead><tr>'+table.headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+table.rows.map((r,i)=>'<tr>'+r.map((v,j)=>'<td>'+((table.total&&i===table.rows.length-1||table.bold.includes(j)&&/\d/.test(v))?'<strong>'+esc(v)+'</strong>':esc(v))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></section>').join('');
}
// TSV geometry: only use explicit number and concentration headers, never infer from sample names or ratio columns.
function parseOcrTsv(tsv){
  const words=String(tsv||'').split(/\r?\n/).slice(1).map(line=>{
    const p=line.split('\t');return {level:Number(p[0]),x:Number(p[6]),y:Number(p[7]),w:Number(p[8]),h:Number(p[9]),confidence:Number(p[10]),text:p.slice(11).join('\t').trim()};
  }).filter(w=>w.level===5&&w.text&&Number.isFinite(w.x)&&w.h>0);
  const lines=[];
  for(const word of words.sort((a,b)=>(a.y+a.h/2)-(b.y+b.h/2)||a.x-b.x)){
    const center=word.y+word.h/2;
    const line=lines.find(l=>Math.abs(l.cy-center)<=Math.max(l.h,word.h)*0.55);
    if(line){line.words.push(word);line.cy=(line.cy*(line.words.length-1)+center)/line.words.length;line.h=Math.max(line.h,word.h);}
    else lines.push({cy:center,h:word.h,words:[word]});
  }
  const center=w=>w.x+w.w/2;
  for(const line of lines) line.words.sort((a,b)=>a.x-b.x);
  let headerIndex=-1, sampleAnchor=null, concAnchor=null;
  for(let i=0;i<lines.length;i++){
    const a=lines[i].words;
    for(let j=0;j<a.length;j++){
      const w=a[j], text=w.text.toLowerCase().replace(/[.:]/g,'');
      if(/^(?:number|no|#|sample#|sample_no)$/.test(text)&&a[j-1]?.text.toLowerCase()!=='sample') sampleAnchor=w;
      if(/^(?:conc|concentration)$/.test(text)||/^ng\s*\/?\s*[µμu]l$/i.test(text)) concAnchor=w;
      if(text==='nucleic'&&a[j+1]?.text.toLowerCase()==='acid') concAnchor={x:w.x,w:a[j+1].x+a[j+1].w-w.x};
      if(text==='sample'&&/^(?:number|no|#)[.:]?$/i.test(a[j+1]?.text||'')){
        sampleAnchor={x:w.x,w:a[j+1].x+a[j+1].w-w.x};
      }
    }
    if(sampleAnchor&&concAnchor&&center(sampleAnchor)<center(concAnchor)){headerIndex=i;break;}
    // Do not carry anchors over many unrelated lines.
    if(i>0&&lines[i].cy-lines[i-1].cy>3*Math.max(lines[i].h,lines[i-1].h)){sampleAnchor=null;concAnchor=null;}
  }
  if(headerIndex<0) return [];
  const rows=[], sampleX=center(sampleAnchor), concX=center(concAnchor);
  // Column bounds use the header span, including left- or right-aligned data.
  const headerWords=lines[headerIndex].words;
  function bounds(anchor){
    const start=anchor.x,end=anchor.x+anchor.w;
    const prior=headerWords.filter(w=>w.x+w.w<start).map(w=>w.x+w.w);
    const next=headerWords.filter(w=>w.x>end).map(w=>w.x);
    return [prior.length?(Math.max(...prior)+start)/2:start-Math.max(30,anchor.w*.4),
      next.length?(Math.min(...next)+end)/2:end+Math.max(30,anchor.w*.4)];
  }
  const [sampleLeft,sampleRight]=bounds(sampleAnchor),[left,right]=bounds(concAnchor);
  for(const line of lines.slice(headerIndex+1)){
    const sampleCandidates=line.words.filter(w=>/^\d+$/.test(w.text)&&center(w)>=sampleLeft&&center(w)<=sampleRight);
    if(sampleCandidates.length!==1||sampleCandidates[0].confidence<75) continue;
    const first=sampleCandidates[0];
    const candidates=line.words.filter(w=>center(w)>=left&&center(w)<=right&&parseConcentration(w.text));
    const c=candidates.length===1&&candidates[0].confidence>=80?candidates[0].text:'';
    rows.push({number:first.text,concentration:c,exclude:false});
  }
  return rows;
}
function parsePastedRows(raw){
  return String(raw||'').split(/\r?\n/).filter(line=>line.trim()).map(line=>{
    const parts=line.trim().split(/\t+|\s*;\s*|\s+/);
    if(parts.length===1&&/^\d+,\d+(?:\.\d+)?$/.test(parts[0])) return {number:parts[0].split(',')[0],concentration:parts[0].split(',')[1],exclude:false};
    const number=parts[0],concentration=parts[1]||'';
    return {number,concentration:parseConcentration(concentration)?concentration:'',exclude:false};
  }).filter(row=>/^\d+$/.test(row.number));
}
const mixCounts=new Map();
function masterMixOutput(count){
  return count?tableMarkup(masterMix(count),false):'';
}
function masterMixPanel(id){
  const count=mixCounts.get(id)||'';
  const options=Array.from({length:48},(_,i)=>i+1).map(n=>'<option value="'+n+'"'+(String(n)===count?' selected':'')+'>'+n+'</option>').join('');
  return '<section class="qpcr-master-mix" data-mix-plate="'+esc(id)+'"><h4>qPCR Master Mix</h4>'+
    '<div class="qpcr-mix-controls"><label class="field">Target gene count<select data-mix-count aria-label="Target gene count"><option value=""'+(!count?' selected':'')+'>Select count</option>'+options+'</select></label>'+
    '<p class="muted">Per sample · Duplicate · 10% excess</p></div>'+
    '<div data-mix-output aria-live="polite">'+masterMixOutput(count)+'</div></section>';
}
function updateMasterMix(select){
  const panel=select.closest('[data-mix-plate]');
  if(!panel)return;
  const n=parseGenes(select.value), count=n&&n<=48?String(n):'';
  mixCounts.set(panel.dataset.mixPlate,count);
  panel.querySelector('[data-mix-output]').innerHTML=masterMixOutput(count);
}
const API={decimal,parseConcentration,parseGenes,targetStats,rnaTables,masterMix,markdown,parseOcrTsv,parsePastedRows,masterMixPanel,updateMasterMix};
if(typeof module==='object'&&module.exports){module.exports=API;return;}
const state={rows:[blankRow()],target:'',custom:'',photoTarget:'',pendingTarget:'',photo:null,raw:'',paste:'',message:'',busy:false,ocrRun:0,verified:false};
let container=null,ocrScript=null;
const current=()=>container?.querySelector('.qpcalc')||null;
const $=selector=>current()?.querySelector(selector);
function blankRow(){return {number:'',concentration:'',exclude:false};}
function tables(){
  try{
    return state.target&&state.verified?rnaTables(state.rows,state.target):[];
  }catch{return [];}
}
function invalidate(){state.target='';state.verified=true;}
function sampleRows(){
  return state.rows.map((r,i)=>'<tr><td><input aria-label="Sample Number '+(i+1)+'" data-qfield="number" data-row="'+i+'" inputmode="numeric" value="'+esc(r.number)+'"></td><td><input aria-label="Nanodrop Concentration '+(i+1)+'" data-qfield="concentration" data-row="'+i+'" inputmode="decimal" placeholder="확인 필요" value="'+esc(r.concentration)+'"></td><td><input type="checkbox" aria-label="Exclude sample '+(i+1)+'" data-qfield="exclude" data-row="'+i+'"'+(r.exclude?' checked':'')+'></td><td><button type="button" data-qaction="remove" data-row="'+i+'" aria-label="Remove sample">×</button></td></tr>').join('');
}
function render(){
  if(!container||!container.isConnected||document.getElementById('tab-calculator')?.getAttribute('aria-selected')!=='true')return;
  container.innerHTML='<section class="section qpcalc"><h2>qPCR Calculator</h2><div class="qpcalc-inputs"><div class="actions"><label class="qpcalc-file">NanoDrop Photo<input type="file" accept="image/*" data-qfield="photo" '+(state.busy?'disabled':'')+'></label><button type="button" data-qaction="paste-photo"'+(state.busy?' disabled':'')+'>Paste Image</button></div>'+
  '<label class="field qpcalc-photo-target">Photo RNA target (ng, optional)<input data-qfield="photoTarget" inputmode="decimal" placeholder="1000 / 2000 / custom" value="'+esc(state.photoTarget)+'"></label>'+'<div class="qpcalc-pastebox" contenteditable="true" role="textbox" aria-label="Paste copied image" data-qpaste>Ctrl or Command + V · paste copied image</div>'+
  (state.photo?'<img class="qpcalc-photo" src="'+esc(state.photo)+'" alt="NanoDrop photo">':'')+
  '<p class="notice" data-qmessage role="status">'+esc(state.message)+'</p>'+
  (state.raw?'<details><summary>OCR Text</summary><pre class="qpcalc-raw">'+esc(state.raw)+'</pre></details>':'')+
  '<label class="field">Paste Sample Number / Concentration (ng/µL)<textarea data-qfield="paste" placeholder="1&#9;125.4&#10;2&#9;68.2">'+esc(state.paste)+'</textarea></label><div class="actions"><button type="button" data-qaction="import">Import Rows</button><button type="button" data-qaction="add">+ Sample</button><button type="button" data-qaction="reset">Clear</button></div>'+
  '<div class="table-overflow"><table class="qpcalc-samples"><thead><tr><th>Sample Number</th><th>Nanodrop Concentration (ng/µL)</th><th>Exclude</th><th></th></tr></thead><tbody>'+sampleRows()+'</tbody></table></div>'+
  (state.photo&&!state.verified&&state.rows.length?'<button type="button" class="primary" data-qaction="verify">Confirm OCR Values</button>':'')+
  '<div data-qtargets></div></div>'+
  '<div data-qresults></div></section>';
  update();
}
function update(){
  const targetBox=$('[data-qtargets]');
  if(targetBox){
    const included=state.rows.filter(r=>!r.exclude), ready=included.length&&included.every(r=>String(r.number).trim())&&state.verified&&!state.busy;
    const stats1=targetStats(state.rows,'1000'),stats2=targetStats(state.rows,'2000');
    targetBox.innerHTML=ready?'<h3>목표 RNA 양을 선택해 주세요.</h3><div class="qpcalc-targets">'+[['1000',stats1],['2000',stats2]].map(([amount,stats])=>'<div><button type="button" data-qaction="target" data-amount="'+amount+'"'+(state.target===amount?' class="primary"':'')+'>'+amount+' ng 기준</button><p>14.2 µL 제한(*) 샘플: '+stats.limited+'개</p></div>').join('')+'</div>'+
      (stats1.unknown?'<p class="muted">확인 필요: '+stats1.unknown+'개</p>':'')+
      '<div class="actions qpcalc-custom"><label class="field">Custom RNA (ng)<input data-qfield="custom" inputmode="decimal" value="'+esc(state.custom)+'"></label><button type="button" data-qaction="custom">Calculate</button></div>':'';
  }
  const result=$('[data-qresults]'), output=tables();
  if(result)result.innerHTML=output.length?tableMarkup(output)+'<div class="actions"><button type="button" data-qaction="copy">Copy Markdown</button></div>':'';
}
function message(text){state.message=text;const p=$('[data-qmessage]');if(p)p.textContent=text;}
function chooseTarget(value){
  try{rnaTables(state.rows,value);state.target=String(value);message('');update();}
  catch(error){state.target='';message(error.message);update();}
}
function resetPhoto(){
  if(state.photo) URL.revokeObjectURL(state.photo);
  state.photo=null;state.raw='';state.target='';state.pendingTarget='';state.verified=true;
}
function loadOCR(){
  if(root.Tesseract) return Promise.resolve(root.Tesseract);
  if(ocrScript)return ocrScript;
  ocrScript=new Promise((resolve,reject)=>{
    const script=document.createElement('script');script.src=new URL('./ocr/tesseract.min.js',document.baseURI).href;
    script.onload=()=>resolve(root.Tesseract);script.onerror=()=>{ocrScript=null;script.remove();reject(Error('OCR library unavailable'));};document.head.append(script);
  });return ocrScript;
}
async function readPhoto(file){
  if(!file||!file.type.startsWith('image/')||state.busy)return;
  resetPhoto();state.rows=[];state.custom='';state.pendingTarget=state.photoTarget;state.photoTarget='';state.photo=URL.createObjectURL(file);state.verified=false;state.busy=true;
  const run=++state.ocrRun;state.message='Reading NanoDrop image…';render();
  let worker, timeout;
  try{
    const local=new URL('./ocr/',document.baseURI);
    const T=await loadOCR();
    worker=await T.createWorker('eng',1,{workerPath:new URL('worker.min.js',local).href,corePath:new URL('tesseract-core-lstm.js',local).href,langPath:local.href,workerBlobURL:false,gzip:true,logger:m=>{if(run===state.ocrRun&&m.status==='recognizing text')message('Reading NanoDrop image… '+Math.round(m.progress*100)+'%');}});
    await worker.setParameters({tessedit_pageseg_mode:'6',preserve_interword_spaces:'1'});
    const result=await Promise.race([worker.recognize(file,{}, {text:true,tsv:true}),new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error('OCR timed out')),90000);})]);
    if(run!==state.ocrRun)return;
    state.raw=result.data.text||'';state.rows=parseOcrTsv(result.data.tsv);
    state.message=state.rows.length?'OCR 값을 원본 사진과 비교해 수정한 뒤 Confirm OCR Values를 누르세요. 인식되지 않은 샘플도 추가해 주세요.':'번호·농도 열을 확실하게 확인하지 못했습니다. OCR Text 또는 사진을 보고 값을 입력해 주세요.';
    if(!state.rows.length)state.rows=[blankRow()];
  }catch(error){if(run===state.ocrRun){state.rows=[blankRow()];state.message='이미지 자동 인식이 불가능합니다. 사진을 보며 직접 입력해 주세요.';}}
  finally{clearTimeout(timeout);if(worker)try{await worker.terminate();}catch{}if(run===state.ocrRun){state.busy=false;render();}}
}
async function pasteImage(){
  try{
    if(!navigator.clipboard?.read)throw Error('Unavailable');
    const items=await navigator.clipboard.read();
    for(const item of items){const type=item.types.find(t=>t.startsWith('image/'));if(type){await readPhoto(await item.getType(type));return;}}
    message('클립보드에 이미지가 없습니다.');
  }catch{message('붙여넣기 영역에서 Ctrl 또는 Command + V를 사용하거나 사진 파일을 선택해 주세요.');}
}
function mount(view){
  container=view;render();
  if(view.dataset.qpcalcBound)return;
  view.dataset.qpcalcBound='1';
  view.addEventListener('input',event=>{
    const el=event.target,field=el.dataset.qfield;if(!field||!current())return;
    if(field==='number'||field==='concentration'){
      const row=state.rows[Number(el.dataset.row)];if(row){row[field]=el.value;state.target='';update();}
    }else if(field==='custom'){state.custom=el.value;}
    else if(field==='photoTarget'){state.photoTarget=el.value;}
    else if(field==='paste'){state.paste=el.value;}
  });
  view.addEventListener('change',event=>{
    const el=event.target,field=el.dataset.qfield;if(!field||!current())return;
    if(field==='photo'){readPhoto(el.files?.[0]);}
    if(field==='exclude'){const row=state.rows[Number(el.dataset.row)];if(row){row.exclude=el.checked;state.target='';update();}}
  });
  view.addEventListener('paste',event=>{
    if(!current())return;
    const item=Array.from(event.clipboardData?.items||[]).find(i=>i.kind==='file'&&i.type.startsWith('image/'));
    if(item){event.preventDefault();const image=item.getAsFile();if(image)readPhoto(image);}
    else if(event.target.closest('[data-qpaste]')){event.preventDefault();}
  });
  view.addEventListener('keydown',event=>{
    if(!current()||event.key!=='Enter')return;
    if(event.target.dataset.qfield==='custom'){event.preventDefault();chooseTarget(state.custom);}
  });
  view.addEventListener('click',async event=>{
    const btn=event.target.closest('[data-qaction]');if(!btn||!current())return;
    switch(btn.dataset.qaction){
      case 'add':if(!state.busy){state.rows.push(blankRow());state.target='';if(!state.photo)state.verified=true;render();}break;
      case 'remove':if(!state.busy){state.rows.splice(Number(btn.dataset.row),1);state.target='';render();}break;
      case 'reset':if(!state.busy){resetPhoto();state.rows=[blankRow()];state.paste='';state.custom='';state.photoTarget='';state.message='';render();}break;
      case 'import':if(!state.busy){const rows=parsePastedRows(state.paste);if(!rows.length){message('번호와 농도를 한 줄에 하나씩 입력해 주세요.');break;}state.rows=rows;state.target='';state.verified=true;state.message='';render();}break;
      case 'verify':state.verified=true;state.target='';state.message='';render();if(state.pendingTarget){const target=state.pendingTarget;state.pendingTarget='';chooseTarget(target);}break;
      case 'target':chooseTarget(btn.dataset.amount);break;
      case 'custom':chooseTarget(state.custom);break;
      case 'paste-photo':if(!state.busy)await pasteImage();break;
      case 'copy':try{await navigator.clipboard.writeText(markdown(tables()));message('Copied.');}catch{message('Clipboard unavailable.');}break;
    }
  });
}
root.RNQPCR={...API,mount};
})(globalThis);
