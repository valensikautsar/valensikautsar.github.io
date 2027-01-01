export const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
export const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
export const COLORS=['#dc2626','#ea580c','#2563eb','#64748b','#9333ea','#0891b2','#65a30d'];
export const GROUPS=['Rapat','Kampus','Kuliah','Bimbingan','Seminar - Ujian','Lain','Personal'];
export const PALETTES=[['Prestige Blue','#24549c','#163969'],['Royal Blue','#1746c7','#14274e'],['Obsidian Indigo','#4338ca','#1e1b4b'],['Crimson Red','#c62828','#551e28'],['Burnt Orange','#d45508','#632c16'],['Emerald Green','#087f5b','#123b32'],['Aurum Gold','#eab308','#4a3c11'],['Royal Purple','#7e22ce','#392052'],['Atlas Teal','#007c83','#143b40'],['Midnight Black','#111b2b','#101012'],['Graphite Gray','#52525b','#29292e'],['Burgundy','#881337','#421426'],['Fuchsia Noir','#be185d','#591e3e'],['Alabaster White','#334155','#faf9f6']];
export const uid=()=>crypto.randomUUID();
export const dateFrom=s=>new Date(s+'T12:00:00Z');
export const iso=d=>d.toISOString().slice(0,10);
export const addDays=(s,n)=>{const d=dateFrom(s);d.setUTCDate(d.getUTCDate()+n);return iso(d)};
export const dayDiff=(a,b)=>Math.round((dateFrom(b)-dateFrom(a))/864e5);
export const weekday=s=>dateFrom(s).getUTCDay();
export const monthStart=s=>s.slice(0,7)+'-01';
export function addMonths(s,n){const d=dateFrom(monthStart(s));d.setUTCMonth(d.getUTCMonth()+n);return iso(d)}
export const monthEnd=s=>addDays(addMonths(s,1),-1);
export const weekStart=s=>addDays(s,-weekday(s));
export const todayWib=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export const nowWib=()=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());return {date:todayWib(),time:p}};
export const mins=s=>{const [h,m]=String(s||'00:00').split(':').map(Number);return h*60+m};
export const time=m=>String(Math.floor(((m%1440)+1440)%1440/60)).padStart(2,'0')+':'+String(((m%60)+60)%60).padStart(2,'0');
export const minuteKey=(s,t)=>Date.parse(s+'T00:00:00Z')/60000+mins(t);
export const keyDate=k=>new Date(k*60000).toISOString().slice(0,10);
export const keyTime=k=>new Date(k*60000).toISOString().slice(11,16);
export const fmtDate=s=>{const d=dateFrom(s);return DAYS[d.getUTCDay()]+', '+d.getUTCDate()+' '+MONTHS[d.getUTCMonth()]+' '+d.getUTCFullYear()};
export const monthLabel=s=>MONTHS[dateFrom(s).getUTCMonth()]+' '+dateFrom(s).getUTCFullYear();
export const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function textColor(hex){const c=hex.replace('#','').match(/../g)?.map(x=>parseInt(x,16)/255)||[0,0,0];const v=c.map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]>.179?'#101827':'#ffffff'}
export const validDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(dateFrom(s))&&iso(dateFrom(s))===s;
export const eventEndKey=(e)=>e.allDay?minuteKey(addDays(e.endDate,1),'00:00'):minuteKey(e.endDate,e.endTime);
export const eventStartKey=(e)=>minuteKey(e.startDate,e.allDay?'00:00':e.startTime);
export const duration=e=>eventEndKey(e)-eventStartKey(e);
export const repeatLabel=r=>!r||r.freq==='never'?'Never':r.freq==='weekday'?'Every weekday':r.freq==='weekly'&&r.interval===2?'Every 2 weeks':r.freq==='custom'?('Every '+(r.interval||1)+' '+(r.unit||'week')+((r.interval||1)>1?'s':'')+(r.unit==='week'&&r.days?.length?' on '+r.days.map(i=>DAYS[i]).join(', '):'')):({daily:'Daily',weekly:'Weekly',monthly:'Monthly',yearly:'Yearly'}[r.freq]||'Custom');
export function defaultCalendars(){return ['valensi','kuni'].flatMap(owner=>GROUPS.map((name,i)=>({id:owner+'-'+i,owner,name,color:COLORS[i],kind:'personal'}))).concat([{id:'holidays',owner:'shared',name:'Holidays',color:'#087F5B',kind:'holiday'},{id:'birthdays',owner:'shared',name:'Birthdays',color:'#db2777',kind:'birthday'}])}
export function makeEvent(date,cal='valensi-2',extra={}){return {id:uid(),calendarId:cal,title:'',startDate:date,endDate:date,startTime:'07:00',endTime:'08:00',allDay:false,repeat:{freq:'never',interval:1,end:'never'},excluded:[],location:'',description:'',reminder:10,deletedAt:null, ...extra}}
export function occursOn(e,d){
 const r=e.repeat||{freq:'never'},diff=dayDiff(e.startDate,d);if(diff<0)return false;
 if(r.freq==='never')return diff===0;
 if(r.end==='date'&&r.until&&d>r.until)return false;
 const interval=Math.max(1,Number(r.interval)||1), unit=r.freq==='custom'?(r.unit||'week'):({daily:'day',weekday:'weekday',weekly:'week',monthly:'month',yearly:'year'}[r.freq]||'day');
 const start=dateFrom(e.startDate),cur=dateFrom(d),monthDiff=(cur.getUTCFullYear()-start.getUTCFullYear())*12+cur.getUTCMonth()-start.getUTCMonth();
 if(unit==='day')return diff%interval===0;
 if(unit==='weekday')return weekday(d)>=1&&weekday(d)<=5;
 if(unit==='week'){const ds=r.freq==='custom'&&r.days?.length?r.days:[weekday(e.startDate)];return Math.floor(dayDiff(weekStart(e.startDate),d)/7)%interval===0&&ds.includes(weekday(d))}
 if(unit==='month'){if(monthDiff%interval!==0)return false;if(r.monthlyMode==='weekday'){const ord=Math.floor((start.getUTCDate()-1)/7);return weekday(d)===weekday(e.startDate)&&Math.floor((cur.getUTCDate()-1)/7)===ord}return cur.getUTCDate()===start.getUTCDate()}
 if(unit==='year')return (cur.getUTCFullYear()-start.getUTCFullYear())%interval===0&&cur.getUTCMonth()===start.getUTCMonth()&&cur.getUTCDate()===start.getUTCDate();
 return false;
}
export function occurrences(e,from,to,includeExcluded=false){
 if(e.deletedAt||!validDate(e.startDate)||!validDate(e.endDate)||duration(e)<=0||to<e.startDate)return [];
 const result=[],r=e.repeat||{freq:'never'},span=dayDiff(e.startDate,e.endDate),limit=Math.min(40000,dayDiff(e.startDate,to)+1);
 let n=0;const first=r.end==='count'?e.startDate:[e.startDate,addDays(from,-span)].sort().at(-1);
 const total=Math.min(40000,dayDiff(first,to)+1);
 for(let k=0;k<Math.max(0,total);k++){
   const d=addDays(first,k);
   if(!occursOn(e,d))continue;
   n++;
   if(r.end==='count'&&n>Number(r.count||1))break;
   if(!includeExcluded&&(e.excluded||[]).includes(d))continue;
   const endDate=addDays(d,span);
   if(endDate<from)continue;
   result.push({...e,seriesId:e.id,occurrenceDate:d,startDate:d,endDate,key:e.id+'@'+d});
   if(r.freq==='never')break;
 }
 return result;
}
export function expand(events,from,to){return events.flatMap(e=>occurrences(e,from,to)).sort(compareEvents)}
export function busyOnly(events,calendars,owner,from,to){
 const ids=new Set(calendars.filter(c=>c.owner===owner&&c.kind==='personal').map(c=>c.id));const hids=new Set(calendars.filter(c=>c.id==='holidays'&&c.owner==='shared').map(c=>c.id));
 const rangeStart=minuteKey(from,'00:00'),rangeEnd=minuteKey(addDays(to,1),'00:00');
 const busy=expand(events.filter(e=>ids.has(e.calendarId)),from,to).map(e=>[Math.max(rangeStart,eventStartKey(e)),Math.min(rangeEnd,eventEndKey(e))]).sort((a,b)=>a[0]-b[0]);
 const merged=[];for(const [a,b] of busy){if(b<=a)continue;if(merged.length&&a<=merged.at(-1)[1])merged.at(-1)[1]=Math.max(merged.at(-1)[1],b);else merged.push([a,b])}
 const slots=merged.flatMap(([a,b],i)=>{const out=[];let x=a;while(x<b){const d=keyDate(x),y=Math.min(b,minuteKey(addDays(d,1),'00:00'));const all=x===minuteKey(d,'00:00')&&y===minuteKey(addDays(d,1),'00:00');out.push({id:'busy-'+i+'-'+d,key:'busy-'+i+'-'+d,calendarId:'busy',title:'Busy',startDate:d,endDate:all?d:keyDate(y),startTime:keyTime(x),endTime:keyTime(y),allDay:all,readonly:true});x=y}return out});
 const holidays=expand(events.filter(e=>hids.has(e.calendarId)),from,to).map((e,i)=>({id:'holiday-'+i,key:'holiday-'+i,calendarId:'holidays',title:e.title,startDate:e.startDate,endDate:e.endDate,startTime:e.startTime,endTime:e.endTime,allDay:e.allDay,readonly:true}));
 return [...slots,...holidays].sort(compareEvents);
}
export function visibleOn(e,d){return e.startDate<=d&&e.endDate>=d&&(e.allDay||e.endDate!==d||e.endTime!=='00:00')}
export function eventSummary(e){return e.allDay?'All day':(e.startDate===e.endDate?e.startTime+' – '+e.endTime:fmtDate(e.startDate)+' '+e.startTime+' – '+fmtDate(e.endDate)+' '+e.endTime)}
export function demoEvents(date=todayWib()){
 const s=monthStart(date),a=(n)=>addDays(s,n-1);const ev=[];
 const add=(day,cal,title,start,end,more={})=>ev.push(makeEvent(a(day),cal,{title,startTime:start,endTime:end,...more}));
 add(2,'valensi-0','Faculty coordination meeting','09:00','10:30',{location:'Meeting room',repeat:{freq:'weekly',interval:1,end:'date',until:monthEnd(s)}});
 add(3,'valensi-2','Scientific Methods','07:00','08:20',{location:'Classroom A',repeat:{freq:'weekly',interval:1,end:'date',until:monthEnd(s)}});
 add(4,'kuni-2','Plant Nutrition lecture','10:00','11:20',{repeat:{freq:'weekly',interval:1,end:'date',until:monthEnd(s)}});
 add(5,'valensi-3','Student consultation','13:00','14:30',{repeat:{freq:'weekly',interval:1,end:'date',until:monthEnd(s)}});
 add(8,'valensi-1','Campus administration','08:00','10:00');
 add(11,'kuni-0','Department meeting','09:00','10:00');
 add(12,'valensi-4','Thesis examination','08:30','10:30',{location:'Seminar room'});
 add(14,'valensi-2','Applied Statistics','14:30','15:50',{repeat:{freq:'weekly',interval:1,end:'date',until:monthEnd(s)}});
 add(16,'kuni-3','Academic advising','13:30','15:00');
 add(18,'valensi-5','Research discussion','13:00','14:00',{location:'Lab'});
 add(19,'kuni-6','Personal appointment','09:00','11:00');
 add(21,'valensi-1','Campus visit','07:00','08:00',{allDay:true,endDate:a(22)});
 add(23,'birthdays','Birthday','07:00','08:00',{allDay:true,repeat:{freq:'yearly',interval:1,end:'never'}});
 if(s.slice(5,7)==='12')add(25,'holidays','Christmas Day','00:00','01:00',{allDay:true});
 if(s.slice(5,7)==='01')add(1,'holidays',"New Year's Day",'00:00','01:00',{allDay:true});
 add(27,'valensi-0','Academic planning','09:00','10:00',{location:'Dean’s office'});
 add(28,'valensi-3','Student supervision','13:00','14:20');
 add(28,'kuni-2','Research methods','10:00','11:20');
 add(28,'valensi-6','Personal appointment','16:00','17:00');
 add(28,'valensi-5','Review manuscript','19:00','20:00');
 add(30,'kuni-1','Campus activities','08:00','12:00');
 return ev;
}
// A newly inserted event must never carry the revision of an existing row.
export function freshEventCopy(source,patch={}){
 const draft={...structuredClone(source),...structuredClone(patch),id:uid()};
 for(const k of ['_revision','revision','key','seriesId','occurrenceDate','_stored','icsUid','requestId','bookingStatus','readonly','studentRequestId'])delete draft[k];
 return draft;
}
export function duplicateEventDraft(source){
 return freshEventCopy(storedEvent(source),{excluded:[],deletedAt:null});
}
export function changeOccurrence(master,occ,patch,scope,remove=false){
 const old={...master},now=new Date().toISOString(),isRepeat=master.repeat?.freq&&master.repeat.freq!=='never';
 if(!isRepeat||scope==='all'){
   if(remove)return [{...master,deletedAt:now}];
   const shift=dayDiff(occ.startDate,patch.startDate),span=dayDiff(patch.startDate,patch.endDate);
   return [{...master,...patch,id:master.id,startDate:addDays(master.startDate,shift),endDate:addDays(addDays(master.startDate,shift),span),excluded:shift?(master.excluded||[]).map(d=>addDays(d,shift)):master.excluded}];
 }
 if(scope==='this'){
   const first={...master,excluded:[...new Set([...(master.excluded||[]),occ.occurrenceDate])]};
   const instance=freshEventCopy(occ,{...patch,repeat:{freq:'never',interval:1,end:'never'},excluded:[],deletedAt:remove?now:null});
   return [first,instance];
 }
 const prev=addDays(occ.occurrenceDate,-1),past=occurrences(master,master.startDate,prev,true).filter(o=>o.startDate<=prev).length;
 const first=past===0?{...master,deletedAt:now}:{...master,repeat:{...master.repeat,end:'date',until:prev},excluded:(master.excluded||[]).filter(d=>d<=prev)};
 const nextRepeat={...(patch.repeat||master.repeat)};
 if(master.repeat.end==='count'&&nextRepeat.end==='count'&&Number(nextRepeat.count)===Number(master.repeat.count))nextRepeat.count=Math.max(1,Number(master.repeat.count)-past);
 const next=freshEventCopy(occ,{...patch,repeat:nextRepeat,excluded:(master.excluded||[]).filter(d=>d>=occ.occurrenceDate),deletedAt:remove?now:null});
 return [first,next];
}
export function parseICS(raw,calendarId){
 const lines=raw.replace(/\r\n[ \t]/g,'').replace(/\n[ \t]/g,'').split(/\r?\n/),events=[],warnings=[];let obj=null;
 const unesc=s=>String(s||'').replace(/\\[nN]/g,'\n').replace(/\\,/g,',').replace(/\\;/g,';').replace(/\\\\/g,'\\');
 const parseDt=(s,param='')=>{
 if(/^\d{8}$/.test(s))return {date:s.slice(0,4)+'-'+s.slice(4,6)+'-'+s.slice(6,8),time:'00:00',allDay:true};
 if(!/^\d{8}T\d{6}Z?$/.test(s))throw Error('Unsupported date');
 let date=s.slice(0,4)+'-'+s.slice(4,6)+'-'+s.slice(6,8),t=s.slice(9,11)+':'+s.slice(11,13);
 if(s.endsWith('Z')){const utc=new Date(date+'T'+t+':'+s.slice(13,15)+'Z');const w=new Date(utc.getTime()+7*3600000);date=iso(w);t=w.toISOString().slice(11,16)}
 else if(/TZID=(?!Asia\/Jakarta(?:;|$))/.test(param))throw Error('Unsupported TZID (convert to Asia/Jakarta or UTC)');
 return {date,time:t,allDay:false};
 };
 function parseRule(str,start){if(!str)return {freq:'never',interval:1,end:'never'};const r=Object.fromEntries(str.split(';').map(x=>x.split('=')));if(Object.keys(r).some(k=>!['FREQ','INTERVAL','COUNT','UNTIL','BYDAY','BYMONTHDAY','WKST'].includes(k)))throw Error('Unsupported recurrence rule');let rule={freq:({DAILY:'daily',WEEKLY:'weekly',MONTHLY:'monthly',YEARLY:'yearly'})[r.FREQ],interval:Number(r.INTERVAL||1),end:r.COUNT?'count':r.UNTIL?'date':'never'};if(!rule.freq)throw Error('Unsupported recurrence rule');if(r.COUNT)rule.count=Number(r.COUNT);if(r.UNTIL)rule.until=parseDt(r.UNTIL).date;
 if(r.BYDAY){const dayMap=['SU','MO','TU','WE','TH','FR','SA'];if(r.FREQ==='WEEKLY'&&r.BYDAY.split(',').every(x=>dayMap.includes(x))){rule.freq='custom';rule.unit='week';rule.days=r.BYDAY.split(',').map(x=>dayMap.indexOf(x))}else throw Error('Unsupported BYDAY pattern')}
 if(r.BYMONTHDAY&&Number(r.BYMONTHDAY)!==dateFrom(start).getUTCDate())throw Error('Unsupported BYMONTHDAY');
 return rule;}
 for(const line of lines){if(line==='BEGIN:VEVENT'){obj={};continue}if(line==='END:VEVENT'&&obj){try{if(obj['RECURRENCE-ID'])throw Error('Detached recurrence exception');if(!obj.DTSTART)throw Error('Missing DTSTART');const st=parseDt(obj.DTSTART.v,obj.DTSTART.p),en=obj.DTEND?parseDt(obj.DTEND.v,obj.DTEND.p):st;const e=makeEvent(st.date,calendarId,{title:unesc(obj.SUMMARY?.v||'Untitled').slice(0,240),startTime:st.time,endTime:obj.DTEND?en.time:time(mins(st.time)+60),endDate:st.allDay&&obj.DTEND?addDays(en.date,-1):en.date,allDay:st.allDay,location:unesc(obj.LOCATION?.v).slice(0,240),description:unesc(obj.DESCRIPTION?.v).slice(0,2000),repeat:parseRule(obj.RRULE?.v,st.date),icsUid:obj.UID?.v||''});
 if(obj.EXDATE)e.excluded=obj.EXDATE.v.split(',').map(x=>parseDt(x,obj.EXDATE.p).date);
 if(duration(e)<=0)throw Error('Invalid duration');events.push(e)}catch(err){warnings.push((obj.SUMMARY?.v||'Event')+': '+err.message)}obj=null;continue}if(!obj)continue;const idx=line.indexOf(':');if(idx<0)continue;const [name,...params]=line.slice(0,idx).split(';');obj[name]={v:line.slice(idx+1),p:params.join(';')}}
 return {events,warnings};
}
export function toICS(events){const esc=s=>String(s??'').replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;'),compact=s=>s.replaceAll('-',''),dt=(d,t)=>compact(d)+'T'+t.replace(':','')+'00';const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//My Schedule//EN','CALSCALE:GREGORIAN'];
 for(const e of events.filter(x=>!x.deletedAt)){lines.push('BEGIN:VEVENT','UID:'+esc(e.icsUid||e.id)+'@myschedule','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,''));
 if(e.allDay)lines.push('DTSTART;VALUE=DATE:'+compact(e.startDate),'DTEND;VALUE=DATE:'+compact(addDays(e.endDate,1)));else lines.push('DTSTART;TZID=Asia/Jakarta:'+dt(e.startDate,e.startTime),'DTEND;TZID=Asia/Jakarta:'+dt(e.endDate,e.endTime));
 lines.push('SUMMARY:'+esc(e.title),'LOCATION:'+esc(e.location),'DESCRIPTION:'+esc(e.description));const r=e.repeat;
 if(r?.freq&&r.freq!=='never'){const f=r.freq==='custom'?({day:'DAILY',week:'WEEKLY',month:'MONTHLY',year:'YEARLY'})[r.unit]:(r.freq==='weekday'?'WEEKLY':r.freq.toUpperCase());let rule='FREQ='+f+';INTERVAL='+Number(r.interval||1);if(r.freq==='weekday')rule+=';BYDAY=MO,TU,WE,TH,FR';if(r.freq==='custom'&&r.unit==='week'&&r.days?.length)rule+=';BYDAY='+r.days.map(i=>['SU','MO','TU','WE','TH','FR','SA'][i]).join(',');if(r.monthlyMode==='weekday'&&f==='MONTHLY')rule+=';BYDAY='+(Math.floor((dateFrom(e.startDate).getUTCDate()-1)/7)+1)+['SU','MO','TU','WE','TH','FR','SA'][weekday(e.startDate)];if(r.end==='count')rule+=';COUNT='+Number(r.count);if(r.end==='date')rule+=';UNTIL='+compact(r.until)+(e.allDay?'':'T165959Z');lines.push('RRULE:'+rule)}
 if(e.excluded?.length)lines.push((e.allDay?'EXDATE;VALUE=DATE:':'EXDATE;TZID=Asia/Jakarta:')+e.excluded.map(d=>e.allDay?compact(d):dt(d,e.startTime)).join(','));lines.push('END:VEVENT')}
 lines.push('END:VCALENDAR');return lines.join('\r\n')+'\r\n';
}

