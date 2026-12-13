import json,html
import os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','studio')+'/'
FONTS='<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">'

business={
 "@context":"https://schema.org","@type":"ProfessionalService","@id":"#business",
 "name":"World Wide Websity",
 "description":"Independent, one-person web design studio in London building custom, mobile-first websites for small businesses, schools, charities and brands, from £300.",
 "priceRange":"£300–£550",
 "address":{"@type":"PostalAddress","addressLocality":"London","addressCountry":"GB"},
 "areaServed":[{"@type":"City","name":"London"},{"@type":"Country","name":"United Kingdom"}],
 "knowsAbout":["Web design","Website development","Luxury brand presentation","Stripe payments integration","Small business websites","School website design","Charity website design","Local SEO"],
 "hasOfferCatalog":{"@type":"OfferCatalog","name":"Website design packages","itemListElement":[
   {"@type":"Offer","name":"Essential website","description":"Custom, mobile-first website of up to 3 pages with SEO foundations.","price":"300","priceCurrency":"GBP"},
   {"@type":"Offer","name":"Professional website","description":"Custom website of up to 6 pages with keyword research, on-page SEO, Google Business Profile and analytics setup.","price":"550","priceCurrency":"GBP"}]}}

FAQS=[
 ("What's the difference between the £300 and £550 packages?","Essential (£300) gives you a custom website of up to 3 pages, ready to launch. Professional (£550) gives you up to 6 pages plus the work that helps people find you: keyword research, SEO written into every page, Google Business Profile and analytics setup, help with your copy, and 30 days of free tweaks after launch."),
 ("Why are your websites so affordable?","I'm a one-person studio, so there are no agency overheads to pay for. I focus on what most businesses actually need: a well-designed, fast, front-facing website. No complicated back-end systems and no bloated project management, just good design and clean code."),
 ("Will it look like a cheap template?","No. Every website is designed around your brand, your customers and what you sell. It won't look like a leaflet put online; it will look like a proper website that fits your business."),
 ("How long does it take?","It depends on the number of pages and how quickly content and feedback come back. You get a clear timeline after our first chat, before you pay anything."),
 ("What do I need to provide?","Your logo if you have one, any photos you'd like to use and a rough idea of what each page should say. Not sure about the words? I'll help you shape them."),
 ("Can you add things that aren't in the packages?","Yes. Extra pages, logo design, booking systems, Stripe payments and ongoing updates can all be added. Tell me what you need and I'll quote it clearly before any work starts."),
 ("Do you only work with London businesses?","No. I'm based in London, but I work with businesses, schools and organisations anywhere in the UK and beyond. Everything can be done by video call and email."),
 ("Will my website show up on Google?","Every website is built with the SEO foundations Google looks for: fast loading, mobile-friendly pages, clear titles and descriptions, and structured data. The Professional package adds keyword research and Google Business Profile setup, which matter most for local searches. Nobody can honestly guarantee a number one ranking, but I'll give you the strongest possible start."),
 ("Can my website take payments?","Yes. I can connect Stripe so customers can pay by card for products, services, deposits or bookings. It isn't included in the packages because every setup is different, so we'll discuss what you need and I'll give you a clear price first. Stripe also charges its own small fee per transaction."),
 ("Are there any ongoing costs?","Nothing to me. You'll pay your domain provider for your web address, and simple websites like these can usually be hosted for free or close to it."),
]

ESSENTIAL=['<b>Up to 3 pages</b>, for example Home, Services and Contact','Custom design around your brand, no templates','Mobile-first, looks right on every screen','Contact form sent straight to your inbox','SEO foundations: titles, descriptions and structured data','Fast loading and accessibility checked','Two rounds of revisions','Launched on your domain, and you own the code']
PRO=['<b>Everything in Essential</b>, plus:','<b>Up to 6 pages</b>, for example gallery, team, news or FAQs','Keyword research and SEO written into every page','Google Business Profile set up or improved','Google Search Console and visitor analytics set up','Help writing and polishing your page copy','Three rounds of revisions','30 days of free tweaks after launch']
EXTRAS=['Extra pages','Logo & brand identity','Booking & appointments','Online shop & payments','Stripe payments','Copywriting from scratch','Blog or news setup','Monthly updates & care','Multiple languages']

