const $ = selector => document.querySelector(selector);
let savedData = {};
try { savedData = JSON.parse(localStorage.getItem('portfolio_data') || '{}') || {}; } catch {}
const data = mergePortfolioData(DEFAULT_DATA, savedData);
const visible = items => items.filter(item => item.visible !== false);
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function safeURL(value) {
  try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : ''; } catch { return ''; }
}
$('#about-name').textContent = data.about.name;
$('#about-bio').textContent = data.about.bio;
$('#hero-tagline').textContent = data.about.tagline;
const greeting = String(data.about.greeting || '').trim();
$('#hero-greeting').textContent = /\b(?:i['’]?m|i am)\s*[,!]?$/i.test(greeting) ? `${greeting} ${data.about.name}` : greeting;
for (const stat of data.about.stats || []) {
  const item = document.createElement('p');
  const label = String(stat.label || '');
  if (/projects built/i.test(label)) item.textContent = visible(data.projects).length + ' Projects';
  else if (/certifications/i.test(label)) item.textContent = visible(data.certifications).filter(c => !/google cloud arcade/i.test(c.title)).length + ' Certifications & programs';
  else if (/internship/i.test(label)) item.textContent = visible(data.experience).filter(e => /intern/i.test(e.title || '')).length + ' Internships';
  else item.textContent = stat.value + (stat.suffix || '') + ' ' + label;
  $('#about-stats').append(item);
}
$('.name').textContent = data.about.name;
$('.badge-name').textContent = data.about.name;
$('.badge-role').textContent = data.about.tagline;
const email = document.querySelector('#contact a[href^="mailto:"]');
email.textContent = data.contact.email + ' ↗';
email.href = 'mailto:' + data.contact.email;
$('#contact-phone').textContent = data.contact.phone;
$('#contact-phone').href = 'tel:' + String(data.contact.phone || '').replace(/[^+0-9]/g, '');
const footerLinks = document.querySelectorAll('footer a');
if (safeURL(data.contact.github)) footerLinks[0].href = safeURL(data.contact.github);
if (safeURL(data.contact.linkedin)) footerLinks[1].href = safeURL(data.contact.linkedin);
window.addEventListener('storage', event => { if (event.key === 'portfolio_data') location.reload(); });
const theme = $('select');
const siteMenu = $('#site-menu');
const menuToggle = $('.menu-toggle');
menuToggle.addEventListener('click', () => siteMenu.showModal());
$('.menu-close').addEventListener('click', () => siteMenu.close());
siteMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => siteMenu.close()));
siteMenu.addEventListener('click', event => { if (event.target === siteMenu) siteMenu.close(); });

