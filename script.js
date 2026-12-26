const S=SITE,$=q=>document.querySelector(q),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAGES={home:'Home',about:'About Us',team:'Our Team',events:'Events & Activities',upcoming:'Upcoming Events',startup:'Startup & Innovation',achievements:'Achievements',gallery:'Gallery',resources:'Resources',join:'Join E-Cell',contact:'Contact Us'};
const sec=(h,b)=>`<section><h2>${h}</h2>${b}</section>`,grid=(a,f)=>`<div class="grid">${a.map(f).join('')}</div>`;
const card=x=>`<article class="card"><h3>${x.title}</h3><p>${x.text}</p></article>`;
const nice=d=>d?new Date(d+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'}):'[Date]';
const event=e=>`<article class="card event"><h3>${e.title}</h3><p><b>${e.type}</b><br>${nice(e.date)}<br>${e.venue}</p><p>${e.note}</p></article>`;
const person=p=>`<article class="card${p.role==='President'?' news':''}">${p.photo?`<img class="ph" src="${p.photo}" alt="${p.name}" loading="lazy">`:'<div class="ph">Photo</div>'}<h3>${p.name}</h3><p>${p.role}</p></article>`;
const link=([n,u])=>u?`<a href="${u}" target="_blank" rel="noopener">${n}</a>`:`<span>${n}: [link] </span>`;
const stats=()=>sec('Our numbers',grid(S.stats,s=>`<div class="card stat"><b data-n="${s.value??''}">${s.value??'—'}</b>${s.label}${s.value===null?' (to be added)':''}</div>`));
const strip=()=>{const a=S.sponsors.map(s=>`<span>${s}</span>`).join('');return `<section><h2>Sponsors and partners</h2><div class="strip"><div>${a}<span class="copy" aria-hidden="true" style="display:contents">${a}</span></div></div></section>`};
const timeline=()=>sec('Our timeline',`<div id="line"><ol><div id="fill"></div>${S.events.filter(e=>e.date).sort((a,b)=>a.date.localeCompare(b.date)).map(e=>`<li><b>${nice(e.date)}</b><p>${e.title}</p></li>`).join('')}<li><b>NEC ’27</b><p>We are hiring</p></li></ol></div>`);
const V={
home:()=>`<div class="hero" ${S.banner?`style="background-image:linear-gradient(#0d0d0fd9,#0d0d0fd9),url('${S.banner}')"`:''}><canvas aria-hidden="true"></canvas><div><h1><span>Entrepreneurship Cell</span><span>Y. B. Patil Polytechnic</span></h1><p>Nurturing budding entrepreneurs in Akurdi, Pune, through workshops, competitions and student projects.</p><a class="btn" href="#join">Join E-Cell</a><a class="btn alt" href="#events">View events</a><div id="count"></div></div>${S.logo?`<img class="hlogo" src="${S.logo}" alt="">`:''}</div>`
+sec('Highlights',grid(S.events.filter(e=>e.date),event))+sec('Latest updates',grid(S.updates,u=>`<article class="card event news"><h3>${u}</h3></article>`))+stats()+strip(),
about:()=>sec('About E-Cell',"<p>E-Cell YBPP is the student entrepreneurship cell of Y. B. Patil Polytechnic. It brings together students who want to explore ideas, learn business skills and work in teams.</p>")
+sec('Vision and mission',grid([{title:'Vision',text:'To build a campus where students see themselves as problem solvers and job creators.'},{title:'Mission',text:'To give students exposure, mentoring and practice through workshops, competitions and projects.'}],card))
+sec('Objectives','<ul><li>Encourage entrepreneurial thinking.</li><li>Organise workshops, seminars and competitions.</li><li>Help students develop and present startup ideas.</li><li>Connect students with mentors and other E-Cells.</li></ul>'),
team:()=>sec('Faculty team',grid(S.faculty,person))+sec('Student team: Team Invictus',grid(S.students,person)),
events:()=>['Workshop','Seminar','Competition'].map(t=>sec(t+'s',grid(S.events.filter(e=>e.type===t),event))).join(''),
upcoming:()=>{const t=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'}),u=S.events.filter(e=>e.date>=t).sort((a,b)=>a.date.localeCompare(b.date));return sec('Upcoming events',u.length?grid(u,event):'<p>No upcoming events are announced yet. Please check back soon.</p>')},
startup:()=>sec('Startup and innovation',grid(S.startups,card)),
achievements:()=>sec('Achievements',grid(S.achievements,card)),
gallery:()=>sec('Gallery',grid(S.gallery,(g,i)=>`<button class="gal" data-i="${i}">${g.src?`<img class="ph" src="${g.src}" alt="" loading="lazy">`:'<div class="ph">Add photo</div>'}${g.caption}</button>`)),
resources:()=>sec('Resources',grid(S.resources,r=>`<div class="card"><h3>${r.title}</h3>${r.links.map(link).join('<br>')}</div>`)),
join:()=>sec('Join E-Cell',`<p>To join E-Cell or ask a question, call or email us.</p><div class="soc"><a href="tel:${S.contact.phone.replace(/\s/g,'')}">Call ${S.contact.phone}</a><a href="mailto:${S.contact.email}">${S.contact.email}</a></div>`),
contact:()=>sec('Contact us',`<p>${S.contact.address}</p>${S.contact.phone?`<p>For any queries, call: <a href="tel:${S.contact.phone.replace(/\s/g,'')}">${S.contact.phone}</a></p>`:''}<p>Email: ${S.contact.email.includes('@')?`<a href="mailto:${S.contact.email}">${S.contact.email}</a>`:S.contact.email}</p><div class="soc">${S.contact.social.map(link).join('')}</div>`)
};
$('#fav').href=S.logo;
$('.brand').innerHTML=(S.logo?`<img src="${S.logo}" alt="E-Cell logo">`:'')+'E-Cell YBPP';
$('nav').innerHTML=Object.entries(PAGES).map(([k,v])=>`<a href="#${k}">${({about:'About',team:'Team',events:'Events',startup:'Startups',reports:'Reports',contact:'Contact'})[k]||v}</a>`).join('');
$('footer').innerHTML=(S.logo?`<img src="${S.logo}" alt="E-Cell YBPP logo">`:'')+`<p><b>E-Cell, Y. B. Patil Polytechnic</b><br>Team Invictus<br>${S.contact.address}</p><div class="soc">${S.contact.social.map(link).join('')}</div>`;
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
let raf,timer;
function network(c){const x=c.getContext('2d');let w,h,p=[];
const size=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;p=Array.from({length:Math.min(70,w*h/16000|0)},()=>[Math.random()*w,Math.random()*h,Math.random()-.5,Math.random()-.5])};
size();let last=w;onresize=()=>{if(c.offsetWidth!==last){last=c.offsetWidth;size()}};
let prev=0;(function draw(now=0){const step=prev?Math.min(3,(now-prev)/16.7):1;prev=now;if(!still&&c.getBoundingClientRect().bottom<0){raf=requestAnimationFrame(draw);return}x.clearRect(0,0,w,h);p.forEach((a,i)=>{if(!still){a[0]+=a[2]*.5*step;a[1]+=a[3]*.5*step;if(a[0]<0||a[0]>w)a[2]*=-1;if(a[1]<0||a[1]>h)a[3]*=-1}x.fillStyle='#d50000';x.fillRect(a[0]-2,a[1]-2,4,4);for(const b of p.slice(i+1)){const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<130){x.strokeStyle=`rgba(230,20,20,${(1-d/130)*.45})`;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}}});if(!still)raf=requestAnimationFrame(draw)})()}
function countdown(){const el=$('#count');if(!el)return;
const n=S.events.filter(e=>e.date).map(e=>({...e,at:new Date(`${e.date}T${e.time||'00:00'}+05:30`)})).filter(e=>e.at>Date.now()).sort((a,b)=>a.at-b.at)[0];
if(!n){el.hidden=true;return}let s=(n.at-Date.now())/1000|0;
el.innerHTML=`<p style="width:100%;margin:0">Next: ${n.title}</p>`+[['days',86400],['hours',3600],['minutes',60],['seconds',1]].map(([l,u])=>{const v=s/u|0;s%=u;return `<div><b>${v}</b>${l}</div>`}).join('')}
const fill=()=>{const l=$('#line');if(!l)return;const r=l.getBoundingClientRect(),f=still?1:Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.6)));$('#fill').style.width=f*100+'%'};
addEventListener('scroll',fill,{passive:true});
function route(){const k=V[location.hash.slice(1)]?location.hash.slice(1):'home',m=$('main');
cancelAnimationFrame(raf);clearInterval(timer);onresize=null;m.style.animation='none';m.innerHTML=V[k]();m.offsetWidth;m.style.animation='';
document.title=PAGES[k]+' | E-Cell YBPP';document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false);scrollTo(0,0);
const c=$('canvas');if(c){network(c);countdown();timer=setInterval(countdown,1000)}fill();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const t=parseInt(e.target.dataset.n),plus=e.target.dataset.n.replace(/^\d+/,''),s=performance.now();if(still)return;(function up(now){const q=Math.min(1,(now-s)/1200);e.target.textContent=Math.round(t*q)+plus;if(q<1)requestAnimationFrame(up)})(s)}));
document.querySelectorAll('[data-n]').forEach(b=>b.dataset.n&&io.observe(b));effects()}