// All stored appointments are Asia/Jakarta civil time. Convert only the view;
// date-only holidays, birthdays and deadlines retain their date worldwide.
export const deviceZone=()=>{const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Jakarta';return ['Asia/Bangkok','Asia/Pontianak'].includes(zone)?'Asia/Jakarta':zone};
export function zoneParts(instant,zone){
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(instant));
 const obj=Object.fromEntries(parts.map(p=>[p.type,p.value]));
 return {date:obj.year+'-'+obj.month+'-'+obj.day,time:obj.hour+':'+obj.minute};
}
export const todayIn=zone=>zoneParts(Date.now(),zone).date;
export const wibToZone=(date,t,zone)=>zoneParts((minuteKey(date,t)-420)*60000,zone);
export function zoneToWib(date,t,zone){
 const target=minuteKey(date,t);let utc=target;
 for(let i=0;i<6;i++){const p=zoneParts(utc*60000,zone),delta=target-minuteKey(p.date,p.time);if(delta===0)return {date:keyDate(utc+420),time:keyTime(utc+420)};utc+=delta}
 // A DST spring-forward gap is not a valid local clock time.
 throw Error('This local time does not exist due to a daylight-saving change.');
}
export function forZone(e,zone){
 if(e.allDay||zone==='Asia/Jakarta')return e;
 const a=wibToZone(e.startDate,e.startTime,zone),b=wibToZone(e.endDate,e.endTime,zone);
 return {...e,startDate:a.date,startTime:a.time,endDate:b.date,endTime:b.time,_stored:e};
}
export const storedEvent=e=>e?._stored||e;
export const HOLIDAY_SOURCE='https://setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2027';
export const HOLIDAYS_2027=[
 ['2027-01-01','Tahun Baru Masehi'],['2027-01-05','Isra Mikraj'],['2027-02-06','Tahun Baru Imlek'],['2027-03-08','Nyepi'],['2027-03-10','Idulfitri'],['2027-03-11','Idulfitri'],['2027-03-26','Wafat Yesus Kristus'],['2027-03-28','Paskah'],['2027-05-01','Hari Buruh'],['2027-05-06','Kenaikan Yesus Kristus'],['2027-05-17','Iduladha'],['2027-05-20','Waisak'],['2027-06-01','Hari Lahir Pancasila'],['2027-06-06','Tahun Baru Islam'],['2027-08-15','Maulid Nabi'],['2027-08-17','Hari Kemerdekaan'],['2027-12-25','Natal'],['2027-12-26','Isra Mikraj']
];
export function officialHolidayEvents(){return HOLIDAYS_2027.map(([date,title],i)=>makeEvent(date,'holidays',{id:'d0262027-0000-4000-8000-'+String(i+1).padStart(12,'0'),title,allDay:true,reminder:0,officialSource:HOLIDAY_SOURCE,description:'SKB 3 Menteri Indonesia 2027'}))}