def packages(h='h3'):
  li=lambda xs:''.join(f'<li><span>{x}</span></li>' for x in xs)
  return f'''<div class="packages">
      <article class="pkg reveal" aria-labelledby="pk-ess">
        <{h} class="name" id="pk-ess">Essential website</{h}>
        <p class="for">For businesses that need a sharp, professional presence online.</p>
        <div class="amt">£300<small>one-off</small></div>
        <p class="note">Half to start, half on launch.</p>
        <ul>{li(ESSENTIAL)}</ul>
        <a class="btn" href="#contact" data-pkg="Essential">Choose Essential</a>
      </article>
      <article class="pkg pro reveal" aria-labelledby="pk-pro">
        <span class="badge">Best value</span>
        <{h} class="name" id="pk-pro">Professional website</{h}>
        <p class="for">For businesses that want more pages and to be found on Google.</p>
        <div class="amt">£550<small>one-off</small></div>
        <p class="note">Half to start, half on launch.</p>
        <ul>{li(PRO)}</ul>
        <a class="btn primary" href="#contact" data-pkg="Professional">Choose Professional</a>
      </article>
    </div>'''

def extras():
  return f'''<div class="extras reveal">
      <div><h3>Need something extra?</h3><p>Add it to either package. We'll talk it through and I'll give you a clear, fixed quote before any work starts.</p></div>
      <div class="tags">{''.join(f'<span>{x}</span>' for x in EXTRAS)}</div>
    </div>'''

CONTACT='''<section class="contact" id="contact" aria-labelledby="contact-title">
  <div class="wrap">
    <div>
      <h2 id="contact-title">Let's build your website.</h2>
      <p class="lead">Tell me a little about your business and what you need. I'll reply personally with next steps and a proposed timeline. No obligation, no hard sell.</p>
    </div>
    <form id="form" name="enquiry" method="POST" data-netlify="true" netlify-honeypot="bot-field" novalidate>
      <input type="hidden" name="form-name" value="enquiry">
      <p class="hp"><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
      <div class="two">
        <label>Your name<input id="fName" name="name" autocomplete="name" required><span class="err" id="eName"></span></label>
        <label>Email<input id="fEmail" name="email" type="email" autocomplete="email" required><span class="err" id="eEmail"></span></label>
      </div>
      <label>Business or organisation<input id="fBiz" name="business" autocomplete="organization"></label>
      <fieldset style="border:0;padding:0;margin:0;display:grid;gap:8px">
        <legend style="font-weight:600;font-size:14px;margin-bottom:6px">Which package interests you?</legend>
        <div class="chips" id="chips"></div>
      </fieldset>
      <label>Tell me about the project<textarea id="fMsg" name="message" required></textarea><span class="err" id="eMsg"></span></label>
      <button class="btn primary" type="submit" id="send">Send enquiry</button>
    </form>
  </div>
</section>'''

def page(fname,title,desc,search,cur,body,ld):
  nav=[('work.html','My work'),('index.html#about','About'),('index.html#who','Who I help'),('pricing.html','Pricing'),('pricing.html#faq','FAQ')]
  navh=''.join(f'<a class="l" href="{h}"{" aria-current=\"page\"" if h==cur else ""}>{t}</a>' for h,t in nav)
  lds=''.join(f'<script type="application/ld+json">{json.dumps(x,ensure_ascii=False)}</script>\n' for x in ld)
  doc=f'''<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="claude:search" content="{html.escape(search)}">
<meta name="description" content="{html.escape(desc)}">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#2433d6">
<meta name="geo.region" content="GB-LND">
<meta name="geo.placename" content="London">
<meta property="og:type" content="website">
<meta property="og:site_name" content="World Wide Websity">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23ff6b35'/%3E%3Ccircle cx='16' cy='16' r='7' fill='%232433d6'/%3E%3C/svg%3E">
{FONTS}
<link rel="stylesheet" href="css/site.css">
{lds}</head>
<body>

<a class="skip" href="#main">Skip to content</a>
<header id="top">
  <div class="wrap">
    <a class="logo" href="index.html" aria-label="World Wide Websity home"><i></i>World Wide Websity</a>
    <nav aria-label="Main">
      <div class="nl" id="mnav">{navh}<a class="btn primary mcta" href="#contact">Get a quote</a></div>
      <a class="btn primary hcta" href="#contact">Get a quote</a>
      <button class="menu" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span><span></span></button>
    </nav>
  </div>
</header>

<main id="main">
{body}
{CONTACT}
</main>

<footer>
  <div class="wrap">
    <a class="logo" href="index.html"><i></i>World Wide Websity</a>
    <nav class="fnav" aria-label="Footer"><a href="index.html">Home</a><a href="work.html">My work</a><a href="pricing.html">Pricing</a><a href="pricing.html#faq">FAQ</a><a href="#contact">Contact</a></nav>
    <span>Affordable web design · London, UK · © <span class="yr">2026</span> World Wide Websity</span>
  </div>
</footer>

<script src="js/site.js"></script>
</body>
</html>
'''
  open(OUT+fname,'w').write(doc)