function effects(){if(still)return;
const h=$('.hero');if(h){h.insertAdjacentHTML('afterend',`<div class="strip ticker" aria-hidden="true"><div>${'<span>Ideate</span><span>Innovate</span><span>Build</span><span>Launch</span>'.repeat(4)}</div></div>`);
const x=h.querySelector('canvas');h.onpointermove=e=>{const r=h.getBoundingClientRect();h.style.backgroundImage=S.banner?h.style.backgroundImage:`radial-gradient(420px at ${e.clientX-r.left}px ${e.clientY-r.top}px,#d5000040,transparent)`;};}
const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{io.unobserve(e.target);e.target.style.opacity='';e.target.animate([{opacity:0,translate:'0 28px',scale:.98},{opacity:1,translate:'0 0',scale:1}],{duration:900,delay:Math.min(i,5)*80,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})}),{threshold:.1});
document.querySelectorAll('main h2,main .card,main .gal').forEach(el=>{el.style.opacity=0;io.observe(el)});
if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.card').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect(),a=(e.clientX-r.left)/r.width-.5,b=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${a*10}deg) rotateX(${-b*10}deg) translateY(-4px)`};c.onpointerleave=()=>c.style.transform=''})}
addEventListener('scroll',()=>{const d=$('.hero>div');if(d&&!still&&scrollY<innerHeight){d.style.translate=`0 ${scrollY*.3}px`;d.style.opacity=1-scrollY/innerHeight}},{passive:true});
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card,.gal');if(!c||still)return;const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')},{passive:true});
addEventListener('hashchange',route);route();
document.addEventListener('click',e=>{const b=e.target.closest('.gal');if(!b)return;const g=S.gallery[b.dataset.i];
$('dialog div').innerHTML=(g.src?`<img src="${g.src}" alt="${g.caption}">`:'<div class="ph">No photo yet</div>')+`<p>${g.caption} ${g.video?`<a href="${g.video}" target="_blank" rel="noopener">Watch video</a>`:''}</p>`;$('dialog').showModal()});
