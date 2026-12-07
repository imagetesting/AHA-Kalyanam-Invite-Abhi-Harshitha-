const venues = {
  "raaga": {
    "name": "Raaga Convention",
    "area": "Janwada, Hyderabad",
    "address": "Survey No. 756, Shankarpalli Road, Janwada, Hyderabad",
    "url": "https://g.co/kgs/g7Tf7qT"
  },
  "aparna": {
    "name": "Aparna One",
    "area": "Shaikpet, Hyderabad",
    "address": "Shaikpet, Hyderabad, Telangana",
    "url": "https://www.google.com/maps/search/?api=1&query=Aparna+One+Shaikpet+Hyderabad&query_place_id=ChIJXfW5k7qWyzsRjDfbGhU59x8"
  },
  "veera": {
    "name": "Veera Convention",
    "area": "Kakinada",
    "address": "Kakinada, Andhra Pradesh",
    "url": "https://www.google.com/maps/search/?api=1&query=Veera+Convention+Kakinada+Andhra+Pradesh"
  },
  "savaaya": {
    "name": "Savaaya Convention",
    "area": "Gandipet, Hyderabad",
    "address": "Survey Nos. 46 & 47, Osman Sagar Road, Gandipet, Hyderabad",
    "url": "https://maps.app.goo.gl/5vgPvDg4QegUeUC97"
  }
};
const events=[
{title:'Sangeeth',date:'13th December',start:'20261213',end:'20261214',time:'19:30',timing:'7:30 PM onwards',venue:'raaga',art:0},
{title:'Pellikoduku',date:'19th December',start:'20261219',end:'20261220',time:'11:30',timing:'11:30 AM followed by lunch',venue:'aparna',art:1},
{title:'Sundowner',date:'20th December',start:'20261220',end:'20261221',venue:'aparna',art:2},
{title:'Pre-wedding Reception',date:'23rd December',start:'20261223',end:'20261224',timing:'7:30 PM onwards',time:'19:30',venue:'veera',art:5},
{title:'The Wedding!',date:'23rd December',start:'20261223',end:'20261224',time:'03:18',timing:'3:18 AM',venue:'veera',art:3},
{title:'Vratham',date:'26th December',start:'20261226',end:'20261227',time:'08:00',timing:'8:00 AM followed by lunch',venue:'aparna',art:4},
{title:'Reception',date:'27th December',start:'20261227',end:'20261228',time:'19:30',timing:'7:30 PM onwards',venue:'savaaya',art:5}];
const art={
music:'<g transform="translate(80 61) rotate(-23)"><ellipse cx="0" cy="23" rx="22" ry="28" fill="#b87b64" stroke="#8b5f46" stroke-width="2"/><ellipse cx="0" cy="23" rx="15" ry="21" fill="#e4c687" stroke="#b18d54"/><path d="M-4 4V-42H4V4Z" fill="#8b6253"/><path d="M0-40V44" stroke="#f8ebc6" stroke-width="1.4"/><circle cx="0" cy="-45" r="7" fill="#bc9959"/></g><g fill="#b68b4a"><path d="M115 28v29a7 6 0 1 1-4-5V24l16-4v7Z"/><path d="M40 20v22a6 5 0 1 1-3-4V16l13-3v6Z"/></g>',
lamp:'<g transform="translate(80 69)"><path d="M-45 3Q0 62 45 3Z" fill="#af8250" stroke="#835c38" stroke-width="1.5"/><ellipse rx="45" ry="9" cy="3" fill="#d6b177"/><path d="M0 5C-19-12-2-21 0-47C21-25 20-8 0 5Z" fill="#d79b47"/><path d="M0 4C-5-8 2-16 4-24C9-11 10-4 0 4Z" fill="#fff0ac"/><path d="M-29 17Q0 30 29 17" stroke="#e8cf91" fill="none"/><use href="#lotus" transform="translate(-50 34) scale(.36)"/><use href="#lotus" transform="translate(50 34) scale(.36)"/></g>',
sun:'<circle cx="80" cy="51" r="29" fill="#d8ad63"/><g stroke="#b58c4b" stroke-width="1.4"><path d="M80 8V18M80 84V94M37 51H47M113 51H123M50 21 57 28M110 21 103 28M50 81 57 74M110 81 103 74"/></g><g transform="translate(80 100)"><use href="#lotus" transform="translate(-32 0) scale(.55)"/><use href="#lotus" transform="translate(32 0) scale(.55)"/><use href="#lotus" transform="scale(.8)"/></g>',
wedding:'<g stroke="#ae8b54" stroke-width="2" fill="none"><path d="M30 109V42Q80-8 130 42V109M39 108V47Q80 7 121 47V108M23 109H137"/><path d="M29 47Q54 66 80 47Q106 66 131 47" stroke="#b77b7c" stroke-width="4" stroke-dasharray="3 6"/></g><use href="#lotus" transform="translate(80 95) scale(.7)"/><g fill="#c8a266"><circle cx="80" cy="19" r="4"/><circle cx="34" cy="40" r="4"/><circle cx="126" cy="40" r="4"/></g>',
kalash:'<g transform="translate(80 65)"><path d="M-12-9Q-40-23-27-47Q-8-36 0-13Q8-36 27-47Q40-23 12-9" fill="#66876b"/><path d="M0-8Q-19-29 0-48Q19-29 0-8" fill="#7e9b72"/><ellipse cy="-9" rx="13" ry="17" fill="#a2784e"/><path d="M-21 0H21L15 9Q45 25 28 47Q0 62-28 47Q-45 25-15 9Z" fill="#c1a16b" stroke="#8f714a" stroke-width="1.5"/><path d="M-31 30Q0 43 31 30M-28 42Q0 52 28 42" fill="none" stroke="#f4dea5" stroke-width="2"/><circle cy="27" r="7" fill="#a97265"/></g>',
reception:'<g transform="translate(80 67)"><g transform="translate(-28 6) rotate(-16)"><path d="M-16-40H16L13-8Q0 9-13-8Z" fill="#c5d0ae" stroke="#9c8657" stroke-width="1.7"/><path d="M0-1V32M-13 32H13" fill="none" stroke="#9c8657" stroke-width="2"/><path d="M-13-19H13L10-8Q0 5-10-8Z" fill="#d8b878"/></g><g transform="translate(28 6) rotate(16)"><path d="M-16-40H16L13-8Q0 9-13-8Z" fill="#c5d0ae" stroke="#9c8657" stroke-width="1.7"/><path d="M0-1V32M-13 32H13" fill="none" stroke="#9c8657" stroke-width="2"/><path d="M-13-19H13L10-8Q0 5-10-8Z" fill="#d8b878"/></g><path d="M0-49v14m-7-7H7" stroke="#c4a15f" stroke-width="1.5"/></g>'};
const list=document.getElementById('event-list');
function directionsUrl(venue) {
  const destination = encodeURIComponent(venue.name + ', ' + venue.address + ', India');
  const placeId = new URL(venue.url).searchParams.get('query_place_id');
  return 'https://www.google.com/maps/dir/?api=1&destination=' + destination + (placeId ? '&destination_place_id=' + encodeURIComponent(placeId) : '');
}
events.forEach((e,i)=>{
  const card=document.createElement('article');
  card.className='event-card reveal'+(e.pending?' event-pending':'');
  const dateLabel=e.date?e.date.replace(' December','').replace(/(\d+)(st|nd|rd|th)/g,'$1<sup>$2</sup>'):'Date to be announced';
  card.innerHTML='<div class="royal-card-frame" aria-hidden="true"></div><div class="royal-card-content"><div class="painted-event art-'+e.art+'" aria-hidden="true"></div><h3>'+e.title+'</h3><div class="pearl-date-rule" aria-hidden="true"><i></i><i></i><i></i></div><p class="event-date"><span class="event-day">'+dateLabel+'</span>'+(e.date?'<span class="event-month">December 2026</span>':'')+'</p>'+(e.timing?'<p class="event-time">'+e.timing+'</p>':'')+'</div>';
  const content=card.querySelector('.royal-card-content');
  const venue=venues[e.venue];
  if(venue){
    const location=document.createElement('div');
    location.className='event-location';
    const link=document.createElement('a');
    link.href=venue.url;
    link.target='_blank';
    link.rel='noopener';
    link.textContent=venue.name;
    const area=document.createElement('span');
    area.textContent=venue.area;
    location.append(link,area);
    content.append(location);
    const actions=document.createElement('div');
    actions.className='venue-actions';
    const directions=document.createElement('a');
    directions.className='directions-button';
    directions.href=directionsUrl(venue);
    directions.target='_blank';
    directions.rel='noopener';
    directions.textContent='Directions';
    directions.setAttribute('aria-label','Get directions to '+venue.name);
    const save=document.createElement('button');
    save.type='button';
    save.className='calendar-one';
    save.dataset.event=i;
    save.textContent='＋ Save date';
    actions.append(directions);
    if(e.start)actions.append(save);
    content.append(actions);
  } else {
    const pending=document.createElement('p');
    pending.className='event-location';
    pending.textContent='Venue to be announced';
    content.append(pending);
  }
  list.appendChild(card);
});
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal:not(.event-card)').forEach(e=>io.observe(e));
const cardObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>=.22){e.target.classList.add('visible');cardObserver.unobserve(e.target)}}),{threshold:.22});
document.querySelectorAll('.event-card').forEach(card=>{cardObserver.observe(card);card.addEventListener('focusin',()=>card.classList.add('visible'))});
const intro=document.getElementById('intro');document.body.classList.add('locked');
let opened=false;function openInvite(skip=false){if(opened)return;opened=true;document.body.classList.add('opened');intro.classList.add('opening');document.body.classList.remove('locked');if(!skip&&!matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<18;i++){const p=document.createElement('i');p.className='petal';p.style.left=Math.random()*100+'%';p.style.top=-15+'px';p.style.setProperty('--dx',(Math.random()*160-80)+'px');p.style.animationDuration=(1.1+Math.random()*1.3)+'s';p.style.animationDelay=Math.random()*.3+'s';intro.querySelector('.intro-petals').append(p)}}setTimeout(()=>{intro.classList.add('finished');intro.setAttribute('aria-hidden','true');intro.inert=true},skip?0:1400)}
const invitationMusic = document.getElementById('invitation-music');
document.getElementById('open').addEventListener('click', () => {
  invitationMusic.volume = 0.45;
  invitationMusic.play().catch(() => {});
  openInvite();
});
document.getElementById('skip').addEventListener('click',()=>openInvite(true));
if(location.hash&&location.hash!=='#home')openInvite(true);
const menu=document.getElementById('menu'),mb=document.getElementById('menu-button');function closeMenu(){menu.hidden=true;mb.setAttribute('aria-expanded','false');mb.setAttribute('aria-label','Open navigation')}mb.addEventListener('click',()=>{if(menu.hidden){menu.hidden=false;mb.setAttribute('aria-expanded','true');mb.setAttribute('aria-label','Close navigation')}else closeMenu()});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
function escapeICS(value){return String(value).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,')}
function downloadCalendar(selected){
  selected=selected.filter(e=>e.start);
  if(!selected.length)return;
  const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z/,'Z');
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//AHAKALYANAM//Save the Date//EN','CALSCALE:GREGORIAN'];
  selected.forEach(e=>{
    const venue=venues[e.venue];
    lines.push('BEGIN:VEVENT','UID:aha-'+e.start+'-'+e.title.toLowerCase().replace(/[^a-z]+/g,'-')+'@ahakalyanam','DTSTAMP:'+stamp);
    if(e.time)lines.push('DTSTART:'+new Date(eventTimeInIndia(e.start,e.time)).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z/,'Z'));
    else lines.push('DTSTART;VALUE=DATE:'+e.start,'DTEND;VALUE=DATE:'+e.end);
    lines.push('SUMMARY:'+escapeICS('Abhi & Harshitha - '+e.title),'LOCATION:'+escapeICS(venue.name+', '+venue.address),'DESCRIPTION:'+escapeICS((e.timing?e.timing+'. ':'')+'#AHAKALYANAM'),'URL:'+directionsUrl(venue),'END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  const url=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=selected.length===1?'AHAKALYANAM-'+selected[0].start+'.ics':'AHAKALYANAM-Save-the-Dates.ics';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
document.getElementById('calendar').addEventListener('click',()=>downloadCalendar(events));list.addEventListener('click',e=>{const b=e.target.closest('[data-event]');if(b)downloadCalendar([events[Number(b.dataset.event)]])});
function eventTimeInIndia(date,time='00:00') {
  const isoDate = date.slice(0, 4) + '-' + date.slice(4, 6) + '-' + date.slice(6);
  return Date.parse(isoDate + 'T' + time + ':00+05:30');
}
const schedule = events.filter(event=>event.start).map(event => ({
  ...event,
  startsAt: eventTimeInIndia(event.start,event.time),
  endsAt: eventTimeInIndia(event.end)
})).sort((a,b)=>a.startsAt-b.startsAt);
const timer = document.querySelector('#countdown .timer');
const panel = document.querySelector('#countdown .time-panel');
const heading = document.querySelector('#countdown h2');
const note = document.getElementById('countnote');
const digits = ['days', 'hours', 'minutes', 'seconds'].map(id => document.getElementById(id));
let phase;

function tick() {
  const now = Date.now();
  const event = schedule.find(item => now < item.endsAt);
  if (!event) {
    if (phase !== 'finished') {
      heading.textContent = 'Thank you for celebrating with us!';
      panel.style.display = 'none';
      document.querySelector('#countdown .eyebrow').textContent = 'With love and gratitude';
      phase = 'finished';
    }
    return;
  }
  const underway = now >= event.startsAt;
  const nextPhase = event.start + (underway ? '-today' : '-upcoming');
  if (phase !== nextPhase) {
    const name = document.createElement('i');
    name.textContent = event.title;
    heading.replaceChildren(underway ? 'Celebrating today' : 'Counting down to', document.createElement('br'), name);
    note.textContent = event.date + ' ' + event.start.slice(0, 4) + (event.timing ? ' · ' + event.timing : '') + (underway ? ' · Time left today' : '');
    timer.setAttribute('aria-label', (underway ? 'Time remaining today for ' : 'Time until ') + event.title);
    phase = nextPhase;
  }
  const seconds = Math.ceil(((underway ? event.endsAt : event.startsAt) - now) / 1000);
  const values = [Math.floor(seconds / 86400), Math.floor(seconds % 86400 / 3600), Math.floor(seconds % 3600 / 60), seconds % 60];
  digits.forEach((digit, i) => { digit.textContent = String(values[i]).padStart(2, '0'); });
}
tick();
setInterval(tick, 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
window.addEventListener('pageshow', tick);

// Gentle, silent fireworks: only render while the countdown is visible.
(()=>{
 const canvas=document.getElementById('fireworks');
 const ctx=canvas.getContext('2d');
 const section=document.getElementById('countdown');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!ctx)return;
 let w=0,h=0,dpr=1,frame=0,active=false,last=0,next=0,sparks=[],rockets=[];
 const colors=['#f5d58a','#ffe5b7','#e4b6b3','#94b6e4','#d8b56a'];
 function resize(){dpr=Math.min(devicePixelRatio||1,2);w=section.clientWidth;h=section.clientHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
 function burst(x,y){
  const palette=colors[Math.floor(Math.random()*colors.length)],n=52+Math.floor(Math.random()*25);
  for(let i=0;i<n;i++){const angle=i/n*Math.PI*2+Math.random()*.07,speed=2.0+Math.random()*3.7; sparks.push({x,y,px:x,py:y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:1,decay:.009+Math.random()*.009,color:palette,size:.75+Math.random()*1.3})}
 }
 function launch(){const side=Math.random()<.5;const x=w*(side?.10+Math.random()*.24:.66+Math.random()*.24);rockets.push({x:x+(.5-Math.random())*35,y:h*.92,tx:x,ty:h*(.10+Math.random()*.28),v:0,trail:[]})}
 function draw(now){
  if(!active)return; const dt=Math.min(2,(now-last)/16.667||1);last=now;
  ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
  if(now>next){launch();next=now+800+Math.random()*1200}
  for(const r of rockets){
   r.trail.push([r.x,r.y]);if(r.trail.length>13)r.trail.shift();r.y-=Math.max(3.4,(r.y-r.ty)*.028)*dt;r.x+=(r.tx-r.x)*.06*dt;
   for(let j=1;j<r.trail.length;j++){ctx.strokeStyle='rgba(255,209,127,'+(j/r.trail.length*.55)+')';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(...r.trail[j-1]);ctx.lineTo(...r.trail[j]);ctx.stroke()}
   ctx.fillStyle='#f5d58a';ctx.beginPath();ctx.arc(r.x,r.y,1.7,0,Math.PI*2);ctx.fill();if(r.y<=r.ty){burst(r.x,r.y);r.done=true;}
  }
  rockets=rockets.filter(r=>!r.done);
  for(const p of sparks){p.px=p.x;p.py=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.021*dt;p.vx*=.986;p.vy*=.986;p.life-=p.decay*dt;if(p.life<=0)continue;ctx.globalAlpha=p.life*.8;ctx.strokeStyle=p.color;ctx.fillStyle=p.color;ctx.lineWidth=p.size;ctx.beginPath();ctx.moveTo(p.px,p.py);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.beginPath();ctx.arc(p.x,p.y,p.size*.65,0,Math.PI*2);ctx.fill()}
  sparks=sparks.filter(p=>p.life>0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';frame=requestAnimationFrame(draw)
 }
 function start(){if(active||reduced.matches)return;resize();active=true;last=performance.now();next=last+650;burst(w*.2,h*.22);burst(w*.81,h*.15);frame=requestAnimationFrame(draw)}
 function stop(){active=false;cancelAnimationFrame(frame);rockets=[];sparks=[];ctx.clearRect(0,0,w,h)}
 new IntersectionObserver(entries=>entries.forEach(e=>e.isIntersecting?start():stop()),{threshold:.14}).observe(section);
 new ResizeObserver(()=>{if(active)resize()}).observe(section);
 reduced.addEventListener('change',()=>{if(reduced.matches)stop()});
})();
