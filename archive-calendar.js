(function(root){
'use strict';
const pad=x=>String(x).padStart(2,'0');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// UTC calendar arithmetic avoids local timezone and daylight-saving shifts.
function monthDate(month,offset=0){
  const [y,m]=month.split('-').map(Number),d=new Date(0);
  d.setUTCFullYear(y,m-1+offset,1);d.setUTCHours(0,0,0,0);return d;
}
function shiftMonth(month,offset){return monthDate(month,offset).toISOString().slice(0,7);}
function monthCells(month){
  const start=monthDate(month),end=monthDate(month,1);
  const days=Math.round((end-start)/86400000);
  const offset=start.getUTCDay();
  const cells=Array(offset).fill(null);
  for(let day=1;day<=days;day++)cells.push(month+'-'+pad(day));
  while(cells.length%7)cells.push(null);
  return cells;
}
function monthLabel(month){return new Intl.DateTimeFormat('en',{month:'short',year:'numeric',timeZone:'UTC'}).format(monthDate(month));}
function renderCalendar({month,active,today,notes,start}){
  const first=start.slice(0,7), recordMonths=Object.keys(notes).filter(date=>date>=start).map(date=>date.slice(0,7));
  const year=month.slice(0,4);
  const options=[...new Set([first,month,today.slice(0,7),...recordMonths,...Array.from({length:12},(_,i)=>year+'-'+pad(i+1))])].filter(m=>m>=first).sort();
  const monthSelect=options.map(m=>'<option value="'+esc(m)+'"'+(m===month?' selected':'')+'>'+esc(monthLabel(m))+'</option>').join('');
  const cells=monthCells(month).map(date=>{
    if(!date||date<start)return '<span class="calendar-blank" aria-hidden="true"></span>';
    const n=Object.hasOwn(notes,date)?notes[date]:null;
    const label=date+(n?' · '+(n.title||'Untitled note'):'')+(date===today?' · Today':'');
    return '<button type="button" class="calendar-day'+(n?' has-note':'')+(date===today?' is-today':'')+'" data-date="'+date+'" aria-label="'+esc(label)+'" title="'+esc(label)+'"'+(date===active?' aria-current="date"':'')+'><time datetime="'+date+'">'+Number(date.slice(-2))+'</time>'+(n?'<i class="calendar-dot" aria-hidden="true"></i>':'')+'</button>';
  }).join('');
  const note=active&&Object.hasOwn(notes,active)?notes[active]:null;
  return '<section class="archive-calendar" aria-label="Date calendar"><div class="calendar-nav">'+
    '<button type="button" data-calendar-shift="-1" aria-label="Previous month"'+(month<=first?' disabled':'')+'>‹</button>'+
    '<select aria-label="Calendar month" data-calendar-month>'+monthSelect+'</select>'+
    '<button type="button" data-calendar-shift="1" aria-label="Next month">›</button></div>'+
    '<div class="calendar-grid">'+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>'<span class="calendar-weekday">'+d+'</span>').join('')+cells+'</div>'+
    '<div class="calendar-footer"><span class="calendar-key"><i aria-hidden="true"></i> Note</span><button type="button" data-calendar-today>Today</button></div>'+
    (note?'<div class="calendar-note"><button type="button" class="calendar-note-link" data-calendar-current aria-label="Show open note in calendar"><time datetime="'+esc(active)+'">'+esc(active)+'</time><span data-current-note-title>'+esc(note.title||'Untitled note')+'</span></button><button type="button" class="date-options" data-note-menu="'+esc(active)+'" aria-label="Options for '+esc(active)+'" aria-haspopup="menu">⋯</button></div>':'')+
    '</section>';
}
const api={shiftMonth,monthCells,renderCalendar};
if(typeof module==='object'&&module.exports)module.exports=api;else root.RNCalendar=api;
})(globalThis);