def crumbs(name,url):
  return {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
    {"@type":"ListItem","position":1,"name":"Home","item":"index.html"},
    {"@type":"ListItem","position":2,"name":name,"item":url}]}

# ---------- HOME ----------
home=f'''<section class="hero" aria-labelledby="hero-title">
  <div class="glow"></div>
  <div class="wrap">
    <div>
      <div class="price-tag"><b>From £300</b> Fixed-price websites</div>
      <h1 id="hero-title">Affordable web design for every kind of business.</h1>
      <p class="lead">Small businesses, schools, charities, clinics, consultancies and brands: I design and build fast, mobile-first websites that fit your business, for one fixed price. Based in London, working across the UK.</p>
      <div class="ctas">
        <a class="btn primary" href="#contact">Start your website</a>
        <a class="btn ghost" href="work.html">See my work</a>
      </div>
    </div>
    <div class="stack" id="stack" aria-hidden="true"></div>
  </div>
</section>

<div class="strip" aria-hidden="true"><div class="track" id="track"></div></div>

<section aria-labelledby="why-title">
  <div class="wrap">
    <div class="split-head reveal">
      <h2 id="why-title">A real website, not a leaflet online.</h2>
      <p class="lead">Plenty of cheap websites look like a printed flyer stretched across a screen. Mine are designed to feel like a proper website for your kind of business, at a price small organisations can say yes to.</p>
    </div>
    <div class="values">
      <div class="val reveal"><h3>Designed to fit you</h3><p>A clinic should feel calm, a luxury brand should feel premium, a school should feel friendly. I design around who you are, never from a template.</p></div>
      <div class="val reveal"><h3>Perfect on phones</h3><p>Most of your visitors arrive on a phone. Every website is built mobile-first, then scaled up beautifully for tablets and laptops.</p></div>
      <div class="val reveal"><h3>Built to be found</h3><p>Fast pages, clean code, proper titles and structured data come as standard, so Google understands exactly what you do and where.</p></div>
    </div>
  </div>
</section>

<section class="about" id="about" aria-labelledby="about-title">
  <div class="wrap">
    <div class="about-card reveal">
      <div class="about-mark" aria-hidden="true"><i></i></div>
      <div>
        <h2 id="about-title">Hi, I'm the person behind World Wide Websity.</h2>
        <p class="lead">I'm a student who designs and builds websites in my spare time, and it quickly became clear this is where my talent and passion lie. Alongside my studies I work in luxury brand management, so I know what businesses and brands need to show the world, and how to make them look their best on the front line.</p>
        <p class="lead">That's what you get with me: a website that presents your business properly, built by one person who cares about every detail and answers your messages personally.</p>
        <ul class="facts">
          <li><b>Luxury brand management</b><span>Know-how in how brands present themselves</span></li>
          <li><b>One point of contact</b><span>You deal with me from start to finish</span></li>
          <li><b>Payments too</b><span>Stripe setup available on request</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="process" aria-labelledby="sel-title">
  <div class="wrap">
    <div class="split-head reveal">
      <h2 id="sel-title">Websites I've designed</h2>
      <p class="lead">A private healthcare company, a luxury glassware brand and a strategy consultancy. Three very different businesses, three websites that fit them.</p>
    </div>
    <div class="links reveal" id="links" style="margin-top:40px"></div>
    <a class="more reveal" href="work.html">Explore the projects in detail <span aria-hidden="true">→</span></a>
  </div>
</section>

<section class="who" id="who" aria-labelledby="who-title">
  <div class="wrap">
    <div class="who-head reveal">
      <h2 id="who-title">Who I work with</h2>
      <p class="lead">If you need to look professional online, I can help. From a corner café to a primary school, every client gets a website designed around them.</p>
    </div>
    <div class="sectors" id="sectors"></div>
    <p class="who-cta reveal">Don't see yourself here? <a href="#contact">Tell me what you do</a>, and I'll make it work.</p>
  </div>
</section>

<section aria-labelledby="process-title">
  <div class="wrap">
    <div class="reveal">
      <h2 id="process-title">Simple from first chat to launch</h2>
      <p class="lead" style="margin-top:14px">No jargon and no endless back-and-forth. You always know what's happening and what comes next.</p>
    </div>
    <div class="steps" id="steps"></div>
  </div>
</section>

<section class="process" aria-labelledby="pricing-title">
  <div class="wrap">
    <div class="split-head reveal">
      <h2 id="pricing-title">Two simple packages</h2>
      <p class="lead">Fixed prices, no monthly fees to me and no surprises. Need something extra? I'll quote it clearly before any work starts.</p>
    </div>
    {packages()}
    <a class="more reveal" href="pricing.html">Compare packages, extras and FAQs <span aria-hidden="true">→</span></a>
  </div>
</section>'''
page('index.html','Affordable Web Design London | Websites from £300 | World Wide Websity',
 'Affordable web design from a London studio. Custom, mobile-first websites for small businesses, schools, charities and brands from £300. No templates, no monthly fees.',
 'Homepage of a one-person London web design studio offering affordable custom websites from £300 for any business, school or charity. Shows client work, who the studio works with, the process, two fixed-price packages and an enquiry form. Bold ultramarine and white agency style with orange accents.',
 'index.html',home,[business,{"@context":"https://schema.org","@type":"WebSite","name":"World Wide Websity","inLanguage":"en-GB"}])

