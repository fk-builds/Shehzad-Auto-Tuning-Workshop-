/* ===== Shehzad Auto — shared site logic + CMS content layer ===== */
var SA_SUPABASE_URL = 'https://ofbqnflccqqaskryytct.supabase.co';
var SA_SUPABASE_KEY = 'sb_publishable_sYdTIMI4X7j9alI6PDxWOg_rSl_chMA';
function initSupabaseClient(){
  if (!window.SA_DB && window.supabase && window.supabase.createClient) {
    window.SA_DB = window.supabase.createClient(SA_SUPABASE_URL, SA_SUPABASE_KEY);
  }
  return window.SA_DB || null;
}

var DEFAULT_CONTENT = {
  brand_top: "Shehzad",
  brand_sub: "Auto Tuning Workshop",
  c_email: "shehzadautotuningworkshop@gmail.com",
  m1_phone: "0305-9386182",
  m2_phone: "0345-9387182",
  m1_wa: "923059386182",
  m2_wa: "923459387182",
  nav_btn: "Book Diagnostic",
  hero_image: "__CAR__",
  hero_badge: "Japanese & Local Cars Specialist",
  scene_subtitle: "Explore our workshop. Select a point to learn more.",
  hero_l1: "Full Computerized",
  hero_l2: "Tuning",
  hero_l3: "& EFI Specialist",
  hero_c1: "Computerized Engine Tuning",
  hero_c2: "EFI Repair",
  hero_c3: "Engine Warning Light & Missing Specialist",
  hero_btn1: "Book Scan",
  hero_btn2: "Call Now",
  h_services: "Our Core",
  h_services_red: "Services",
  h_services_sub: "Expert care for your vehicle's performance, efficiency and reliability.",
  h_machinery: "Machinery &",
  h_machinery_red: "Equipment",
  h_machinery_sub: "Launch X431 master computer, ASNU ultrasonic injector bench, and full diagnostic setup — professional machinery for professional results.",
  loc_title: "Our",
  loc_title_red: "Location",
  loc_sub: "Find us on Google Maps for easy directions.",
  loc_btn: "Open in Google Maps",
  visit_title: "Visit Our Workshop",
  visit_sub: "Professional service, trusted by car owners in the region.",
  visit_i1: "All Japanese & Local Cars",
  visit_i2: "Expert Technicians",
  foot_tagline: "Tuning Today — Better Tomorrow",
  fb_link: "https://wa.me/923059386182",
  ig_link: "https://wa.me/923059386182",
  yt_link: "https://wa.me/923059386182",
  tt_link: "https://wa.me/923059386182",
  h_about: "About the",
  h_about_red: "Workshop",
  sub_about: "Fifteen years on the bench in Karachi — a workshop where every claim is backed by scanner data and every job ends with a clean zero-fault report.",
  h_contact: "Contact",
  h_contact_red: "Us",
  sub_contact: "One call to a master technician — not a call center. We answer, we explain the data, and we quote before any work begins.",
  h_gallery: "Workshop",
  h_gallery_red: "Gallery",
  h_packages: "7-Step",
  h_packages_red: "Package & Pricing",
  sub_packages: "No unexpected invoices. Every package includes a full pre-inspection report and final computer verification.",
  h_protocol: "The 4-Step",
  h_protocol_red: "Protocol",
  s1n: "15+", s1l: "Years of<br>Experience", s2n: "X431", s2l: "Launch &<br>ASNU Tech", s3n: "100%", s3l: "Genuine<br>Diagnosis", s4n: "24h", s4l: "Same-Day<br>Delivery",
  c_addr: "Main Auto Workshop District, Sector 11, North Karachi / Central Auto Hub, Karachi, Pakistan.",
  c_hours: "Monday – Saturday: 9:00 AM – 9:00 PM (Sunday closed for maintenance).",
  c_amen: "Air-conditioned customer waiting lounge with Wi-Fi, 6-vehicle secure parking zone, and hydraulic lifts.",
  pkg1_t: "Basic Computer Scan", pkg1_price: "1,500", pkg1_per: "/ inspection",
  pkg1_f: "Full OBD-II ECU system scan\nDTC fault code reading & erase\nEngine check light diagnosis\nLive sensor health consultation",
  pkg2_t: "Complete EFI & Throttle Service", pkg2_price: "4,500", pkg2_per: "/ vehicle",
  pkg2_f: "All basic computer scan features\nUltrasonic fuel injector bath\nElectronic throttle body decoking\nMAF & MAP sensor chemical cleansing\nTarget idle RPM computer relearn",
  pkg3_t: "7-Step Signature Master Package", pkg3_price: "7,500", pkg3_per: "/ comprehensive",
  pkg3_f: "Full complete EFI & throttle overhaul\nSpark plugs inspection, clean & re-gap\nCatalytic converter chemical backwash\nFuel pressure regulator & pump telemetry\nUstaad Shahzad dynamic road validation",
  m1_name: "Shahzad Ustaad", m1_role: "Lead Diagnostician",
  m1_spec: "18+ years · Japanese JDM & Hybrid EFI systems",
  m1_bio: "Master diagnostician specializing in ECU communication protocols, fuel trim recovery, catalytic converter flow calibration, and complex intermittent wiring faults.",
  m1_image: "__T1__",
  m2_name: "Asif Ustaad", m2_role: "Mechanical Tuner",
  m2_spec: "16+ years · Engine overhaul & valve calibration",
  m2_bio: "Expert mechanical specialist in throttle actuation assemblies, intake manifold decoking, spark gap indexing, and deep valvetrain knock prevention.",
  m2_image: "__T2__",
  services: [
    { t: "Computer Engine Tuning", p: "Better performance\nImproved fuel economy\nSmoother driving", ic: "cpu" },
    { t: "OBD Diagnostics", p: "Error code reading\nLive data monitoring\nCheck engine light off", ic: "scan" },
    { t: "EFI Repair", p: "Injector issues\nSensor problems\nFuel EFI system check", ic: "wrench" },
    { t: "Fuel Average Boost", p: "Optimized fuel delivery\nBetter mileage\nMore power", ic: "fuel" },
    { t: "Throttle/Injector Cleaning", p: "Clean injectors & throttle body\nSmooth idle\nStable performance", ic: "drop" },
    { t: "Engine Missing Solutions", p: "Fix misfire issues\nBetter combustion\nPower restoration", ic: "piston" }
  ],
  steps: [
    { t: "Drive-in & OBD Scanner Check", d: "Master computer scans all control modules (ECU, TCU, ABS). DTC live fault codes, AFR fuel trims, and throttle voltages are read directly in your presence.", n: "Duration · 15–20 Mins" },
    { t: "Ultrasonic Flow & Throttle Bath", d: "Injectors dismounted and subjected to digital ultrasonic fluid bath. Spray atomization and volumetric balance calibrated alongside electronic throttle body deep-scrub.", n: "ASNU Spray Bench Tested" },
    { t: "Electronic Relearn & Calibration", d: "Target idle RPM adaptation, O2 sensor trims, TPS sensor angle relearn, and ignition advance recalibration executed via genuine Launch X431 diagnostics computer.", n: "OEM Sensor Match" },
    { t: "Live Road Test & Handover", d: "Rigorous dynamic road validation with Shehzad or Asif Ustaad. Throttle responsiveness, zero hesitation or jerks confirmed, and a clean zero-fault report delivered.", n: "Zero Check Light Guaranteed" }
  ],
  gallery: ["__CAR__", "__HERO__", "__T1__", "__T2__"]
};
var C = {};
function loadContent(){
  C = JSON.parse(JSON.stringify(DEFAULT_CONTENT));
  try { var s = localStorage.getItem('sa_content'); if (s) { var u = JSON.parse(s); for (var k in u) if (k in C) C[k] = u[k]; } } catch(e){}
}
async function loadRemoteContent(){
  var db = initSupabaseClient(); if (!db) return;
  try {
    var res = await db.from('site_content').select('content').eq('id', 1).maybeSingle();
    if (res.error) { console.warn('Supabase content read failed:', res.error.message); return; }
    var data = res.data && res.data.content;
    if (data && typeof data === 'object' && !Array.isArray(data)) {
      Object.keys(data).forEach(function(k){ if (k in C) C[k] = data[k]; });
      try { localStorage.setItem('sa_content', JSON.stringify(data)); } catch(e){}
    }
  } catch(e) { console.warn('Supabase content unavailable:', e); }
}
function padN(n){ return (n < 10 ? '0' : '') + n; }
var SERVICE_ICONS = {
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"/></svg>',
  scan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M6 10h2.5l1.5-2.5 2 5 1.5-2.5H17"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  fuel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22h12M4 9h10M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.8a2 2 0 0 0-.6-1.4L18 5"/></svg>',
  drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>',
  piston: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v4l3 4H6l3-4z"/><path d="M12 11v6M8 21h8M12 17v4"/></svg>'
};
function gridHTML(kind, arr){
  var out = '';
  if (kind === 'services') {
    for (var i = 0; i < arr.length; i++) {
      var pts = String(arr[i].p || '').split('\n').map(function(x){ return '<li>' + x + '</li>'; }).join('');
      out += '<div class="svc"><span class="svc-ic">' + (SERVICE_ICONS[arr[i].ic] || SERVICE_ICONS.cpu) + '</span><div class="svc-b"><h3>' + arr[i].t + '</h3><ul>' + pts + '</ul></div><a class="svc-go" href="' + (kind === 'services' ? 'machinery.html' : '#') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a></div>';
    }
  } else if (kind === 'steps') {
    for (var j = 0; j < arr.length; j++) out += '<div class="hcell"><h3>' + arr[j].t + '</h3><p>' + arr[j].d + '</p><div class="note">' + arr[j].n + '</div></div>';
  } else if (kind === 'gallery') {
    for (var g = 0; g < arr.length; g++) out += '<div class="g-item"><img src="' + arr[g] + '" alt="Workshop photo"></div>';
  }
  return out;
}
function applyContent(){
  document.querySelectorAll('[data-bind]').forEach(function(el){
    var k = el.getAttribute('data-bind');
    if (!(k in C)) return;
    if (el.tagName === 'UL') { el.innerHTML = String(C[k]).split('\n').map(function(t){ return '<li>' + t + '</li>'; }).join(''); }
    else el.innerHTML = C[k];
  });
  document.querySelectorAll('[data-bind-img]').forEach(function(el){
    var k = el.getAttribute('data-bind-img');
    if (k in C && C[k]) el.src = C[k];
  });
  document.querySelectorAll('[data-bind-href]').forEach(function(el){
    var k = el.getAttribute('data-bind-href');
    if (!(k in C)) return;
    var v = String(C[k]);
    if (k.indexOf('phone') !== -1) el.href = 'tel:' + v.replace(/[^0-9+]/g,'');
    else if (k.indexOf('wa') !== -1 && k.indexOf('link') === -1) el.href = 'https://wa.me/' + v;
    else if (k === 'c_email') el.href = 'mailto:' + v;
    else if (k.indexOf('link') !== -1) el.href = v;
  });
  document.querySelectorAll('[data-grid]').forEach(function(el){
    var kind = el.getAttribute('data-grid');
    el.innerHTML = gridHTML(kind, C[kind] || []);
  });
  renderHeroShowcase();
  renderWorkshopScene();
}
function renderWorkshopScene(){
  var points = Array.prototype.slice.call(document.querySelectorAll('[data-scene-point]'));
  if (!points.length) return;
  var detail = document.querySelector('[data-scene-detail]');
  var title = document.querySelector('[data-scene-title]');
  var copy = document.querySelector('[data-scene-copy]');
  var link = document.querySelector('[data-scene-link]');
  var notes = document.querySelector('[data-scene-notes]');
  var serviceForPoint = [0, 2, 1, -1];
  var destinations = ['machinery.html', 'machinery.html', 'machinery.html', 'packages.html'];
  var leaveTimer;
  function contentAt(index, pin){
    var serviceIndex = serviceForPoint[index];
    var service = serviceIndex >= 0 ? (C.services || [])[serviceIndex] : null;
    var name = service ? service.t : (C.pkg3_t || 'Workshop Packages');
    var description = service ? service.p : (C.pkg3_f || C.sub_packages || 'Explore our workshop service packages.');
    title.textContent = name;
    copy.textContent = String(description).replace(/\n/g, ' · ');
    link.setAttribute('href', destinations[index]);
    detail.hidden = false;
    points.forEach(function(point, i){
      point.classList.toggle('active', i === index);
      point.setAttribute('aria-expanded', i === index ? 'true' : 'false');
    });
    detail.dataset.pinned = pin ? 'true' : 'false';
  }
  function hide(){
    if (detail.dataset.pinned === 'true') return;
    detail.hidden = true;
    points.forEach(function(point){ point.classList.remove('active'); point.setAttribute('aria-expanded', 'false'); });
  }
  points.forEach(function(point, index){
    point.addEventListener('pointerenter', function(){ clearTimeout(leaveTimer); contentAt(index, false); });
    point.addEventListener('focus', function(){ clearTimeout(leaveTimer); contentAt(index, false); });
    point.addEventListener('click', function(){ contentAt(index, true); });
    point.addEventListener('pointerleave', function(){ leaveTimer = setTimeout(hide, 260); });
    point.addEventListener('blur', function(){ if (!detail.matches(':hover')) leaveTimer = setTimeout(hide, 260); });
  });
  detail.addEventListener('pointerenter', function(){ clearTimeout(leaveTimer); });
  detail.addEventListener('pointerleave', function(){ leaveTimer = setTimeout(hide, 260); });
  document.querySelector('[data-scene-close]').addEventListener('click', function(){ detail.dataset.pinned = 'false'; hide(); });
  document.addEventListener('keydown', function(event){ if (event.key === 'Escape') { detail.dataset.pinned = 'false'; hide(); } });
  if (notes) {
    notes.replaceChildren();
    for (var i = 0; i < 4; i++) {
      var service = (C.services || [])[i];
      var item = document.createElement('article'); item.className = 'scene-note';
      var heading = document.createElement('h3'); heading.textContent = service ? service.t : (i === 3 ? 'Workshop Packages' : 'Workshop Services');
      var text = document.createElement('p'); text.textContent = service ? String(service.p || '').split('\n').slice(0, 2).join(' · ') : (C.sub_packages || 'Professional care from experienced technicians.');
      item.append(heading, text); notes.appendChild(item);
    }
  }
}
function renderHeroShowcase(){
  var track = document.querySelector('[data-hero-cards]');
  if (!track) return;
  var photos = Array.isArray(C.gallery) ? C.gallery.filter(function(url){ return typeof url === 'string' && url.trim(); }) : [];
  if (!photos.length && C.hero_image) photos = [C.hero_image];
  if (!photos.length) return;
  var loopPhotos = photos.concat(photos);
  track.innerHTML = loopPhotos.map(function(url, i){
    return '<div class="hero-card glass-card"><img src="'+String(url).replace(/&/g,'&amp;').replace(/\"/g,'&quot;')+'" alt="Featured workshop car '+(i % photos.length + 1)+'" loading="lazy"><span class="hero-card-shine"></span></div>';
  }).join('');
  track.style.setProperty('--reel-duration', Math.max(18, photos.length * 5) + 's');
  var fallback = document.querySelector('.hero-fallback');
  if (fallback) fallback.style.display = 'none';
}
function saveContent(patch){
  try {
    var cur = {};
    var s = localStorage.getItem('sa_content'); if (s) cur = JSON.parse(s);
    for (var k in patch) { cur[k] = patch[k]; if (k in C) C[k] = patch[k]; }
    localStorage.setItem('sa_content', JSON.stringify(cur));
    var db = initSupabaseClient();
    if (db) {
      db.auth.getSession().then(function(sess){
        var user = sess.data && sess.data.session && sess.data.session.user;
        if (!user) { toast('Sign in to sync changes to the website'); return; }
        return db.from('site_content').update({ content: C, updated_by: user.id, updated_at: new Date().toISOString() }).eq('id', 1)
          .then(function(r){ if (r.error) { console.error(r.error); toast('Cloud save failed — please retry'); } });
      }).catch(function(e){ console.error(e); toast('Cloud save failed — please retry'); });
    }
    return true;
  } catch(e){ alert('Storage full — use a smaller image or an image link.'); return false; }
}

/* storage helpers */
function store(key, arr){ try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch(e){ return arr; } }
function pushStore(key, item){ var a = store(key); a.unshift(item); try { localStorage.setItem(key, JSON.stringify(a)); } catch(e){ alert('Browser storage full.'); } return a; }
function saveStore(key, arr){ try { localStorage.setItem(key, JSON.stringify(arr)); } catch(e){} }
function uid(){ return 'id' + Date.now() + Math.floor(Math.random()*999); }

/* toast */
var toastEl = null, toastTimer = null;
function toast(msg){
  if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; document.body.appendChild(toastEl); }
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, 2600);
}