const badge = $('.identity-badge');
const badgeMotion = $('.badge-motion');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
// Enhance pointer interactions only on devices with a fine pointer.
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)');
const cursor = document.querySelector('.dev-cursor');
if (finePointer.matches && !reducedMotion.matches && cursor) {
  let cursorFrame = 0, x = 0, y = 0;
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    x = event.clientX; y = event.clientY;
    cursor.classList.add('is-visible');
    document.documentElement.classList.add('custom-cursor-active');
    if (!cursorFrame) cursorFrame = requestAnimationFrame(() => {
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      cursorFrame = 0;
    });
    cursor.classList.toggle('is-interactive', !!event.target.closest('a, button, select, summary, input, textarea, .identity-badge'));
  }, {passive:true});
  const hideCursor = () => { cursor.classList.remove('is-visible'); document.documentElement.classList.remove('custom-cursor-active'); };
  document.addEventListener('pointerout', event => { if (!event.relatedTarget) hideCursor(); });
  window.addEventListener('blur', hideCursor);
  finePointer.addEventListener('change', event => { if (!event.matches) hideCursor(); });
  document.addEventListener('pointermove', event => {
    const card = event.target.closest('.project');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--tilt-x', `${((event.clientY - rect.top) / rect.height - .5) * -6}deg`);
    card.style.setProperty('--tilt-y', `${((event.clientX - rect.left) / rect.width - .5) * 6}deg`);
  }, {passive:true});
  document.addEventListener('pointerout', event => {
    const card = event.target.closest('.project');
    if (card && !card.contains(event.relatedTarget)) { card.style.removeProperty('--tilt-x'); card.style.removeProperty('--tilt-y'); }
  });
  let scrollFrame = 0;
  window.addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(() => {
      const hero = document.querySelector('.hero');
      if (hero && hero.getBoundingClientRect().bottom > 0) hero.style.setProperty('--hero-parallax', `${Math.min(window.scrollY * .12, 80)}px`);
      scrollFrame = 0;
    });
  }, {passive:true});
}
const highlights = document.querySelector('.highlights');
if (highlights && 'IntersectionObserver' in window && !reducedMotion.matches) {
  const counterObserver = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    counterObserver.disconnect();
    for (const counter of highlights.querySelectorAll('[data-count]')) {
      const target = Number(counter.dataset.count);
      const decimals = (counter.dataset.count.split('.')[1] || '').length;
      const start = performance.now();
      const tick = now => {
        const progress = Math.min((now - start) / 1100, 1);
        counter.textContent = (target * (1 - Math.pow(1 - progress, 3))).toFixed(decimals);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }, {threshold: .3});
  counterObserver.observe(highlights);
}
const tickerToggle = $('.ticker-toggle');
const tickerTrack = $('.roles-track');
function syncTicker() {
  if (reducedMotion.matches) {
    tickerTrack.classList.add('is-paused');
    tickerToggle.hidden = true;
  } else {
    tickerToggle.hidden = false;
    const paused = tickerToggle.getAttribute('aria-pressed') === 'true';
    tickerTrack.classList.toggle('is-paused', paused);
    tickerToggle.textContent = paused ? 'Play' : 'Pause';
  }
}
tickerToggle.addEventListener('click', () => {
  tickerToggle.setAttribute('aria-pressed', tickerToggle.getAttribute('aria-pressed') !== 'true');
  syncTicker();
});
reducedMotion.addEventListener('change', syncTicker);
syncTicker();
let angle = 0, velocity = 0, dragging = false, startX = 0, startAngle = 0, frame = 0;
function renderBadge() {
  badgeMotion.style.transform = 'rotate(' + angle + 'deg)';
}
function settleBadge() {
  if (dragging) return;
  velocity += -angle * 0.025;
  velocity *= 0.93;
  angle += velocity;
  renderBadge();
  if (Math.abs(angle) > 0.05 || Math.abs(velocity) > 0.05) frame = requestAnimationFrame(settleBadge);
  else { angle = 0; velocity = 0; renderBadge(); frame = 0; }
}
function releaseBadge() {
  if (!dragging) return;
  dragging = false;
  badge.classList.remove('is-dragging');
  if (reducedMotion.matches) { angle = 0; velocity = 0; renderBadge(); }
  else { cancelAnimationFrame(frame); frame = requestAnimationFrame(settleBadge); }
}
badge.addEventListener('pointerdown', event => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  dragging = true; startX = event.clientX; startAngle = angle; velocity = 0;
  cancelAnimationFrame(frame);
  badge.setPointerCapture(event.pointerId);
  badge.classList.add('is-dragging');
});
badge.addEventListener('pointermove', event => {
  if (!dragging) return;
  const next = Math.max(-24, Math.min(24, startAngle + (event.clientX - startX) * 0.12));
  velocity = Math.max(-2, Math.min(2, next - angle));
  angle = next;
  renderBadge();
});
badge.addEventListener('pointerup', releaseBadge);
badge.addEventListener('pointercancel', releaseBadge);
badge.addEventListener('lostpointercapture', releaseBadge);
badge.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  angle = event.key === 'ArrowLeft' ? -12 : 12;
  velocity = 0; renderBadge(); cancelAnimationFrame(frame);
  if (!reducedMotion.matches) frame = requestAnimationFrame(settleBadge);
  else { angle = 0; renderBadge(); }
});
function applyTheme() {
  document.documentElement.dataset.theme = theme.value;
  try { localStorage.setItem('palette', theme.value); } catch {}
}
try { theme.value = localStorage.getItem('palette') || 'doom'; } catch {}
applyTheme();
theme.onchange = applyTheme;