# ---------- WORK ----------
work='''<section class="page-hero" aria-labelledby="ph-title">
  <div class="glow"></div>
  <div class="wrap">
    <ol class="crumbs"><li><a href="index.html">Home</a></li><li aria-current="page">My work</li></ol>
    <h1 id="ph-title">Websites I've designed and built.</h1>
    <p class="lead">Real projects, live today. Switch between them, scroll through each page and flip to phone view to see how they adapt to every screen.</p>
  </div>
</section>

<section id="work" aria-labelledby="work-title">
  <div class="wrap">
    <div class="work-head reveal">
      <h2 id="work-title">Featured projects</h2>
      <div class="tabs" role="tablist" aria-label="Projects" id="tabs"></div>
    </div>
    <div class="viewer reveal">
      <div class="stage" id="stage">
        <div class="device" role="group" aria-label="Preview size">
          <button type="button" id="dDesk" aria-pressed="true">Desktop</button>
          <button type="button" id="dPhone" aria-pressed="false">Phone</button>
        </div>
        <div class="win"><div class="bar"><span></span><span></span><span></span><em id="url"></em></div><div class="screen" id="screen" tabindex="0" aria-label="Website preview, scrollable"></div></div>
        <span class="hint">Hover or scroll inside to explore the page</span>
      </div>
      <div class="case" id="case" role="tabpanel" aria-live="polite"></div>
    </div>
    <h2 class="live-title reveal">See them live</h2>
    <div class="links reveal" id="links"></div>
  </div>
</section>

<section class="process" aria-labelledby="next-title">
  <div class="wrap">
    <div class="split-head reveal">
      <h2 id="next-title">Your business could be next.</h2>
      <p class="lead">Every one of these started with a short chat. Websites from £300, designed around your business and ready to impress.</p>
    </div>
    <a class="more reveal" href="pricing.html">See packages and prices <span aria-hidden="true">→</span></a>
  </div>
</section>'''
items={"@context":"https://schema.org","@type":"CollectionPage","name":"Web design portfolio","about":{"@id":"#business"},
 "mainEntity":{"@type":"ItemList","itemListElement":[
   {"@type":"ListItem","position":1,"item":{"@type":"CreativeWork","name":"Zinlea Health website","url":"https://zinlea.com"}},
   {"@type":"ListItem","position":2,"item":{"@type":"CreativeWork","name":"VUMA website","url":"https://vumacollection.com"}},
   {"@type":"ListItem","position":3,"item":{"@type":"CreativeWork","name":"Zambezi Strategy Group website","url":"https://zambezistrategy.com"}}]}}