// Pure booking preview rules; production repeats these checks in PostgreSQL.
export const BOOK_TYPES=[['Bimbingan Skripsi',30],['Konsultasi Akademik',30],['Seminar',60],['Ujian',120]];
export function bookingSlots(day,purpose,now,intervals=[],holiday=false){
 const dur=BOOK_TYPES.find(([p])=>p===purpose)?.[1];if(!dur||!validDate(day))return [];
 const start=420,end=dur===30?960:1260,k=minuteKey(now.date,now.time),allowedDay=day>=now.date&&day<=addDays(now.date,30)&&(dur!==30||weekday(day)>0&&weekday(day)<6&&!holiday);
 return Array.from({length:(end-start-dur)/30+1},(_,i)=>{const m=start+i*30,a=minuteKey(day,time(m)),b=a+dur;return {time:time(m),available:allowedDay&&a>=k+60&&!intervals.some(([x,y])=>x<b&&y>a)}});
}

export function monthLanes(events,dates){
 const pool=events.map(e=>({e,cols:dates.map((d,j)=>visibleOn(e,d)?j:-1).filter(j=>j>=0)})).filter(x=>x.cols.length).sort((a,b)=>Number(b.cols.length>1)-Number(a.cols.length>1)||a.cols[0]-b.cols[0]||compareAgendaEvents(a.e,b.e,dates[a.cols[0]])),lanes=[];
 for(const x of pool){let n=lanes.findIndex(mask=>x.cols.every(j=>!mask[j]));if(n<0){n=lanes.length;lanes.push(Array(dates.length).fill(false))}x.lane=n;x.cols.forEach(j=>lanes[n][j]=true)}
 return {pool,lanes};
}


