{
const $=id=>document.getElementById(id);

const projects=[
  {id:'zinlea',name:'Zinlea Health',short:'Zinlea',url:'zinlea.com',kind:'Private healthcare',
   desc:'A calm, clinical website for a clinician-led private healthcare company. It introduces Zinlea Night, overnight clinical advice for London members, and Zinlea Global, healthcare partnerships across Africa, under one reassuring brand.',
   points:['Live clock showing when Zinlea Night opens','Two services presented side by side under one brand','Clear paths to membership and partnership enquiries'],
   colors:['#151c38','#ffffff','#eef0f3']},
  {id:'vuma',name:'VUMA',short:'VUMA',url:'vumacollection.com',kind:'Luxury glassware',
   desc:'An understated luxury website for VUMA\'s hand-blown, lead-free crystal wine glasses. Wide landscape imagery, refined serif type and plenty of white space let the two glasses, Linyanti and Giraffa, speak for themselves.',
   points:['Gallery-like layout with generous white space','The collection presented as two hero products','Typography that feels like a luxury label'],
   colors:['#fbfaf8','#9e6537','#2b2b2b']},
  {id:'zsg',name:'Zambezi Strategy Group',short:'ZSG',url:'zambezistrategy.com',kind:'Strategy consultancy',
   desc:'An editorial website for a pan-African luxury brand strategy and market entry consultancy. Aerial Zambezi imagery, deep navy and a classical serif give it boardroom authority.',
   points:['Nine sector practices organised into one clear framework','Founder statement and insights that build credibility','Cookie consent with granular preferences built in'],
   colors:['#0f2a45','#c9a36a','#f5f3ef']}
];

const sectors=[
  {t:'Small businesses',d:'Shops, cafés, salons and startups that need to look established from day one.',i:'<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M3 9h18"/><path d="M9 20v-6h6v6"/>'},
  {t:'Schools & nurseries',d:'Clear, friendly websites parents can actually find things on, from term dates to admissions.',i:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'},
  {t:'Charities & community',d:'Tell your story, show your impact and make it easy for people to get involved.',i:'<path d="M12 21s-7-4.5-9.5-9A5 5 0 0 1 12 6a5 5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/>'},
  {t:'Healthcare & clinics',d:'Calm, trustworthy websites for clinics and practitioners, like my work for Zinlea Health.',i:'<path d="M12 5v14M5 12h14"/><rect x="3" y="3" width="18" height="18" rx="5"/>'},
  {t:'Consultancies & firms',d:'Authoritative websites for advisers, agencies and professional services, like ZSG.',i:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>'},
  {t:'Product & luxury brands',d:'Beautiful showcases that let the product lead, like the VUMA collection.',i:'<path d="M7 3h10l-1 7a4 4 0 0 1-8 0z"/><path d="M12 14v6M8 21h8"/>'},
  {t:'Trades & local services',d:'Builders, cleaners, tutors and more. Get found locally and win more enquiries.',i:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>'},
  {t:'Creatives & personal brands',d:'Portfolios for photographers, artists, coaches and speakers that show off your work.',i:'<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="15.5" cy="10" r="1.2"/><path d="M12 21a3 3 0 0 1 0-6h2a3 3 0 0 0 3-3"/>'}
];

const steps=[
  {t:'Chat',d:'A short call about your business, your customers and the websites you like. I send a clear plan and timeline.',i:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'},
  {t:'Design',d:'I design your homepage around your brand. You give feedback, and I refine it until it feels right.',i:'<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/>'},
  {t:'Build',d:'Your website is hand-coded to be fast, accessible and perfect on every phone, tablet and laptop.',i:'<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>'},
  {t:'Launch',d:'I connect your domain, set up search basics and hand over a website you fully own.',i:'<path d="M5 13l4 4L19 7"/>'}
];

const compare=[
  {l:'World Wide Websity',v:300,t:'From £300',us:1},
  {l:'UK freelancer',v:2250,t:'£1,500–£3,000'},
  {l:'London agency',v:8000,t:'£8,000+'}
];

const needs=['Essential (£300)','Professional (£550)','Stripe payments','Other extras','Not sure yet'];

const header=document.querySelector('header');
/* mobile menu */
const menu=document.querySelector('.menu');
if(menu){
  const setOpen=o=>{header.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.setAttribute('aria-label',o?'Close menu':'Open menu')};
  menu.addEventListener('click',()=>setOpen(!header.classList.contains('open')));
  document.querySelectorAll('.nl a, nav .btn').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
  addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){setOpen(false);menu.focus()}});
}

/* header shadow */
addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>10),{passive:true});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* marquee */
if($('track')){
  const words=['Affordable web design','Any business','Schools & charities','From £300','Mobile-first','Built to be found','Stripe payments','You own it'];
  $('track').innerHTML=[...words,...words].map(w=>`<span>${w}</span>`).join('');
}