/* drawer */
function initDrawer(){
  var ov = document.getElementById('overlay'), dr = document.getElementById('drawer');
  if (!ov || !dr) return;
  function open(){ ov.classList.add('show'); dr.classList.add('show'); document.body.style.overflow = 'hidden'; }
  function close(){ ov.classList.remove('show'); dr.classList.remove('show'); document.body.style.overflow = ''; }
  document.querySelectorAll('[data-open-drawer]').forEach(function(b){ b.addEventListener('click', open); });
  ov.addEventListener('click', close);
  document.querySelectorAll('.d-close').forEach(function(b){ b.addEventListener('click', close); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') close(); });
}

/* forms */
function bindForms(){
  document.querySelectorAll('form[data-form]').forEach(function(f){
    f.addEventListener('submit', async function(ev){
      ev.preventDefault();
      var d = {};
      new FormData(f).forEach(function(v, k){ d[k] = String(v).trim(); });
      if (!d.name || !d.phone) { toast('Name & phone required'); return; }
      var db = initSupabaseClient();
      if (!db) { toast('Database is loading — please try again'); return; }
      var payload, table;
      if (f.getAttribute('data-form') === 'booking') {
        table = 'site_bookings';
        payload = { customer_name:d.name, phone:d.phone, package_name:d.service || 'Workshop appointment', preferred_date:d.date || null, preferred_time:null, notes:[d.car ? 'Car: '+d.car : '', d.notes || ''].filter(Boolean).join(' — ') || null, status:'new' };
      } else {
        table = 'site_messages';
        payload = { customer_name:d.name, phone:d.phone || null, email:d.email || null, subject:null, message:d.message || '', status:'new' };
      }
      var result = await db.from(table).insert(payload);
      if (result.error) { console.error(result.error); toast('Could not send — please call the workshop'); return; }
      toast(f.getAttribute('data-form') === 'booking' ? 'Booking received — we will call to confirm' : 'Message sent — thank you');
      f.reset();
    });
  });
}

document.addEventListener('DOMContentLoaded', function(){
  loadContent();
  window.SA_READY = (async function(){
    initSupabaseClient();
    await loadRemoteContent();
    applyContent();
    initDrawer();
    bindForms();
    document.querySelectorAll('[data-year]').forEach(function(el){ el.textContent = new Date().getFullYear(); });
  })();
});