// v1.4.4a: week-spanning events need common lanes; ordinary events do not.
// Reserve a span lane only for a date actually crossed by a displayed span.
// Ordinary events are a chronological, independently sized stack in that date.
export function monthWeekLayout(events,dates,cap=Infinity){
 const {pool}=monthLanes(events,dates);
 const spans=pool.filter(x=>x.cols.length>1&&x.lane<cap);
 const days=dates.map((date,j)=>{
  const occupied=spans.filter(x=>x.cols.includes(j));
  const spanRows=occupied.reduce((n,x)=>Math.max(n,x.lane+1),0);
  const local=pool.filter(x=>x.cols.length===1&&x.cols[0]===j).map(x=>x.e);
  const singles=local.slice(0,Math.max(0,cap-spanRows));
  const hidden=pool.filter(x=>x.cols.includes(j)).length-occupied.length-singles.length;
  return {date,spanRows,singles,hidden};
 });
 return {spans,days};
}

// VK Schedule v1.4.1: stable chronological order including duration ties.
export function compareEvents(a,b){
 return a.startDate.localeCompare(b.startDate)||Number(b.allDay)-Number(a.allDay)||eventStartKey(a)-eventStartKey(b)||eventEndKey(a)-eventEndKey(b)||String(a.title||'').localeCompare(String(b.title||''))||String(a.key||a.id||'').localeCompare(String(b.key||b.id||''));
}
export function compareAgendaEvents(a,b,day){
 const midnight=minuteKey(day,'00:00');
 return Number(b.allDay)-Number(a.allDay)||Math.max(midnight,eventStartKey(a))-Math.max(midnight,eventStartKey(b))||eventEndKey(a)-eventEndKey(b)||compareEvents(a,b);
}
// Start at 07:00, retain every existing off-grid time without rounding.
export function quarterHourChoices(value='07:00'){
 const values=Array.from({length:96},(_,i)=>time(i*15));
 if(/^([01]\d|2[0-3]):[0-5]\d$/.test(value)&&!values.includes(value))values.push(value);
 return values.sort((a,b)=>mins(a)-mins(b));
}
export function densityScale(density){
 return ({Dense:.48,Compact:.65,Comfortable:.8,Expanded:1})[density]||.48;
}
export function menuPlacement(x,y,w,h,vw,vh,margin=6){
 const left=Math.max(margin,Math.min(vw-w-margin,x+w+margin<=vw?x+margin:x-w-margin));
 const top=Math.max(margin,Math.min(vh-h-margin,y+h+margin<=vh?y+margin:y-h-margin));
 return {left,top};
}
export function studentPathToken(path=''){
 const part=String(path||'').split('/').filter(Boolean).at(-1)||'';
 if(/^(kautsar|kuni)-[A-Z0-9]{4}$/.test(part))return part;
 const m=part.match(/^(kautsar|kuni)([a-z0-9]{2})$/i);
 return m?(m[1].toLowerCase()==='kautsar'?'Kautsar':'Kuni')+m[2].toUpperCase():((/^\/[A-Za-z0-9][A-Za-z0-9-]{2,38}[A-Za-z0-9]\/?$/.test(path)&&!['vk-schedule','index','404','schedule','app','login','signin','signout','settings','admin','api','assets','robots','manifest','about','calendar','access','health','favicon','core','config','session','style','import','xlsx','student-kautsar','student-kuni','cname'].includes(part.toLowerCase()))?part:undefined);
}