/* hero windows */
const stack=$('stack');
if(stack){
  const win=p=>`<div class="win"><div class="bar"><span></span><span></span><span></span><em>${p.url}</em></div><div class="screen"><img src="img/${p.id}-hero.webp" alt="" width="960" height="600"></div></div>`;
  stack.innerHTML=[projects[1],projects[2],projects[0]].map(win).join('');
  if(!reduce){
    const hero=stack.closest('.hero'),wins=[...stack.children],rot=[-6,4,-1];
    hero.addEventListener('pointermove',e=>{
      const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      wins.forEach((w,i)=>{const k=(i+1)*10;w.style.transform=`translate(${x*k}px,${y*k}px) rotate(${rot[i]+x*2}deg)`});
    });
    hero.addEventListener('pointerleave',()=>wins.forEach((w,i)=>w.style.transform=`rotate(${rot[i]}deg)`));
  }
}

/* work viewer */
const screen=$('screen');
if(screen){
  const tabs=$('tabs'),caseEl=$('case'),url=$('url'),stage=$('stage'),dDesk=$('dDesk'),dPhone=$('dPhone');
  let cur=0,phone=false,raf=0;
  const img=p=>`<img src="img/${p.id}-${phone?'phone':'desktop'}.webp" alt="Full-page screenshot of the ${p.name} website on ${phone?'a phone':'desktop'}">`;
  tabs.innerHTML=projects.map((p,i)=>`<button class="tab" role="tab" id="t-${p.id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-i="${i}">${p.short}</button>`).join('');
  const show=(i,focus)=>{
    cur=i;const p=projects[i];
    tabs.querySelectorAll('.tab').forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1;if(j===i&&focus)b.focus()});
    caseEl.setAttribute('aria-labelledby','t-'+p.id);
    screen.classList.add('swap');
    setTimeout(()=>{screen.innerHTML=img(p);screen.scrollTop=0;url.textContent=p.url;screen.classList.remove('swap')},180);
    caseEl.innerHTML=`<div class="kind">${p.kind}</div><h3>${p.name}</h3><p>${p.desc}</p><ul>${p.points.map(x=>`<li>${x}</li>`).join('')}</ul>
      <div class="swatches">Palette ${p.colors.map(c=>`<i style="background:${c}" title="${c}"></i>`).join('')}</div>
      <a class="live" href="https://${p.url}" target="_blank" rel="noopener">Visit ${p.url} <span aria-hidden="true">↗</span></a>`;
  };
  tabs.addEventListener('click',e=>{const b=e.target.closest('.tab');if(b)show(+b.dataset.i)});
  tabs.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();show((cur+d+projects.length)%projects.length,true)}});
  const device=ph=>{phone=ph;stage.classList.toggle('phone',ph);dDesk.setAttribute('aria-pressed',!ph);dPhone.setAttribute('aria-pressed',ph);screen.innerHTML=img(projects[cur]);screen.scrollTop=0};
  dDesk.addEventListener('click',()=>device(false));
  dPhone.addEventListener('click',()=>device(true));
  show(0);
  const stopAuto=()=>{cancelAnimationFrame(raf);raf=0};
  screen.addEventListener('pointerenter',e=>{
    if(e.pointerType!=='mouse'||reduce)return;
    let last=performance.now();
    const step=t=>{const dt=t-last;last=t;const max=screen.scrollHeight-screen.clientHeight;
      if(screen.scrollTop>=max-1){stopAuto();return}
      screen.scrollTop+=dt*.12*(screen.clientWidth/600);raf=requestAnimationFrame(step)};
    stopAuto();raf=requestAnimationFrame(step);
  });
  screen.addEventListener('pointerleave',stopAuto);
  screen.addEventListener('wheel',stopAuto,{passive:true});
  screen.addEventListener('touchstart',stopAuto,{passive:true});
}

