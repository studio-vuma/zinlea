#!/usr/bin/env node
/*
  World Wide Websity — outreach proposal generator

  Usage:
    node outreach/make-proposal.js --url https://www.example-school.org.uk --name "Example Primary School" --sector school

  Options:
    --url          Website to review (required)
    --name         Organisation name (required)
    --sector       school | charity | business | brand   (default: business)
    --out          Output PDF path (default: outreach/proposals/<name>.pdf)
    --display-url  Address to print in the PDF instead of --url
    --colour       Brand colour for the concept, e.g. "#7a1f2b" (default: detected from their site)
    --sample-url   Link to a hosted sample website; adds "View the sample website" buttons
    --sample-file  Path to a hand-built sample site (index.html); its screenshots replace the generated concept
    --quote "US$1,000"  One custom price instead of the £300/£550 packages
    --feature "..."     A feature included in the quote (repeatable; schools have sensible defaults)
    --price-match       Offer to match what they're paying now
    --retainer          Offer ongoing uploads of photos, news and documents on a monthly retainer
    --attached-video  Use when you email a walkthrough video with the PDF; adds "Watch the video attached to my email"
    --contact      Your contact line for the last page, e.g. "hello@worldwidewebsity.com · 07123 456789"
    --good "..."   Extra thing that's working (repeatable)
    --bad "..."    Extra thing that's holding them back (repeatable)
*/
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');

/* ---------- args ---------- */
const args={good:[],bad:[],feature:[]};
const argv=process.argv.slice(2);
for(let i=0;i<argv.length;i++){
  const k=argv[i].replace(/^--/,''),v=argv[i+1];
  if(k==='good'||k==='bad'||k==='feature'){args[k].push(v);i++}
  else if(k==='attached-video'||k==='price-match'||k==='retainer'){args[k]=true}
  else{args[k]=v;i++}
}
if(!args.url||!args.name){console.error('Usage: node make-proposal.js --url <site> --name "<Organisation>" [--sector school|charity|business|brand]');process.exit(1)}
const sector=['school','charity','business','brand'].includes(args.sector)?args.sector:'business';
const slug=args.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const out=args.out||path.join(__dirname,'proposals',`${slug}.pdf`);
const displayUrl=args['display-url']||args.url.replace(/^https?:\/\//,'').replace(/\/$/,'');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const year=new Date().getFullYear();
const today=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});

/* ---------- sector copy ---------- */
const S={
  school:{
    noun:'school',audience:'parents',
    hidden:'Sport, events and school life stay tucked away behind menus, instead of front and centre where families would see them.',
    nav:['About us','Admissions','Parents','News','Contact'],
    hero:n=>[`A warm welcome to ${n}.`,'A happy, ambitious school at the heart of our community. Find everything you need, from term dates to admissions, in a couple of taps.'],
    ctas:['Book a visit','Parent information'],
    tiles:[['Watch our film','Life at school'],['Admissions','Join our school'],['Sport','Fixtures and results'],['Term dates','This year and next'],['Gallery','Photos and video'],['Contact us','Get in touch']],
    news:[['Match report','Highlights from the weekend\'s fixtures'],['Spring concert','Tickets and rehearsal times'],['Open morning','Visit us and meet the team']],
    neg:['Parents keep phoning or emailing the office for information that should be easy to find online.','Prospective families compare you with nearby schools whose websites look current and welcoming.','On a phone, important information such as term dates and letters is fiddly to find and read.','The website no longer reflects the quality of teaching and care inside the school.'],
    pos:['Sport, events and school life come alive with video, galleries and match highlights that families love to share.','Prospective families get an exciting, confident first impression before they ever visit.','Parents find term dates, fixtures and letters in a couple of taps, on any phone.','Pupil photos are protected from saving and screenshots, so you can show school life without putting children at risk.']
  },
  charity:{
    noun:'charity',audience:'supporters',
    nav:['About','Our work','Get involved','News','Contact'],
    hero:n=>[`${n}: changing lives, together.`,'See the difference your support makes, and find the easiest way to get involved.'],
    ctas:['Donate','Volunteer'],
    tiles:[['Our impact','What your support achieves'],['Donate','Give once or monthly'],['Volunteer','Lend your time'],['Events','Join us this year'],['Get support','How we can help'],['Contact us','Get in touch']],
    news:[['Annual appeal','How you can help this year'],['Volunteer stories','Meet the people behind our work'],['Community event','Dates and how to join']],
    neg:['Potential supporters leave without understanding the difference you make.','Donating or volunteering takes more effort than it should, so some people give up.','On a phone, your story and calls to action are hard to read and act on.','Funders and partners judge your professionalism partly on your website.'],
    pos:['Your impact is clear within seconds, with a strong reason to get involved.','Donating and volunteering are one obvious step away on every page.','Supporters can read, share and act on any phone.','Funders and partners see a credible, well-run organisation.']
  },
  business:{
    noun:'business',audience:'customers',
    nav:['Services','About','Work','Reviews','Contact'],
    hero:n=>[`${n}. Done properly.`,'Clear, trusted and easy to contact. Everything your customers need to choose you, on any device.'],
    ctas:['Get a quote','Our services'],
    tiles:[['Services','What we do'],['Pricing','Clear and upfront'],['Our work','Recent projects'],['Reviews','What customers say'],['Areas covered','Where we work'],['Contact us','Get in touch']],
    news:[['Latest project','A recent job we\'re proud of'],['Customer story','Why clients come back'],['Seasonal offer','This month only']],
    neg:['Customers compare you with competitors whose websites look more modern and trustworthy.','Visitors on phones struggle to find your services and contact details, and move on.','Google favours fast, mobile-friendly websites, so you appear less often in local searches.','Your website undersells the quality of your work.'],
    pos:['A first impression that matches the quality of your work.','Calling, emailing or requesting a quote takes one tap on any phone.','A fast, mobile-friendly website built with the foundations Google looks for.','More enquiries from the people already looking for you.']
  },
  brand:{
    noun:'brand',audience:'customers',
    nav:['Collection','Story','Stockists','Journal','Contact'],
    hero:n=>[`${n}.`,'Considered design, beautifully presented. Discover the collection.'],
    ctas:['Discover the collection','Our story'],
    tiles:[['New in','The latest pieces'],['Collection','Explore everything'],['Our story','Why we exist'],['Craft','How it\'s made'],['Stockists','Where to buy'],['Contact','Get in touch']],
    news:[['New collection','Introducing the season'],['Behind the craft','How each piece is made'],['Stockists','Now available in new stores']],
    neg:['The website doesn\'t match the premium feel of the products, which weakens trust and price perception.','Visitors on phones get a cramped experience and leave before exploring the range.','Press, stockists and partners judge the brand partly on its website.','Your story and craftsmanship stay hidden.'],
    pos:['A website that feels as considered as the products themselves.','A seamless mobile experience that invites people to explore.','A confident presence for press, stockists and partners.','Your story and craftsmanship front and centre.']
  }
}[sector];