function rows(target, entries) {
  for (const [title, body] of entries) {
    const row = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = title;
    const p = document.createElement('p');
    p.textContent = body;
    row.append(summary,p);
    $(target).append(row);
  }
}
rows('#skills',visible(data.skills).map(s=>[s.title,(s.tags || []).join(' · ')]));
const journeyItems = [
  ...visible(data.experience).map(item => ({...item, kind:'Experience', organization:item.company})),
  ...visible(data.education).map(item => ({...item, kind:'Education', organization:item.institution}))
];
journeyItems.sort((a,b) => {
  const year = item => Number(String(item.date || '').match(/\b(?:19|20)\d{2}\b/)?.[0] || 0);
  return year(b) - year(a);
});
for (const item of journeyItems) {
  const row = document.createElement('article');
  row.className = 'timeline-row';
  const date = document.createElement('div');
  date.className = 'timeline-date';
  date.textContent = item.date || 'Date to be added';
  const content = document.createElement('div');
  content.className = 'timeline-content';
  const type = document.createElement('span');
  type.className = 'timeline-type';
  type.textContent = item.kind;
  const title = document.createElement('h3');
  title.textContent = item.title || '';
  const organization = document.createElement('p');
  organization.className = 'timeline-org';
  organization.textContent = item.organization || '';
  content.append(type,title,organization);
  if (item.kind === 'Experience' && Array.isArray(item.points) && item.points.length) {
    const list = document.createElement('ul');
    list.className = 'timeline-points';
    for (const point of item.points.filter(Boolean)) {
      const entry = document.createElement('li');
      entry.textContent = String(point).replace(/^\s*[•▪]\s*/, '');
      list.append(entry);
    }
    content.append(list);
  }
  if (item.kind === 'Education') {
    if (item.gpa) {
      const score = document.createElement('p');
      score.className = 'timeline-score';
      score.textContent = item.gpa;
      content.append(score);
    }
    if (item.details) {
      const coursework = document.createElement('p');
      coursework.className = 'timeline-coursework';
      coursework.textContent = 'Relevant coursework: ' + item.details;
      content.append(coursework);
    }
  }
  row.append(date,content);
  $('#history').append(row);
}
for (const certificate of visible(data.certifications)) {
  if (/google cloud arcade/i.test(certificate.title)) continue;
  const card = document.createElement('article');
  card.className = 'credential-card';
  const issuer = document.createElement('small');
  issuer.textContent = /^NPTEL IIIT KHARAGPUR$/i.test((certificate.issuer || '').trim()) ? 'NPTEL' : certificate.issuer || 'Credential';
  const title = document.createElement('h4');
  title.textContent = certificate.title;
  card.append(issuer, title);
  const description = certificate.description || ({'nlp':'Covers approaches to processing and understanding human language.', 'computer vision':'Covers methods for understanding and analyzing images.'})[(certificate.title || '').trim().toLowerCase()];
  if (description) { const detail = document.createElement('p'); detail.textContent = description; card.append(detail); }
  const url = safeURL(certificate.credentialUrl || '');
  if (url) {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'credential-link';
    link.textContent = 'Show credential ↗';
    card.append(link);
  }
  $('#awards').append(card);
}
const defaultNotes = [
 ['How six agents review a research question','A planner splits a question into searches. The researcher gathers papers from arXiv, while the reviewer checks their relevance. The trend analyst looks for recurring ideas. A writer combines the evidence and a critic checks the draft. A useful test is to pick one claim and follow it back to the paper. A fluent summary alone cannot tell you whether that link holds.'],
 ['Why a traffic forecast needs a time split','A random split can put observations from the same week into both training and validation. That makes it hard to tell whether a model can predict a later period. Holding out the latest dates exposes a problem with tree models. Beyond the largest observed time value, the prediction can stay flat. A linear correction can extend a trend, but it also needs testing when the trend reverses.'],
 ['What a crop yield explanation can tell you','SHAP breaks a prediction into contributions relative to a baseline. If rainfall contributes positively, the model associated those conditions with a higher yield for this example. That alone does not show that adding more water will improve the harvest. Soil, temperature and season can all change the interpretation.']
];
rows('#notes', Array.isArray(savedData.blog) ? visible(data.blog).map(post => [post.title, post.description + (post.status === 'coming_soon' ? ' · Coming soon' : '')]) : defaultNotes);
function choices(target, options, change) {
  for(const label of Object.keys(options)){
    const b=document.createElement('button');
    b.textContent=label;
    b.onclick=()=>{
      for(const item of $(target).children) item.setAttribute('aria-pressed',item===b);
      change(options[label]);
    };
    $(target).append(b);
  }
  $(target).firstChild.click();
}
const labSlides = [...document.querySelectorAll('.lab-slide')];
const labControls = $('.lab-controls');
let labIndex = 0;
function showLabSlide(index) {
  labIndex = (index + labSlides.length) % labSlides.length;
  labSlides.forEach((slide, i) => { slide.hidden = i !== labIndex; });
  $('.lab-counter').textContent = (labIndex + 1).toString().padStart(2, '0') + ' / ' + labSlides.length.toString().padStart(2, '0');
}
if (labSlides.length > 1) {
  labControls.hidden = false;
  $('.lab-prev').addEventListener('click', () => showLabSlide(labIndex - 1));
  $('.lab-next').addEventListener('click', () => showLabSlide(labIndex + 1));
  showLabSlide(0);
}
const modal=$('#project-dialog');
$('#project-dialog button').onclick=()=>modal.close();
const github='https://github.com/Jaswanth258/';
const sources={8:'AI-Data-Centre-EPC-Platform',5:'aadhya',7:'relay-campaign-events-submission',9:'Duality_Hackathon_FinalDraft_DeepThinkers',10:'PRODIGY_ML_05',1:'ai-research-agent',2:'AgriYield-Predictor-Forecasting-Crop-Yield-Using-Environmental-and-Soil-Data',3:'Trafic-Demand-Prediction',4:'f1-race-prediction',6:'HMCPortal'};
function matchingDefaultProject(project) {
  const name = String(project.title || '').trim().toLowerCase();
  if (/^(ai research agent|agentic research bot)$/.test(name)) return DEFAULT_DATA.projects.find(p => p.title === 'Agentic Research Bot');
  if (/^aadhya(?: health triage system)?$/.test(name)) return DEFAULT_DATA.projects.find(p => p.title === 'Aadhya Health Triage System');
  return DEFAULT_DATA.projects.find(p => p.title.trim().toLowerCase() === name);
}
function repositoryURL(value) {
  const url = safeURL(value);
  if (!url) return '';
  const parsed = new URL(url);
  if (parsed.hostname.toLowerCase() === 'github.com' && parsed.pathname.split('/').filter(Boolean).length < 2) return '';
  return url;
}
function links(project){
  const fallback = matchingDefaultProject(project);
  const source = repositoryURL(project.github) || repositoryURL(fallback?.github);
  let demo = safeURL(project.demo);
  if (fallback?.title === 'Agentic Research Bot' && demo === 'https://ai-research-agent-mg05.onrender.com/') demo = '';
  if (!demo && ['Agentic Research Bot', 'AgriYield Predictor'].includes(fallback?.title)) demo = safeURL(fallback.demo);
  return '<div class="links">'+(demo?'<a class="demo-link" target="_blank" rel="noopener noreferrer" href="'+escapeHTML(demo)+'">Live demo ↗</a>':'')+
    (source?'<a class="source-link" target="_blank" rel="noopener noreferrer" href="'+escapeHTML(source)+'">Source code ↗</a>':'')+'</div>';
}
const results=[
  ['F1 Race Prediction','3.095 MAE · Kaggle public leaderboard',sources[4]],
  ['Traffic Demand Prediction','91.590 · Public leaderboard, CatBoost + LightGBM blend',sources[3]],
  ['Duality Hackathon','DeepThinkers · Image segmentation','Duality_Hackathon_FinalDraft_DeepThinkers']
];
for(const [title,score,repo] of results){
  rows('#results',[[title,score]]);
  const a=document.createElement('a');
  a.href=github+repo;
  a.textContent='View submission ↗';
  a.className='links';
  $('#results').lastChild.append(a);
}
function artwork(id){
  if(id===2)return '<img src="assets/aerial_farm.png" alt="Aerial view of cultivated fields" loading="lazy">';
  const shapes={
    1:'<path d="M115 180L240 85H365L485 180 365 275H240Z M240 85V275L365 85V275Z"/>'+[[115,180],[240,85],[365,85],[485,180],[365,275],[240,275]].map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="32" fill="#123829"/><text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" fill="white" stroke="none" font-size="17">0'+(i+1)+'</text>').join(''),
    3:'<path d="M90 65V285H520 M90 220H520M90 155H520M90 90H520" opacity=".3"/><path stroke="#aad6ff" stroke-width="6" d="M100 254L180 210 260 152 340 69 420 67 500 98"/><circle cx="420" cy="67" r="10" fill="#fff"/><text x="355" y="235" fill="white" stroke="none" font-size="45">91.590</text>',
    4:'<path stroke="#fff" stroke-width="18" d="M120 258Q55 240 116 190L390 65Q425 50 457 87L510 158Q530 192 470 190L330 157Q296 152 271 200L241 267Q225 299 190 282Z"/><path stroke="#ff5533" stroke-width="22" d="M275 118L317 99"/>',
    5:Array.from({length:55},(_,i)=>{const h=12+Math.abs(Math.cos(i*.25)*Math.sin(i*.12))*110;return '<path stroke="#a3e9c2" stroke-width="4" d="M'+(84+i*8)+' '+(180-h)+'v'+2*h+'"/>'}).join(''),
    6:'<path d="M90 290H510M120 290V115L300 40 480 115V290M275 290V232H325V290"/>'+Array.from({length:14},(_,i)=>'<rect x="'+(151+i%7*45)+'" y="'+(126+Math.floor(i/7)*52)+'" width="25" height="30" fill="#fae1a3"/>').join(''),
    8:'<path d="M165 50H360L430 120V310H165Z M360 50V120H430 M205 145H325M205 182H390M205 220H300M205 258H273"/><circle cx="393" cy="245" r="55" fill="#205446"/><path d="M363 245l20 20 40-45" stroke-width="9"/>',
    9:'<path fill="#ecb15d" d="M0 220L180 70 325 220 485 90 600 205V360H0Z"/><path fill="#365a44" d="M0 198L180 255 440 180 600 235V360H0Z"/><path fill="#df8265" d="M286 224L328 214 520 360H75Z"/>',
    10:'<circle cx="300" cy="180" r="120"/><circle cx="300" cy="180" r="94"/><path d="M155 70V290M125 70V130Q155 165 185 130V70M455 290V70Q400 180 455 185"/><path fill="#b0c77d" d="M250 235Q215 93 360 115Q380 245 250 235Z"/><path d="M230 252L332 148"/>',
    7:'<path d="M100 90H180L270 180 180 270H100M100 180H500M460 140L500 180 460 220" stroke-width="7"/><circle cx="270" cy="180" r="43" fill="#10251f"/><path d="M250 180l15 15 28-32" stroke="#abdea6" stroke-width="7"/>'
  };
  return '<svg aria-hidden="true" viewBox="0 0 600 360"><g fill="none" stroke="white" stroke-width="3" stroke-linejoin="round">'+(shapes[id] || '<circle cx="300" cy="180" r="100"/><path d="M235 180h130M300 115v130"/>')+'</g></svg>';
}
choices('#filters',Object.fromEntries(['Featured','All','AI agents','Full stack','Machine learning','Computer vision','Backend','Research','Competitions'].map(label=>[label,label])),filter=>{
  $('#projects').replaceChildren();
  if(filter==='Research'||filter==='All'){
    const link=document.createElement('a');
    link.className='study';
    link.href='#research';
    link.textContent='Ongoing research · Evidence-grounded hallucination detection ↓';
    $('#projects').append(link);
  }
  const legacyCategories = {ai:'AI agents', ml:'Machine learning', fullstack:'Full stack', vision:'Computer vision', tool:'Backend'};
  // Match saved admin entries by name or repository: their IDs may differ from defaults.
  const featuredOrder = [
    {id: 1, match: /agentic research|ai-research-agent/i},
    {id: 5, match: /aadhya|health triage/i},
    'research',
    {id: 2, match: /agri\s*yield/i},
    {id: 10, match: /food.*(calorie|recognition)|prodigy_ml_05/i}
  ];
  const entries = filter === 'Featured'
    ? featuredOrder.map(item => item === 'research'
      ? {id:'research', title:'Evidence-Grounded Hallucination Detection', badge:'Ongoing research', description:'Investigating how retrieval and evidence verification affect hallucination detection.', tech:[], highlights:[], visible:true}
      : data.projects.find(project => item.match.test(`${project.title || ''} ${project.github || ''}`))
        || DEFAULT_DATA.projects.find(project => project.id === item.id)).filter(Boolean)
    : data.projects;
  for(const p of visible(entries)){
    const categories = [...(p.categories || []), legacyCategories[p.category], p.badge];
    if(filter!=='Featured' && filter!=='All' && !categories.includes(filter)) continue;
    const b=document.createElement('button');
    b.className='project';
    b.style.setProperty('--tone',['#164631','#98502b','#273353','#742c2c','#222','#456372','#195645','#303c52','#243951','#773929'][p.id-1] || '#164631');
    b.innerHTML='<div class="art">'+artwork(p.id)+'</div>'+escapeHTML(p.title)+' ↗';
    b.onclick=()=>{
      if (p.id === 'research') { location.hash = 'research'; return; }
      $('#project-dialog article').innerHTML='<small>'+escapeHTML(p.badge)+'</small><h3>'+escapeHTML(p.title)+'</h3><p>'+escapeHTML(p.description || 'Project details coming soon.')+'</p><ul>'+(p.highlights || []).map(t=>'<li>'+escapeHTML(t)+'</li>').join('')+'</ul><p>'+escapeHTML((p.tech || []).join(' · '))+'</p>';
      $('#project-dialog article').insertAdjacentHTML('beforeend',links(p));
      modal.showModal();
    };
    const card=document.createElement('div');
    const caption=document.createElement('p');
    caption.textContent=p.description || 'Project details coming soon.';
    card.append(b,caption);
    if (p.id === 'research') {
      const researchLink = document.createElement('a');
      researchLink.href = '#research';
      researchLink.className = 'lab-link';
      researchLink.textContent = 'Explore the research ↓';
      card.append(researchLink);
    } else card.insertAdjacentHTML('beforeend',links(p));
    $('#projects').append(card);
  }
});
if ($('#contact-form').dataset.formspreeId.trim()) {
  $('.contact-note').textContent = 'Your message will be sent directly.';
}
$('#contact-form').onsubmit=async event=>{
  event.preventDefault();
  const form=event.target, button=form.querySelector('button'), status=form.querySelector('[role="status"]');
  const formId = form.dataset.formspreeId.trim();
  if (formId) {
    if (!/^[a-zA-Z0-9]+$/.test(formId)) {
      status.textContent = 'The contact form is unavailable. Please use the email link instead.';
      return;
    }
    button.disabled = true;
    status.textContent = 'Sending…';
    try {
      const response = await fetch('https://formspree.io/f/' + formId, {
        method: 'POST',
        body: new FormData(form),
        headers: {'Accept': 'application/json'}
      });
      if (!response.ok) throw new Error('Submission failed');
      status.textContent = 'Message sent. Thank you for getting in touch.';
      form.reset();
    } catch {
      status.textContent = 'Your message could not be sent. Please try again or use the email link.';
    } finally {
      button.disabled = false;
    }
    return;
  }
  if (location.hostname.endsWith('.github.io')) {
    const fields = new FormData(form);
    const subject = 'Portfolio inquiry from ' + fields.get('name');
    const body = 'Name: ' + fields.get('name') + '\nEmail: ' + fields.get('email') + '\n\n' + fields.get('message');
    window.location.href = 'mailto:' + encodeURIComponent(data.contact.email) + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    form.querySelector('[role="status"]').textContent = 'Your email app should open with a draft. Please send it there.';
    return;
  }
  button.disabled=true;
  status.textContent='Sending…';
  try {
    const response=await fetch('/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
    if(!response.ok || !(await response.json()).saved) throw Error();
    status.textContent='Thanks! Your message was received.';
    form.reset();
  } catch {status.textContent='Could not save your message. Please use the email link instead.';}
  finally {button.disabled=false;}
};

// Reveal items as they enter from either edge of the viewport.
if ('IntersectionObserver' in window) {
  const selector = 'main section > small, main section > h2, .services-intro, .service-list article, .approach, .principles-grid article, .experiments figure, .timeline-row, #skills details, .achievement-grid article, #awards article, #notes details, #projects > div, #contact > div, #contact > form, .lab-carousel';
  const observed = new WeakSet();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const element = entry.target;
      if (entry.isIntersecting) {
        element.classList.remove('reveal-above', 'reveal-below');
      } else {
        const rect = entry.boundingClientRect;
        element.classList.toggle('reveal-above', rect.bottom <= 0);
        element.classList.toggle('reveal-below', rect.top >= window.innerHeight);
      }
    }
  }, {threshold: 0});
  function observeReveals(root = document) {
    root.querySelectorAll(selector).forEach(element => {
      if (observed.has(element)) return;
      observed.add(element);
      const rect = element.getBoundingClientRect();
      if (rect.top >= window.innerHeight) element.classList.add('reveal-below');
      else if (rect.bottom <= 0) element.classList.add('reveal-above');
      element.classList.add('scroll-reveal');
      observer.observe(element);
    });
  }
  observeReveals();
  new MutationObserver(() => observeReveals($('#projects'))).observe($('#projects'), {childList:true});
}