/* lists */
if($('links'))$('links').innerHTML=projects.map(p=>`<a class="lk" href="https://${p.url}" target="_blank" rel="noopener"><img src="img/${p.id}-hero.webp" alt="Homepage of the ${p.name} website" width="960" height="600" loading="lazy"><div><b>${p.name}</b><span>${p.kind}</span><em>${p.url} ↗</em></div></a>`).join('');
if($('sectors'))$('sectors').innerHTML=sectors.map(x=>`<div class="sec reveal"><svg viewBox="0 0 24 24" aria-hidden="true">${x.i}</svg><h3>${x.t}</h3><p>${x.d}</p></div>`).join('');
if($('steps'))$('steps').innerHTML=steps.map(s=>`<div class="step reveal"><div class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${s.i}</svg></div><h3>${s.t}</h3><p>${s.d}</p></div>`).join('');
if($('compare')){
  const max=Math.max(...compare.map(c=>c.v));
  $('compare').innerHTML=compare.map(c=>`<div class="cbar${c.us?' us':''}"><b>${c.l}</b><div><span data-w="${Math.max(c.v/max*100,24)}">${c.t}</span></div></div>`).join('');
}
if($('chips'))$('chips').innerHTML=needs.map((n,i)=>`<label><input type="checkbox" name="package" value="${n}"${i===0?' checked':''}><span>${n}</span></label>`).join('');
document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());

/* preselect a package from pricing buttons */
document.querySelectorAll('[data-pkg]').forEach(a=>a.addEventListener('click',()=>{
  document.querySelectorAll('#chips input').forEach(i=>i.checked=i.value.startsWith(a.dataset.pkg));
}));

/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-w]').forEach(s=>s.style.width=s.dataset.w+'%');
  io.unobserve(e.target);
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* form */
const form=$('form');
if(form){
  const fields=[
    {el:$('fName'),err:$('eName'),check:v=>v.trim().length>1||'Please tell me your name.'},
    {el:$('fEmail'),err:$('eEmail'),check:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())||'Please enter a valid email address.'},
    {el:$('fMsg'),err:$('eMsg'),check:v=>v.trim().length>=10||'A sentence or two about the project helps me reply properly.'}
  ];
  const validate=f=>{const r=f.check(f.el.value);const ok=r===true;f.el.setAttribute('aria-invalid',!ok);f.err.textContent=ok?'':r;return ok};
  fields.forEach(f=>{f.el.addEventListener('blur',()=>f.el.value&&validate(f));f.el.addEventListener('input',()=>f.el.getAttribute('aria-invalid')==='true'&&validate(f))});
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const bad=fields.filter(f=>!validate(f));
    if(bad.length){bad[0].el.focus();return}
    const btn=$('send');btn.disabled=true;btn.textContent='Sending…';
    let ok=false;
    try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});ok=r.ok}catch(_){}
    if(ok){
      const first=fields[0].el.value.trim().split(' ')[0].replace(/[&<>"']/g,'');
      form.innerHTML=`<div class="sent"><h3>Thanks, ${first}!</h3><p>Your enquiry is in. I'll be in touch soon with next steps.</p></div>`;
    }else{
      btn.disabled=false;btn.textContent='Send enquiry';
      fields[2].err.textContent='Sorry, that didn\'t send. Please try again in a moment.';
    }
  });
}
}