// Export periods are inclusive local calendar dates; All events keeps master records.
export const HOLIDAY_COLOR='#087F5B';
export function calendarColor(c){return c?.id==='holidays'&&(!c.color||['#059669','#10b981'].includes(c.color.toLowerCase()))?HOLIDAY_COLOR:(/^#[a-f0-9]{6}$/i.test(c?.color||'')?c.color:'#64748b')}
export function monthRangeLabel(a,b){
 const am=a.slice(0,7),bm=b.slice(0,7);
 if(am===bm)return monthLabel(a);
 if(a.slice(0,4)===b.slice(0,4))return MONTHS[dateFrom(a).getUTCMonth()]+' – '+monthLabel(b);
 return monthLabel(a)+' – '+monthLabel(b);
}
export function exportPeriod(mode,{year,month,from,to}={}){
 if(mode==='all')return {mode,from:null,to:null,label:'All events',file:'All_Events'};
 if(mode==='month'||mode==='year'){
   if(!/^\d{4}$/.test(String(year))||Number(year)<1900||Number(year)>2199)throw Error('Choose a valid year.');
   if(mode==='month'){
     if(!/^(0[1-9]|1[0-2])$/.test(String(month)))throw Error('Choose a month.');
     from=year+'-'+month+'-01';to=monthEnd(from);
   }else{from=year+'-01-01';to=year+'-12-31'}
 }else if(mode!=='range')throw Error('Choose an export period.');
 if(!validDate(from)||!validDate(to)||from>to||from<'1900-01-01'||to>'2199-12-31')throw Error('Choose a valid start and end date.');
 if(dayDiff(from,to)>3660)throw Error('Choose a range of at most 10 years, or use All events.');
 return {mode,from,to,label:mode==='year'?String(year):mode==='month'?monthLabel(from):from+' – '+to,file:mode==='year'?String(year):mode==='month'?from.slice(0,7):from+'_to_'+to};
}
export function exportMonths(period){
 if(!period.from)return [];
 const out=[];for(let m=monthStart(period.from);m<=period.to;m=addMonths(m,1))out.push(m);
 return out;
}
export function exportOccurrences(events,period,zone='Asia/Jakarta'){
 if(!period.from)return events.filter(e=>!e.deletedAt).slice().sort(compareEvents);
 const out=[];
 for(const e of events){
   for(const occ of occurrences(e,addDays(period.from,-2),addDays(period.to,2))){
     const local=forZone(occ,zone);
     if(local.startDate<=period.to&&local.endDate>=period.from&&(local.allDay||eventEndKey(local)>minuteKey(period.from,'00:00')))out.push(local);
     if(out.length>100000)throw Error('Too many occurrences. Export a shorter period or All events.');
   }
 }
 return out.sort(compareEvents);
}
export function exportICS(events,period,zone='Asia/Jakarta'){
 if(!period.from)return toICS(events);
 // Calendar ranges select occurrences by the display timezone, but ICS stores original WIB instants.
 return toICS(exportOccurrences(events,period,zone).map(e=>{const original=storedEvent(e);return {...original,id:original.key||original.id+'@'+original.startDate,icsUid:'',repeat:{freq:'never'},excluded:[]}}));
}

export const REMINDER_VALUES=[0,5,10,15,20,30,45,60,120,1440,2880,10080];
export const purposeLabel=v=>({'Bimbingan Skripsi':'Bimbingan','Konsultasi Akademik':'Konsultasi'})[v]||v;
export function calendarVisibility(c){return c?.student_visibility||(c?.owner==='shared'?(c.id==='holidays'?'public':'private'):'busy')}
export function calendarDuration(c){return Math.max(10,Math.min(180,Number(c?.default_duration)||60))}
export function calendarReminder(c){return c?.default_reminder==null?10:Number(c.default_reminder)}
export function visibleCalendarDefs(calendars,owner){return calendars.filter(c=>c.owner==='shared'&&calendarVisibility(c)==='public'||c.owner===owner&&['category','full'].includes(calendarVisibility(c))).map(c=>({id:c.id==='holidays'?'holidays':'visible-'+c.id,name:c.name,color:calendarColor(c),owner:'shared'}))}
export function studentProjection(events,calendars,owner,from,to,requests=[],showNames=true){
 const cs=calendars.filter(c=>c.owner===owner&&calendarVisibility(c)==='busy');
 const busy=busyOnly(events,cs,owner,from,to);
 const defs=visibleCalendarDefs(calendars,owner);
 const approved=new Map(requests.filter(r=>r.status==='approved').map(r=>[r.event_id,r]));
 const detail=expand(events.filter(e=>defs.some(c=>c.id===(e.calendarId==='holidays'?'holidays':'visible-'+e.calendarId))&&(!approved.has(e.id)||approved.get(e.id).owner===owner&&calendars.find(c=>c.id===e.calendarId)?.owner===owner)),from,to).map((e,i)=>{
 const c=calendars.find(c=>c.id===e.calendarId),mode=calendarVisibility(c),r=approved.get(e.seriesId||e.id)||approved.get(e.id),full=['full','public'].includes(mode)&&!r;
 return {id:'visible-'+i,key:'visible-'+i,calendarId:c.id==='holidays'?'holidays':'visible-'+c.id,title:mode==='category'?c.name:r?purposeLabel(r.purpose)+(showNames?' — '+r.student_name:''):e.title,startDate:e.startDate,endDate:e.endDate,startTime:e.startTime,endTime:e.endTime,allDay:e.allDay,location:full?e.location:'',description:full?e.description:'',readonly:true};
 });return [...busy,...detail].sort(compareEvents)
}

// v1.4.4: a separate scale per device class and stable ordering of visible calendar IDs.
export const INTERFACE_SCALES=[80,85,90,95,100,105,110,125];
export function interfaceScale(value,mobile=false){const n=Number(value);return (INTERFACE_SCALES.includes(n)?n:(mobile?100:90))/100}
export function orderedStudentCalendars(defs,order=[]){
 const unique=[...new Map(defs.filter(c=>c.id!=='booking-approved'&&c.id!=='booking-pending').map(c=>[c.id,c])).values()];
 const ranks=new Map(order.map((id,i)=>[id,i]));
 return unique.sort((a,b)=>(ranks.get(a.id)??999999)-(ranks.get(b.id)??999999));
}
export function approvalDestination(calendars,owner,purpose,prefs={}){
 const guidance=BOOK_TYPES.find(([p])=>p===purpose)?.[1]===30;
 const field=guidance?'approval_guidance':'approval_exam',cs=calendars.filter(c=>c.owner===owner&&c.kind==='personal'&&c.id!==owner+'-students');
 if(Object.hasOwn(prefs,field))return cs.find(c=>c.id===prefs[field])||null;
 return cs.find(c=>guidance?c.name.trim().toLowerCase()==='bimbingan':c.name.trim().toLowerCase().replace(/[\s–—-]+/g,'')==='seminarujian')||null;
}

// v1.4.5: independent color presets, no effect on sub-calendar colors.
export const COLOR_COMBINATIONS=['Monochrome','Dual Tone','Executive','Minimalist'];
export function themeColors(theme,combination='Monochrome'){
 const p=PALETTES.find(x=>x[0]===theme)||PALETTES[0];
 const [name,primary,dark]=p;
 const mode=COLOR_COMBINATIONS.includes(combination)?combination:'Monochrome';
 return {theme:name,combination:mode,primary,top:mode==='Executive'?primary:dark,side:mode==='Dual Tone'?primary:mode==='Minimalist'?'#f5f6f8':dark,...(name==='Alabaster White'?{appearance:'Light',bg:'#ffffff'}:{})};
}
export function normalizeClock(value,fallback='07:00'){
 const m=String(value??'').match(/^([01]?\d|2[0-3]):([0-5]\d)(?::[0-5]\d(?:\.\d+)?)?$/);
 return m?m[1].padStart(2,'0')+':'+m[2]:fallback;
}
export function todoByPeriod(tasks,today,period='upcoming',date=null){
 return tasks.filter(t=>date?t.due===date:period==='past'?!!t.due&&t.due<today:!t.due||t.due>=today).slice().sort((a,b)=>Number(!!a.done)-Number(!!b.done)||(a.due||'9999').localeCompare(b.due||'9999'));
}
export function cleanupCutoff(period,today,custom=''){
 if(period==='custom')return validDate(custom)&&custom<=today?custom:null;
 const m=addMonths(today,-({6:6,12:12,24:24}[period]||6));
 return m.slice(0,7)+'-'+String(Math.min(Number(today.slice(8,10)),Number(monthEnd(m).slice(8,10)))).padStart(2,'0');
}
// Conservative demo implementation mirrors safe cleanup behavior; ongoing series are never truncated.
export function finishedBefore(e,cutoff){
 if(e.deletedAt||!validDate(e.endDate)||e.endDate>=cutoff)return false;
 const r=e.repeat||{freq:'never'};
 if(r.freq==='never')return true;
 const span=dayDiff(e.startDate,e.endDate);
 if(r.end==='date')return addDays(r.until,span)<cutoff;
 if(r.end==='count')return occurrences({...e,excluded:[]},e.startDate,addDays(cutoff,-1),true).filter(x=>x.endDate<cutoff).length>=Number(r.count||1);
 return false;
}