page('work.html','Web Design Portfolio & Website Examples | World Wide Websity',
 'See websites I have designed and built for a private healthcare company, a luxury glassware brand and a strategy consultancy. Affordable, custom web design from £300.',
 'Portfolio page of a London web design studio. Visitors switch between three real client websites in an interactive browser frame, scroll each full page, toggle desktop and phone views, and follow links to the live sites.',
 'work.html',work,[items,crumbs('My work','work.html')])

# ---------- PRICING ----------
faqh=''.join(f'<details{" open" if i==0 else ""}><summary>{html.escape(q)}</summary><p>{html.escape(a)}</p></details>' for i,(q,a) in enumerate(FAQS))
pricing=f'''<section class="page-hero" aria-labelledby="ph-title">
  <div class="glow"></div>
  <div class="wrap">
    <ol class="crumbs"><li><a href="index.html">Home</a></li><li aria-current="page">Pricing</li></ol>
    <h1 id="ph-title">Simple website prices. From £300.</h1>
    <p class="lead">Two fixed-price packages for businesses and organisations that need a good-looking, front-facing website. Anything extra, we talk it through and I quote it clearly.</p>
  </div>
</section>

<section aria-labelledby="pk-title">
  <div class="wrap">
    <div class="split-head reveal">
      <h2 id="pk-title">Choose your package</h2>
      <p class="lead">Both include custom design, a mobile-first build and a website you own outright. Professional adds more pages and the work that gets you found on Google.</p>
    </div>
    {packages()}
    {extras()}
  </div>
</section>

<section class="process" aria-labelledby="cmp-title">
  <div class="wrap">
    <div class="reveal">
      <h2 id="cmp-title">How my prices compare</h2>
      <p class="lead" style="margin-top:14px">Most businesses don't need a complex web app. They need a sharp, trustworthy front door, without paying agency rates for it.</p>
      <div class="compare" id="compare"></div>
      <p class="fine">Typical UK prices for a small custom website, from published 2026 guides by <a href="https://whito.co.uk/research/website-design-costs-uk/" rel="noopener" target="_blank">Whito</a> (five-page freelancer site) and <a href="https://www.expertsure.com/uk/web-design/website-design-costs-guide/" rel="noopener" target="_blank">ExpertSure</a> (London agencies).</p>
      <div class="not"><b>Not in the packages:</b> Stripe payments and checkout, logins or member areas, booking systems, and domain or hosting fees. All of these can be added as extras, priced after a quick chat.</div>
    </div>
  </div>
</section>

<section class="faq" id="faq" aria-labelledby="faq-title">
  <div class="wrap">
    <div class="reveal">
      <h2 id="faq-title">Questions, answered</h2>
      <p class="lead" style="margin-top:14px">Anything else? Send a message below and you'll get a straight answer.</p>
    </div>
    <div class="reveal">{faqh}</div>
  </div>
</section>'''
faqld={"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in FAQS]}
page('pricing.html','Website Design Prices UK | Packages from £300 | World Wide Websity',
 'Clear, fixed website design prices. Essential website £300 (up to 3 pages) or Professional website £550 (up to 6 pages with SEO and Google setup). Affordable web design for any UK business.',
 'Pricing page of a London web design studio with two fixed-price website packages, £300 Essential and £550 Professional, a list of optional extras, a price comparison with UK freelancers and agencies, FAQs and an enquiry form.',
 'pricing.html',pricing,[business,faqld,crumbs('Pricing','pricing.html')])
print('built')