/* ---------- helpers ---------- */
async function dismissBanners(page){
  for(const re of [/^accept all$/i,/^accept$/i,/^i agree$/i,/^agree$/i,/^got it$/i,/^ok$/i,/^allow all$/i,/^reject non-essential$/i]){
    const b=page.getByRole('button',{name:re});
    if(await b.count().catch(()=>0)){await b.first().click({timeout:1500}).catch(()=>{});await page.waitForTimeout(500);return}
  }
}
const b64=buf=>`data:image/png;base64,${buf.toString('base64')}`;
const jpg=buf=>`data:image/jpeg;base64,${buf.toString('base64')}`;

function hexToRgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]}
function rgbToHex([r,g,b]){return'#'+[r,g,b].map(x=>Math.round(x).toString(16).padStart(2,'0')).join('')}
function lum([r,g,b]){const f=c=>{c/=255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)}
function darkenFor(hex){let c=hexToRgb(hex);let i=0;while((1.05)/(lum(c)+.05)<4.5&&i<30){c=c.map(x=>x*.9);i++}return rgbToHex(c)}

/* ---------- main ---------- */
(async()=>{
  const browser=await chromium.launch();
  try{
    /* desktop visit + audit */
    const ctx=await browser.newContext({viewport:{width:1440,height:900}});
    const page=await ctx.newPage();
    let bytes=0;
    page.on('response',async r=>{try{const l=r.headers()['content-length'];if(l)bytes+=+l}catch(_){}});
    const t0=Date.now();
    const resp=await page.goto(args.url,{waitUntil:'load',timeout:60000});
    const loadMs=Date.now()-t0;
    await page.waitForTimeout(1500);
    await dismissBanners(page);
    const finalUrl=page.url();
    const deskShot=await page.screenshot({type:'jpeg',quality:80});

    const info=await page.evaluate(()=>{
      const q=s=>document.querySelector(s);
      const imgs=[...document.images].filter(i=>i.naturalWidth>40&&i.getBoundingClientRect().width>40);
      const text=document.body.innerText||'';
      const years=[...text.matchAll(/(?:©|&copy;|copyright)\s*(?:\d{4}\s*[-–]\s*)?(\d{4})/gi)].map(m=>+m[1]);
      // brand colour: largest saturated background areas, plus heading/link colours
      const score={};
      const add=(c,w)=>{const m=c&&c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);if(!m)return;if(m[4]!==undefined&&+m[4]<.5)return;
        const [r,g,b]=[+m[1],+m[2],+m[3]],mx=Math.max(r,g,b)/255,mn=Math.min(r,g,b)/255,l=(mx+mn)/2,s=mx===mn?0:(mx-mn)/(1-Math.abs(2*l-1));
        if(s<.28||l<.1||l>.85)return;const k=`${r},${g},${b}`;score[k]=(score[k]||0)+w};
      for(const el of document.querySelectorAll('body *')){
        const r=el.getBoundingClientRect();if(r.width<4||r.height<4||r.top>2500)continue;
        const cs=getComputedStyle(el);add(cs.backgroundColor,Math.min(r.width*r.height,400000));
        if(/^(H1|H2|H3|A|BUTTON)$/.test(el.tagName))add(cs.color,3000);
      }
      const best=Object.entries(score).sort((a,b)=>b[1]-a[1])[0];
      const theme=q('meta[name="theme-color"]')?.content;
      return{
        title:document.title.trim(),
        desc:q('meta[name="description"]')?.content?.trim()||'',
        viewport:!!q('meta[name="viewport"]'),
        og:!!q('meta[property="og:title"]'),
        h1:document.querySelectorAll('h1').length,
        imgs:imgs.length,noAlt:imgs.filter(i=>!(i.getAttribute('alt')||'').trim()).length,
        latestYear:years.length?Math.max(...years):null,
        tel:!!q('a[href^="tel:"]'),mail:!!q('a[href^="mailto:"]'),form:!!q('form input[type="email"],form textarea'),
        video:document.querySelectorAll('video,iframe[src*="youtube"],iframe[src*="vimeo"],iframe[data-src*="youtube"],iframe[data-src*="vimeo"]').length,
        youtube:!!q('a[href*="youtube.com"],a[href*="youtu.be"]'),
        social:!!q('a[href*="facebook.com"],a[href*="instagram.com"],a[href*="twitter.com"],a[href*="x.com/"],a[href*="linkedin.com"]'),
        ig:!!q('a[href*="instagram.com"]'),fb:!!q('a[href*="facebook.com"]'),tt:!!q('a[href*="tiktok.com"]'),
        colour:theme||(best?`rgb(${best[0]})`:null)
      };
    });
    // logo
    let photo=null;
    try{
      await page.evaluate(()=>scrollTo(0,0));
      const big=await page.evaluateHandle(()=>{
        let best=null,area=0;
        for(const el of document.querySelectorAll('img,video,section,div,header,figure')){
          const r=el.getBoundingClientRect();if(r.top>900||r.bottom<0||r.width<500||r.height<250)continue;
          const isImg=el.tagName==='IMG'||el.tagName==='VIDEO';
          const bg=!isImg&&getComputedStyle(el).backgroundImage.includes('url(');
          if(!isImg&&!bg)continue;
          const a=Math.min(r.width,innerWidth)*Math.min(r.height,900);if(a>area){area=a;best=el}
        }
        return best;
      });
      const src=await big.evaluate(el=>{if(!el)return null;
        if(el.tagName==='IMG')return el.currentSrc||el.src;
        if(el.tagName==='VIDEO')return el.poster||null;
        const m=getComputedStyle(el).backgroundImage.match(/url\(["']?([^"')]+)["']?\)/);return m?new URL(m[1],location.href).href:null});
      if(src&&/^https?:/.test(src)){
        const ip=await page.context().newPage();const r=await ip.goto(src,{timeout:20000});
        const type=(r.headers()['content-type']||'').split(';')[0];
        if(r.ok()&&/^image\/(jpeg|png|webp|gif)$/.test(type)){const buf=await r.body();if(buf.length>15000)photo=`data:${type};base64,${buf.toString('base64')}`}
        await ip.close();
      }
    }catch(e){console.error('Photo not captured:',e.message.split('\n')[0])}
    let logo=null;
    try{
      const h=await page.$('header img[src*="logo" i],header img[alt*="logo" i],img[class*="logo" i],img[id*="logo" i],a[class*="logo" i] img,img[src*="logo" i],img[alt*="crest" i],img[src*="crest" i]');
      if(h){const bb=await h.boundingBox();if(bb&&bb.width>20&&bb.height>20&&bb.width<700)logo=b64(await h.screenshot({omitBackground:true}))}
    }catch(_){}

    /* mobile visit + audit */
    const mctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
    const mp=await mctx.newPage();
    await mp.goto(args.url,{waitUntil:'load',timeout:60000});
    await mp.waitForTimeout(1500);
    await dismissBanners(mp);
    const phoneShot=await mp.screenshot({type:'jpeg',quality:80});
    const mob=await mp.evaluate(()=>{
      const overflow=document.documentElement.scrollWidth>innerWidth+4;
      let small=0,total=0;
      const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
      while(w.nextNode()){const t=w.currentNode;if(!t.textContent.trim())continue;const el=t.parentElement;const r=el.getBoundingClientRect();if(!r.width)continue;const fs=parseFloat(getComputedStyle(el).fontSize);const n=t.textContent.trim().length;total+=n;if(fs<14)small+=n}
      return{overflow,smallShare:total?small/total:0,width:document.documentElement.scrollWidth};
    });

    /* findings: each one is measured, never assumed */
    const F=[];
    const f=(ok,good,bad)=>F.push({ok,text:ok?good:bad});
    const https=finalUrl.startsWith('https://');
    if(/^https?:/.test(finalUrl))f(https,'Uses a secure (https) connection, so browsers show it as safe.','Not served over a secure (https) connection. Some browsers warn visitors the site is "Not secure".');
    f(info.viewport&&!mob.overflow,'Adapts to phone screens without sideways scrolling.',
      !info.viewport?'Not set up for phones: on a mobile it shows a shrunken desktop page that visitors have to pinch and zoom.':`On a phone the page is wider than the screen (${mob.width}px on a 390px screen), so visitors scroll sideways.`);
    f(mob.smallShare<.3,'Text is a comfortable size to read on a phone.',`About ${Math.round(mob.smallShare*100)}% of the text on a phone is smaller than 14px, which is hard to read.`);
    f(!!info.title&&info.title.length>=15,`Has a clear page title for Google: "${info.title.slice(0,70)}".`,info.title?`The page title Google shows is just "${info.title}", which tells searchers very little.`:'Has no page title for Google to show in search results.');
    f(info.desc.length>=50,'Has a description written for Google search results.','Has no description written for Google, so search results show a random snippet of text instead.');
    f(info.h1===1,'Has one clear main heading, which helps Google understand the page.',info.h1===0?'Has no main heading (H1), which makes it harder for Google to understand what the page is about.':`Has ${info.h1} main headings competing with each other, which confuses search engines.`);
    if(info.imgs)f(info.noAlt===0,'Images have text descriptions for screen readers and Google.',`${info.noAlt} of ${info.imgs} images have no text description, which hurts accessibility and search.`);
    if(info.latestYear)f(info.latestYear>=year-1,`The footer is up to date (© ${info.latestYear}).`,`The footer still says © ${info.latestYear}, which makes the whole site look out of date.`);
    f(info.tel||info.mail||info.form,'Visitors can get in touch directly from the website.','There\'s no tap-to-call, email link or contact form on the homepage.');
    f(info.video>0,'Uses video on the homepage to bring the place to life.',info.youtube?'You have a YouTube channel, but there\'s no video on the homepage. Visitors never see it.':'There\'s no video on the homepage, so visitors can\'t get a real feel for the place.');
    f(info.og,'Shows a proper preview when shared on social media or WhatsApp.','Has no social sharing preview, so links shared on WhatsApp or social media look plain.');
    if(loadMs>4000)f(false,'','The homepage took '+(loadMs/1000).toFixed(1)+' seconds to load in my test. Visitors often leave after about three.');
    else if(loadMs>=300)f(true,`The homepage loaded in ${(loadMs/1000).toFixed(1)} seconds in my test.`,'');
    const auto=F.slice(),autoGood=auto.filter(x=>x.ok).length;
    for(const g of args.good)F.push({ok:true,text:g});
    for(const b of args.bad)F.push({ok:false,text:b});
    const good=F.filter(x=>x.ok),bad=F.filter(x=>!x.ok);
    const score=Math.round(autoGood/auto.length*100);
    const strong=score>=60;
    const negList=strong?[
      'The issues on the previous page quietly chip away at the first impression your website makes.',
      `Other ${S.noun}s keep refreshing their websites, so standing still slowly means falling behind.`,
      'Visitors on phones and slower connections feel the rough edges most, and some leave before they find what they came for.',
      S.hidden||`Your website shows less of what makes your ${S.noun} special than it could.`]:S.neg;
    const negTitle=strong?'Good slowly becomes dated':'The website keeps costing you';
    const negSub=strong?'The foundations are solid, but small issues add up and expectations keep rising.':'The problems on the previous page don\'t fix themselves, and expectations keep rising.';
    const intro=strong?`Your website already has good foundations. The question is whether it keeps up with what ${S.audience} expect over the next year.`:`Your website is often the first impression ${S.audience} get of your ${S.noun}. Over the next year, it can quietly hold you back, or work for you every day.`;

    /* brand colour */
    let colour=args.colour||null;
    if(!colour&&info.colour){const m=info.colour.match(/\d+/g);colour=info.colour.startsWith('#')?info.colour:(m?rgbToHex(m.slice(0,3).map(Number)):null)}
    colour=darkenFor(colour||'#1f3b73');

    /* concept */
    const [h1,lede]=S.hero(args.name);
    const initials=args.name.split(/\s+/).filter(w=>/^[A-Z]/.test(w)).slice(0,2).map(w=>w[0]).join('');
    const mark=logo?`<img src="${logo}" alt="">`:`<span class="mono">${esc(initials)}</span>`;
    const concept=`<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{--b:${colour}}*{box-sizing:border-box;margin:0}body{font:16px/1.55 Inter,sans-serif;color:#15171c;background:#fff}
header{display:flex;align-items:center;justify-content:space-between;padding:22px 56px;border-bottom:1px solid #eceef2}
.brand{display:flex;align-items:center;gap:14px;font:22px 'DM Serif Display',serif}
.brand img{height:46px;width:auto}.mono{width:46px;height:46px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center;font:600 16px Inter}
nav{display:flex;gap:28px;font-weight:500;font-size:15px;color:#3b3f4a}nav b{background:var(--b);color:#fff;padding:10px 18px;border-radius:999px;font-weight:600}
.hero{display:grid;grid-template-columns:1.05fr 1fr;gap:56px;padding:64px 56px 56px;align-items:center}
h1{font:64px/1.05 'DM Serif Display',serif;letter-spacing:-.01em}
.hero p{font-size:19px;color:#555b68;margin:22px 0 30px;max-width:30em}
.c{display:flex;gap:12px}.c a{padding:14px 24px;border-radius:999px;font-weight:600;text-decoration:none}.c a:first-child{background:var(--b);color:#fff}.c a:last-child{border:2px solid #d7dae1;color:#15171c}
.art{height:420px;border-radius:28px;background:var(--b);position:relative;overflow:hidden;background-size:cover;background-position:center}
.art.photo i{display:none}.art.photo:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(0,0,0,.35))}.art span{z-index:1}
.art i{position:absolute;border-radius:50%;background:rgba(255,255,255,.14)}
.art i:nth-child(1){width:380px;height:380px;right:-90px;top:-110px}.art i:nth-child(2){width:220px;height:220px;left:40px;bottom:-60px;background:rgba(255,255,255,.22)}.art i:nth-child(3){width:90px;height:90px;left:52%;top:42%;background:#fff}
.play{position:absolute;left:50%;top:50%;width:86px;height:86px;margin:-43px 0 0 -43px;border-radius:50%;background:rgba(255,255,255,.92);z-index:1;box-shadow:0 10px 30px rgba(0,0,0,.25)}.play:after{content:"";position:absolute;left:34px;top:26px;border-left:26px solid var(--b);border-top:17px solid transparent;border-bottom:17px solid transparent}
.art span{position:absolute;left:28px;bottom:26px;background:#fff;border-radius:16px;padding:14px 18px;font-weight:600;font-size:15px;box-shadow:0 10px 30px rgba(0,0,0,.15)}
.tiles{display:grid;grid-template-columns:repeat(6,1fr);gap:14px;padding:0 56px 40px}
.tiles div{border:1px solid #e6e8ee;border-radius:18px;padding:18px}.tiles b{display:block;font-size:16px}.tiles small{color:#6a7080;font-size:13px}
.tiles div:before{content:"";display:block;width:34px;height:34px;border-radius:10px;background:var(--b);opacity:.14;margin-bottom:14px}
.news{background:#f6f7f9;padding:40px 56px}.news h2{font:34px 'DM Serif Display',serif;margin-bottom:18px}
.nl{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.nl div{background:#fff;border-radius:18px;overflow:hidden}.nl div:before{content:"";display:block;height:120px;background:var(--b) var(--ph,none) center/cover;opacity:.9}
.nl div:nth-child(2):before{background-position:left}.nl div:nth-child(3):before{background-position:right}.nl p{padding:16px 18px}.nl b{display:block}
@media(max-width:600px){header{padding:16px 20px}nav{display:none}.brand{font-size:19px}.brand img{height:38px}
.hero{grid-template-columns:1fr;padding:28px 20px;gap:24px}h1{font-size:38px}.hero p{font-size:16px;margin:14px 0 20px}.art{height:200px;order:-1}.art span{font-size:13px}
.c a{padding:12px 18px;font-size:15px}.tiles{grid-template-columns:1fr 1fr;padding:0 20px 28px;gap:10px}.tiles div{padding:14px}}
</style></head><body>
<header><div class="brand">${mark}${esc(args.name)}</div><nav>${S.nav.map(x=>`<span>${esc(x)}</span>`).join('')}<b>${esc(S.ctas[0])}</b></nav></header>
<section class="hero"><div><h1>${esc(h1)}</h1><p>${esc(lede)}</p><div class="c"><a>${esc(S.ctas[0])}</a><a>${esc(S.ctas[1])}</a></div></div><div class="art${photo?' photo':''}"${photo?` style="background-image:url(${photo})"`:''}><i></i><i></i><i></i>${sector==='school'||sector==='brand'?'<b class="play"></b>':''}<span>${esc(S.tiles[0][0])} · ${esc(S.tiles[0][1])}</span></div></section>
<section class="tiles">${S.tiles.map(([t,s])=>`<div><b>${esc(t)}</b><small>${esc(s)}</small></div>`).join('')}</section>
<section class="news"${photo?` style="--ph:url(${photo})"`:''}><h2>Latest news</h2><div class="nl">${S.news.map(([t,s])=>`<div><p><b>${esc(t)}</b>${esc(s)}</p></div>`).join('')}</div></section>
</body></html>`;
    const cp=await ctx.newPage();await cp.setContent(concept,{waitUntil:'networkidle'});await cp.waitForTimeout(500);
    let conceptDesk=await cp.screenshot({type:'jpeg',quality:85});
    const cm=await mctx.newPage();await cm.setContent(concept,{waitUntil:'networkidle'});await cm.waitForTimeout(500);
    let conceptPhone=await cm.screenshot({type:'jpeg',quality:85});
    if(args['sample-file']){ // use the hand-built sample site instead of the generated concept
      const sf='file://'+path.resolve(args['sample-file']);
      const sp=await ctx.newPage();await sp.goto(sf);await sp.waitForTimeout(6000);
      conceptDesk=await sp.screenshot({type:'jpeg',quality:85});
      const sm=await mctx.newPage();await sm.goto(sf);await sm.waitForTimeout(6000);
      conceptPhone=await sm.screenshot({type:'jpeg',quality:85});
    }

    /* proposal */
    const sample=args['sample-url']?esc(args['sample-url']):null;
    const sampleBtn=sample?`<a class="sbtn" href="${sample}">View the interactive sample website →</a><div class="surl">${sample}</div>`:args['attached-video']?`<div class="sbtn">▶&nbsp; Watch the video attached to my email</div><div class="surl">A short walkthrough of a sample website I've designed for you.</div>`:'';
    const contact=args.contact?esc(args.contact):'Simply reply to the email this proposal came with.';
    const li=(xs,cls)=>xs.map(x=>`<li class="${cls}">${esc(x.text||x)}</li>`).join('');
    /* social media and video page (schools) */
    let social='';
    if(sector==='school'){
      const chans=[info.youtube&&'YouTube',info.ig&&'Instagram',info.fb&&'Facebook',info.tt&&'TikTok'].filter(Boolean);
      const chanTxt=chans.length>1?chans.slice(0,-1).join(', ')+' and '+chans.slice(-1):chans[0];
      const now=[];
      if(info.youtube&&!info.video)now.push('You already film school life for YouTube, but none of it appears on your website.');
      else if(!info.video)now.push('There\'s no video on your homepage, so families can\'t get a feel for the place before they visit.');
      if(chans.length)now.push(`Your website links out to ${chanTxt}, but doesn\'t show any of your posts, so families have to leave your website to see them.`);
      else now.push('Your website doesn\'t link to any social media, so families who find you there and families who find your website never meet.');
      if(!info.og)now.push('Links to your website shared on WhatsApp or Facebook show no photo or title, so they get scrolled past.');
      now.push('Sport, events and match results reach your followers, but there\'s no clear path from a post to an admissions enquiry.');
      const plan=['A short film at the top of your homepage, cut from footage you already have.','Your latest Instagram and Facebook posts shown on the website, so it always looks current.','Match reports, results and events built to be shared, each one linking back to admissions.','Proper sharing previews, so every link on WhatsApp or social media shows a photo and title.','Pupil photos protected, so you can show school life safely.'];
      const stats=[
        ['60%','of parents said a school\'s website influenced where they enrolled their child.','Niche, 2023 K-12 Parent Survey (US)'],
        ['23%','of UK parents now use social media or AI when weighing up schools, rising to 37% of Gen Z parents.','The Good Schools Guide, 2025 survey of 2,000 parents'],
        ['52%','of independent schools named social media their most effective digital channel for new student leads.','NAIS, State of Independent School Marketing 2024–25'],
        ['96%','of people have watched an explainer video to learn more about a product or service.','Wyzowl, Video Marketing Statistics 2026']];
      social=`<section class="pg">
  <div class="top"><div class="logo"><i></i>World Wide Websity</div><span>3 · Where families are looking</span></div>
  <h2>Families meet you on social media first</h2>
  <p class="lead">Parents now discover schools through posts, videos and match highlights, then check the website before they enquire. The schools that grow join the two up.</p>
  <div class="stats">${stats.map(([n,t,src])=>`<div><b>${n}</b><p>${esc(t)}</p><small>${esc(src)}</small></div>`).join('')}</div>
  <div class="cols" style="margin-top:7mm">
    <div class="box" style="background:#f1f2fb"><h3>Where ${esc(args.name)} is now</h3><ul>${li(now,'n')}</ul></div>
    <div class="box posb"><h3>How I'd connect the two</h3><ul>${li(plan,'p')}</ul></div>
  </div>
  <div class="foot"><span>Figures are from the published surveys named above.</span><span>${esc(args.name)}</span></div>
</section>`;
    }
    /* pricing: packages, or one custom quote */
    let pricing=`  <h2>Simple, fixed prices</h2>
  <p class="lead">No agency fees, no monthly charges to me, and you own your website outright.</p>
  <div class="pk">
    <div><b>Essential website</b><div class="amt">£300</div><ul><li class="g">Up to 3 pages, custom designed</li><li class="g">Mobile-first and fast</li><li class="g">Contact form to your inbox</li><li class="g">Google search foundations</li><li class="g">Two rounds of revisions</li></ul></div>
    <div class="pro"><b>Professional website</b><div class="amt">£550</div><ul><li class="p">Up to 6 pages</li><li class="p">Keyword research and SEO on every page</li><li class="p">Google Business Profile and analytics</li><li class="p">Help with your wording</li><li class="p">30 days of free tweaks after launch</li></ul></div>
  </div>
  <p style="font-size:9.5pt;color:#4a4f6b;margin:-2mm 0 6mm">Extras such as Stripe payments, booking systems, extra pages or logo design can be added and are quoted clearly before any work starts.</p>
`;
    if(args.quote){
      const feats=args.feature.length?args.feature:sector==='school'?[
        'A custom design built around your story, like the sample in the video',
        'Video and film sections that show school life as it really is',
        'Academics, curriculum, sport, boarding and admissions pages, with easy menus',
        'Pupil photo protection: blurred until chosen, no saving, hidden on screenshot',
        'Fast on every phone, tablet and computer, and accessible to all',
        'Admissions enquiry form straight to your inbox',
        'Google search set-up and proper sharing previews for social media',
        'Two rounds of revisions, and you own the website outright']:[
        'A custom design built around your brand','Fast on every phone, tablet and computer','Contact form straight to your inbox','Google search set-up and sharing previews','Two rounds of revisions, and you own the website outright'];
      const side=[];
      if(args['price-match'])side.push(`<div class="box" style="background:#fff3ee;border:.4mm solid #ffd2c2"><h3>Price match</h3><p style="font-size:9.5pt;color:#4a4f6b">Already paying for your website, or holding another quote? Send me what you're being charged and I'll do my best to match it.</p></div>`);
      if(args.retainer)side.push(`<div class="box" style="background:#f1f2fb"><h3>Ongoing updates</h3><p style="font-size:9.5pt;color:#4a4f6b">I can keep the website fresh for you: uploading photos, news, newsletters, fixtures and documents whenever you send them, for a small monthly retainer agreed together. Optional, and you can stop at any time.</p></div>`);
      pricing=`<h2>One clear price</h2>
  <p class="lead">${args['attached-video']?'Everything you saw in the video':'Everything in this proposal'}, designed and built for ${esc(args.name)}. No agency fees, and you own your website outright.</p>
  <div class="quote${side.length?'':' solo'}">
    <div class="pro"><b>${esc(args.name)} website</b><div class="amt">${esc(args.quote)}</div><div style="font-size:9pt;opacity:.8;margin:-1mm 0 3mm">One-off, fixed price</div><ul>${li(feats,'p')}</ul></div>
    ${side.length?`<div class="side">${side.join('')}</div>`:''}
  </div>
  <p style="font-size:9.5pt;color:#4a4f6b;margin:0 0 5mm">Extras such as online payments, booking systems or extra pages can be added and are quoted clearly before any work starts.</p>
`;
    }
    const proposal=`<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font:10.5pt/1.5 Inter,sans-serif;color:#0c0e22;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:210mm;height:297mm;padding:18mm 16mm;position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column}
.pg:last-child{page-break-after:auto}
h1,h2,h3{font-family:Syne,sans-serif;letter-spacing:-.02em;line-height:1.05}
h2{font-size:26pt;margin-bottom:4mm}h3{font-size:13pt;margin-bottom:2.5mm}
.lead{font-size:11.5pt;color:#4a4f6b;max-width:150mm}
.top{display:flex;justify-content:space-between;align-items:center;font-size:9pt;color:#6a6f88;margin-bottom:10mm}
.logo{display:flex;align-items:center;gap:2.5mm;font:800 11pt Syne,sans-serif;color:#0c0e22}
.logo i{width:5.5mm;height:5.5mm;border-radius:50%;background:#ff6b35;position:relative}.logo i:after{content:"";position:absolute;inset:1.4mm;border-radius:50%;background:#2433d6}
.foot{margin-top:auto;display:flex;justify-content:space-between;font-size:8.5pt;color:#8a8fa8;padding-top:6mm}
/* cover */
.cover{background:#2433d6;color:#fff}.cover .logo{color:#fff}.cover .logo i:after{background:#2433d6}
.cover h1{font-size:40pt;margin:24mm 0 6mm;max-width:170mm}.cover .lead{color:#d6daff;font-size:13pt}
.cover .pair{display:grid;grid-template-columns:1fr 1fr;gap:6mm;margin-top:auto}
.cover figure{background:#fff;border-radius:3mm;overflow:hidden;box-shadow:0 4mm 10mm rgba(5,8,50,.35)}
.cover figure img{display:block;width:100%;height:52mm;object-fit:cover;object-position:top}
.cover figcaption{color:#0c0e22;font-weight:600;font-size:9pt;padding:2.5mm 3.5mm}
.cover .meta{margin-top:10mm;display:flex;justify-content:space-between;color:#c9ceff;font-size:9.5pt}
/* frames */
.frame{border-radius:3mm;overflow:hidden;border:.3mm solid #dcdff0;background:#fff}
.bar{background:#eceef6;padding:1.8mm 3mm;display:flex;gap:1.4mm;align-items:center;font-size:7.5pt;color:#6a6f88}
.bar i{width:2mm;height:2mm;border-radius:50%;background:#c9ccdc}.bar i:nth-child(1){background:#ff6058}.bar i:nth-child(2){background:#ffbd2e}.bar i:nth-child(3){background:#28c940}
.bar span{margin-left:2mm;background:#fff;border-radius:1mm;padding:.4mm 2.5mm;flex:1}
.frame img{display:block;width:100%}
.phone{border:2mm solid #111;border-radius:6mm;overflow:hidden;background:#fff}.phone img{display:block;width:100%}
.shots{display:grid;grid-template-columns:1fr 34mm;gap:6mm;align-items:start;margin:5mm 0}
.shots .frame img{height:58mm;object-fit:cover;object-position:top}
.shots .phone img{height:66mm;object-fit:cover;object-position:top}
/* findings */
.cols{display:grid;grid-template-columns:1fr 1fr;gap:6mm}
ul{list-style:none}li{position:relative;padding-left:7mm;margin-bottom:2.2mm;font-size:9.5pt;line-height:1.42}
li:before{content:"";position:absolute;left:0;top:.6mm;width:4.4mm;height:4.4mm;border-radius:50%}
li.g:before{background:#1f9d62 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M6 10.5l2.5 2.5L14 7.5' fill='none' stroke='white' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E")}
li.b:before{background:#e0442b url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M7 7l6 6M13 7l-6 6' fill='none' stroke='white' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E")}
li.n:before{background:#8a8fa8}li.p:before{background:#ff6b35}
.box{border-radius:4mm;padding:6mm}
.score{display:flex;align-items:center;gap:5mm;background:#f1f2fb;border-radius:4mm;padding:3.5mm 6mm;margin-bottom:5mm}
.score b{font:800 26pt Syne,sans-serif;color:#2433d6}.score .track{flex:1;height:3mm;background:#dcdff0;border-radius:2mm;overflow:hidden}.score .track i{display:block;height:100%;background:#2433d6}
/* futures */
.fut{display:grid;gap:7mm;margin-top:8mm}
.fut li{font-size:11pt;margin-bottom:3.4mm}
.fut .box{padding:8mm}
.fut .box{display:grid;grid-template-columns:52mm 1fr;gap:6mm;align-items:start}
.neg{background:#f2f2f4;color:#2a2d3a}.neg h3{color:#2a2d3a}
.posb{background:#2433d6;color:#fff}.posb li{color:#fff}
.tag{display:inline-block;font-weight:600;font-size:8.5pt;padding:1mm 3mm;border-radius:3mm;margin-bottom:3mm}
.neg .tag{background:#dcdde3}.posb .tag{background:#ff6b35;color:#14070a}
.fut h3{font-size:17pt}.fut p.s{font-size:9.5pt;opacity:.8}
/* concept */
.ba{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin:5mm 0}
.ba .lab{font-weight:600;font-size:9pt;margin-bottom:2mm;color:#4a4f6b}.ba .lab.new{color:#2433d6}
.ba img{height:44mm;object-fit:cover;object-position:top}
.concept{display:grid;grid-template-columns:1fr 40mm;gap:5mm;align-items:start}
.note{font-size:8.5pt;color:#6a6f88;margin-top:3mm}
/* offer */
.pk{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin:6mm 0}
.pk>div{border:.4mm solid #dcdff0;border-radius:4mm;padding:5.5mm}.pk>div.pro{background:#2433d6;color:#fff;border-color:#2433d6}
.pk .amt{font:800 28pt Syne,sans-serif;margin:2mm 0}.pk li{font-size:9pt;margin-bottom:1.6mm}.pk .pro li{color:#fff}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;margin:2mm 0 6mm}
.steps div{background:#f1f2fb;border-radius:3mm;padding:4mm}.steps b{display:block;font:700 11pt Syne,sans-serif;margin-bottom:1mm}.steps span{font-size:8.5pt;color:#4a4f6b}
.sbtn{display:inline-block;background:#ff6b35;color:#14070a;font-weight:600;font-size:11pt;padding:3mm 6mm;border-radius:10mm;text-decoration:none;margin-top:5mm}.surl{font-size:8pt;color:#6a6f88;margin-top:1.5mm;word-break:break-all}.cover .surl{color:#c9ceff}
.stats{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:7mm}
.stats>div{border-top:.6mm solid #2433d6;padding-top:3.5mm}
.stats b{display:block;font:800 30pt/1 Syne,sans-serif;color:#2433d6;margin-bottom:2mm}
.stats p{font-size:10pt;line-height:1.4}.stats small{display:block;margin-top:1.5mm;font-size:7.5pt;color:#8a8fa8}
.quote{display:grid;grid-template-columns:1.25fr 1fr;gap:5mm;margin:4mm 0}.quote.solo{grid-template-columns:1fr}
.quote .pro{background:#2433d6;color:#fff;border-radius:4mm;padding:5mm 6mm}.quote .pro li{color:#fff;font-size:9pt;margin-bottom:1.2mm}
.quote .amt{font:800 30pt Syne,sans-serif;margin:2mm 0}.quote .side{display:grid;gap:5mm;align-content:start}.quote .side .box{padding:5mm}.quote .side h3{font-size:12pt}
.cta{background:#ff6b35;color:#14070a;border-radius:4mm;padding:6mm 7mm}.cta h3{font-size:16pt}
</style></head><body>

<section class="pg cover">
  <div class="top" style="color:#c9ceff"><div class="logo"><i></i>World Wide Websity</div><span>Website proposal</span></div>
  <h1>A fresh website for ${esc(args.name)}</h1>
  <p class="lead">A short look at your website today, where it could take you, and a first concept of what it could look like.</p>
  ${sampleBtn}
  <div class="meta"><span>Prepared for ${esc(args.name)}</span><span>${today}</span></div>
  <div class="pair" style="margin-top:14mm">
    <figure><img src="${jpg(deskShot)}" alt=""><figcaption>Today</figcaption></figure>
    <figure><img src="${jpg(conceptDesk)}" alt=""><figcaption>Concept</figcaption></figure>
  </div>
</section>

<section class="pg">
  <div class="top"><div class="logo"><i></i>World Wide Websity</div><span>1 · Where you are today</span></div>
  <h2>Your website today</h2>
  <p class="lead">I reviewed ${esc(displayUrl)} on a laptop and a phone, the way your ${S.audience} see it. Here's what I found.</p>
  <div class="shots">
    <div class="frame"><div class="bar"><i></i><i></i><i></i><span>${esc(displayUrl)}</span></div><img src="${jpg(deskShot)}" alt=""></div>
    <div class="phone"><img src="${jpg(phoneShot)}" alt=""></div>
  </div>
  <div class="score"><div><b>${autoGood}/${auto.length}</b></div><div style="flex:1"><div style="font-weight:600;margin-bottom:1.5mm">Website health checks passed</div><div class="track"><i style="width:${score}%"></i></div></div></div>
  <div class="cols">
    <div><h3>What's working</h3><ul>${li(good,'g')||'<li class="n">Nothing stood out in the automated checks.</li>'}</ul></div>
    <div><h3>What's holding it back</h3><ul>${li(bad,'b')||'<li class="n">No major problems found in the automated checks.</li>'}</ul></div>
  </div>
  <div class="foot"><span>Checks run on ${today}.</span><span>World Wide Websity</span></div>
</section>

<section class="pg">
  <div class="top"><div class="logo"><i></i>World Wide Websity</div><span>2 · Two possible futures</span></div>
  <h2>Where this could go</h2>
  <p class="lead">${intro}</p>
  <div class="fut">
    <div class="box neg"><div><span class="tag">If nothing changes</span><h3>${negTitle}</h3><p class="s">${negSub}</p></div><ul>${li(negList,'n')}</ul></div>
    <div class="box posb"><div><span class="tag">With a new website</span><h3>The website works for you</h3><p class="s">A modern, fast website that reflects the ${S.noun} you are today.</p></div><ul>${li(S.pos,'p')}</ul></div>
  </div>
  <div class="box" style="margin-top:7mm;background:#fff3ee;border:.4mm solid #ffd2c2"><h3 style="font-size:14pt">The difference is one decision</h3><p style="font-size:10.5pt;color:#4a4f6b">A new website ${args.quote?'for '+esc(args.quote):'from £300'} ${strong?'fixes the issues on page one and lifts your first impression':'replaces every problem on page one with a website that works for your '+S.audience}, on every screen, from the day it launches.</p></div>
  <div class="foot"><span>World Wide Websity · Affordable web design</span><span>${esc(args.name)}</span></div>
</section>

${social}
<section class="pg">
  <div class="top"><div class="logo"><i></i>World Wide Websity</div><span>${social?4:3} · What it could look like</span></div>
  <h2>Before and after</h2>
  <p class="lead">A first concept in your colours, built around what your ${S.audience} come to your website for.</p>
  <div class="ba">
    <div><div class="lab">Today</div><div class="frame"><div class="bar"><i></i><i></i><i></i><span>${esc(displayUrl)}</span></div><img src="${jpg(deskShot)}" alt=""></div></div>
    <div><div class="lab new">Concept</div><div class="frame"><div class="bar"><i></i><i></i><i></i><span>${esc(displayUrl)}</span></div><img src="${jpg(conceptDesk)}" alt=""></div></div>
  </div>
  <div class="concept">
    <div class="frame"><div class="bar"><i></i><i></i><i></i><span>Concept · desktop</span></div><img src="${jpg(conceptDesk)}" alt=""></div>
    <div class="phone"><img src="${jpg(conceptPhone)}" alt=""></div>
  </div>
  <p class="note">This is an early concept to show the direction, not a finished design. Your final website is shaped with you, using your own photos, wording and content.</p>
  ${sampleBtn?`<div style="margin-top:4mm">${sampleBtn}</div>`:''}
  <div class="foot"><span>World Wide Websity · Affordable web design</span><span>${esc(args.name)}</span></div>
</section>

<section class="pg">
  <div class="top"><div class="logo"><i></i>World Wide Websity</div><span>${social?5:4} · Next steps</span></div>
${pricing}
  <h3>How it works</h3>
  <div class="steps"><div><b>Chat</b><span>A short call about your ${S.noun} and what you need.</span></div><div><b>Design</b><span>I design your homepage; you give feedback.</span></div><div><b>Build</b><span>Fast, accessible and right on every screen.</span></div><div><b>Launch</b><span>On your domain, handed over to you.</span></div></div>
  <div class="cta"><h3>Shall we talk?</h3><p style="margin-top:2mm">I'd love to show you the concept properly and hear what you need. ${contact}</p>${sample?`<p style="margin-top:2mm">See the sample website: <a href="${sample}" style="color:#14070a;font-weight:600">${sample}</a></p>`:args['attached-video']?`<p style="margin-top:2mm">The video attached to my email shows the sample website in action.</p>`:''}</div>
  <div class="foot"><span>World Wide Websity · Independent web design, London</span><span>Prices valid for 30 days from ${today}</span></div>
</section>
</body></html>`;
    const pp=await ctx.newPage();
    await pp.setContent(proposal,{waitUntil:'networkidle'});
    await pp.waitForTimeout(600);
    fs.mkdirSync(path.dirname(out),{recursive:true});
    await pp.pdf({path:out,format:'A4',printBackground:true,preferCSSPageSize:true});
    console.log(`Proposal saved: ${out}`);
    console.log(`Checks passed: ${autoGood}/${auto.length}  ·  Brand colour: ${colour}  ·  Logo found: ${!!logo}  ·  Photo found: ${!!photo}`);
  }finally{await browser.close()}
})().catch(e=>{console.error('Failed:',e.message);process.exit(1)});
