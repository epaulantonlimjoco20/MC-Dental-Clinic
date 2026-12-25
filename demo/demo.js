const root=document.querySelector('#app');
if(location.pathname.startsWith('/demos/')) document.querySelector('#back').hidden=false;
const services=['Checkup','Cleaning','Whitening'];
const duration=[30,45,60];
const icons=[
'<path d="M12 5C6 1 2 5 4 11l2 8c1 4 3 2 4-2l2-4 2 4c1 4 3 6 4 2l2-8c2-6-2-10-8-6Z"/>',
'<path d="M4 6h11v5H4zm0 5 10 1 7 7M7 6V3m3 3V3m3 3V3"/>',
'<path d="M10 4q0 8-8 8 8 0 8 9 0-9 8-9-8 0-8-8Zm9-2v6m-3-3h6"/>'
];
const dates=[];
const today=new Date(Date.now()+8*3600000);
for(let i=1;dates.length<6;i++){
 const d=new Date(today.getUTCFullYear(),today.getUTCMonth(),today.getUTCDate()+i,12);if(d.getDay()!==0)dates.push(d);
}
const fmt=(i,opt)=>dates[i].toLocaleDateString('en-US',opt);
const dateText=i=>fmt(i,{weekday:'short',month:'short',day:'numeric'});
const clock=t=> (Math.floor(t/60)%12||12)+':'+String(t%60).padStart(2,'0')+(t>=720?' PM':' AM');
let service,day,slot,booking,view,message;
function reset(){service=1;day=0;slot=540;booking=null;view='select';message='';render()}
const field=(k,v)=>`<div class="row"><span>${k}</span><span>${v}</span></div>`;
const pressed=v=>'aria-pressed="'+v+'"';
function render(){
 const editing=view==='select', confirmed=booking?.status==='Confirmed';
 const title=editing?(booking?'Reschedule your visit':'Book your visit'):confirmed?'Your visit is confirmed':'Request received';
 const blocked=dates[day].getDay()%2?[600,870]:[630,900];
 const slots=[540,570,600,630,660,690,780,810,840,870,900,930];
 const mins=duration[service];
 const fits=t=>t+mins<=990&&!(t<720&&t+mins>720)&&!blocked.some(start=>t<start+30&&t+mins>start);
 if(!fits(slot))slot=slots.find(fits);
 root.innerHTML=`<div class="intro"><div class="kicker">Patient portal &nbsp; / &nbsp; Appointments</div><h1>${title}</h1><p>${editing?'Choose a service and an available time. All times are in Manila.':'This practice booking stays in the demo. No appointment was sent to a clinic.'}</p></div>
 <div class="cols"><section class="panel">${editing?`
 <h3>1 &nbsp; Select a service</h3><div class="grid services">${services.map((s,i)=>`<button data-service="${i}" ${pressed(service===i)}><svg viewBox="0 0 24 24" aria-hidden="true">${icons[i]}</svg>${s}<span>${duration[i]} min</span></button>`).join('')}</div>
 <h3 class="row"><span>2 &nbsp; Pick a day</span><span class="date">${fmt(day,{month:'long',year:'numeric'})}</span></h3>
 <div class="grid days">${dates.map((d,i)=>`<button data-day="${i}" aria-label="${dateText(i)}" ${pressed(i===day)}>${fmt(i,{weekday:'short'})}<strong>${d.getDate()}</strong>${fmt(i,{month:'short'})}</button>`).join('')}</div>
 <h3>3 &nbsp; Choose a start time</h3><div class="grid slots">${slots.map(t=>`<button data-slot="${t}" ${pressed(t===slot)} ${fits(t)?'':'disabled'}>${clock(t)}</button>`).join('')}</div>
 <p class="note">Crossed-out times overlap another visit or a break.</p>`:`
 <div class="confirmed"><div class="mark">✓</div><h2>${dateText(day)} · ${clock(slot)}</h2><p>${confirmed?'The clinic calendar now shows this visit as confirmed.':'Try the staff side of the booking process. Review this request and confirm the time.'}</p>
 ${confirmed?'<span class="pill">Confirmed · MC-1042</span>':'<button class="primary" data-do="approve">Confirm as clinic staff</button>'}</div>`}</section>
 <aside class="panel receipt" aria-live="polite"><h2>Visit summary</h2><div class="data">${field('Patient','Alex Santos')+field('Service',services[service])+field('Date',dateText(day))+field('Time',clock(slot)+' – '+clock(slot+mins))+field('Duration',mins+' min')}</div><div class="split"></div>
 ${editing?`<button class="primary" data-do="send">${booking?'Request new time':'Request appointment'} →</button>${booking?'<button class="wide" data-do="undo">Keep existing visit</button>':''}<p class="note">Sample patient only. No personal details needed.</p>`:`<button class="primary" data-do="edit">Reschedule</button><button class="wide" data-do="cancel">Cancel appointment</button>`}
 ${message?`<div class="notice" role="status">${message}</div>`:''}</aside></div>`;
}
root.onclick=e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const d=b.dataset;message='';
 if(d.service!=null)service=+d.service;
 if(d.day!=null)day=+d.day;
 if(d.slot!=null)slot=+d.slot;
 switch(d.do){
 case 'send':booking={service,day,slot,status:'Pending'};view='summary';break;
 case 'approve':booking.status='Confirmed';break;
 case 'edit':view='select';break;
 case 'undo':({service,day,slot}=booking);view='summary';break;
 case 'cancel':booking=null;view='select';message='Appointment cancelled. You can choose another time.';break;
 }
 render();
 if(d.do)window.scrollTo(0,0);
 else root.querySelector('[data-'+Object.keys(d)[0]+'="'+Object.values(d)[0]+'"]')?.focus({preventScroll:true});
};
document.querySelector('#reset').onclick=reset;reset();
