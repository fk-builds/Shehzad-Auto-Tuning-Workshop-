#!/usr/bin/env python3
"""Build self-contained pages for Shehzad Auto Tuning Workshop (workshop-red design)."""
import base64, io, os
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))

def b64_png(p):
    buf = io.BytesIO(); Image.open(p).save(buf, 'PNG'); return base64.b64encode(buf.getvalue()).decode()
def b64_jpg(p, w, q=83):
    im = Image.open(p).convert('RGB')
    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'JPEG', quality=q); return base64.b64encode(buf.getvalue()).decode()
def b64_sq(p, s=640, q=84):
    im = Image.open(p).convert('RGB'); w, h = im.size; m = min(w, h)
    im = im.crop(((w-m)//2, (h-m)//2, (w+m)//2, (h+m)//2)).resize((s, s), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'JPEG', quality=q); return base64.b64encode(buf.getvalue()).decode()

LOGO = 'data:image/png;base64,' + b64_png(f'{ROOT}/logo2.png')
CAR = 'data:image/jpeg;base64,' + b64_jpg(f'{ROOT}/imgs/car.jpg', 1400, 84)
HERO = 'data:image/jpeg;base64,' + b64_jpg(f'{ROOT}/imgs/hero.jpg', 1100)
T1 = 'data:image/jpeg;base64,' + b64_sq(f'{ROOT}/imgs/tech1.jpg')
T2 = 'data:image/jpeg;base64,' + b64_sq(f'{ROOT}/imgs/tech2.jpg')

CSS = open(f'{ROOT}/site/style.css').read()
JS = open(f'{ROOT}/site/common.js').read().replace('__CAR__', CAR).replace('__HERO__', HERO).replace('__T1__', T1).replace('__T2__', T2)
ADMIN_JS = open(f'{ROOT}/site/admin.js').read()

MAP_SVG = '''<svg class="map" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<rect width="800" height="520" fill="#ece8db"/>
<ellipse cx="105" cy="70" rx="88" ry="46" fill="#a9d3e0"/>
<path d="M470,-30 C500,70 610,130 830,160 L830,235 C610,205 505,140 435,-30 Z" fill="#a9d3e0"/>
<ellipse cx="762" cy="440" rx="70" ry="34" fill="#b7d6e2"/>
<path d="M150,150 q90,-40 180,0 q-60,70 -180,40 Z" fill="#cfe0bf"/>
<path d="M520,330 q70,-25 150,10 q-40,60 -150,30 Z" fill="#cfe0bf"/>
<path d="M60,380 q80,-30 170,5 q-50,65 -170,35 Z" fill="#d3e2c0"/>
<g stroke="#dcd6c6" stroke-width="17" fill="none"><path d="M432,-10 C438,120 428,300 444,530"/><path d="M-10,305 C150,292 310,330 470,418 C600,478 740,470 830,442"/></g>
<g stroke="#ffffff" stroke-width="11" fill="none"><path d="M432,-10 C438,120 428,300 444,530"/><path d="M-10,305 C150,292 310,330 470,418 C600,478 740,470 830,442"/></g>
<g stroke="#f6f2e6" stroke-width="6" fill="none"><path d="M-10,198 L830,214"/><path d="M-10,330 C200,318 400,306 640,332"/><path d="M238,-10 C246,140 238,320 250,530"/><path d="M620,-10 C616,120 630,260 610,530"/></g>
<g stroke="#fbf9f1" stroke-width="3" fill="none" opacity="0.95"><path d="M80,-10 L92,530"/><path d="M160,-10 L170,530"/><path d="M330,-10 L338,530"/><path d="M540,-10 L548,530"/><path d="M-10,90 L830,72"/><path d="M-10,140 L830,128"/><path d="M-10,250 L830,262"/><path d="M-10,410 L830,400"/><path d="M-10,462 L830,452"/></g>
<g font-family="Arial, sans-serif" fill="#8d887a">
<text x="252" y="186" font-size="12" letter-spacing="1.4">GULSHAN E HADEED</text><text x="266" y="202" font-size="12" letter-spacing="1.4">PHASE 7</text>
<text x="466" y="342" font-size="12" letter-spacing="1.4">BIN QASIM</text><text x="482" y="358" font-size="12" letter-spacing="1.4">TOWN</text>
<text x="206" y="262" font-size="10.5" letter-spacing="1">STEEL TOWN</text><text x="150" y="310" font-size="9.5">PARSTAN STEEL INDUSTRIAL ESTATE</text>
<text x="655" y="286" font-size="10.5">Qadir nagar</text><text x="690" y="352" font-size="10.5" font-style="italic" fill="#7a9a6d">Al-Bustan</text>
<text x="560" y="468" font-size="10.5" font-style="italic" fill="#7a9a6d">Arabian Sea Country</text><text x="108" y="330" font-size="10" fill="#9a958a">B Tombs</text>
<text x="646" y="200" font-size="10">Sajjia Cattle Farm</text><text x="60" y="120" font-size="9.5" fill="#9a958a">DHA Sec 8</text>
<text transform="rotate(-84 452 120)" x="452" y="120" font-size="10.5" letter-spacing="1.2" fill="#837e70">NEW MAIN INDUSTRIAL AVENUE</text>
<text transform="rotate(2 560 322)" x="520" y="322" font-size="10" letter-spacing="0.8" fill="#837e70">SULTAN ABAD</text></g>
<circle cx="700" cy="182" r="7" fill="#9b59d0" stroke="#ffffff" stroke-width="2.5"/>
<circle cx="438" cy="252" r="9" fill="#ee2737" stroke="#ffffff" stroke-width="3"/></svg>'''

# icons
IC = {
 'mail': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
 'phone': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
 'cal': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
 'check': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
 'arrow': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
 'pin': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
 'car': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H8c-.6 0-1.1.4-1.4.9L5.1 10c-.8.2-1.4 1-1.4 1.8V16c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>',
 'shield': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1 1 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
 'wa': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>',
 'fb': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
 'ig': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg>',
 'yt': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>',
 'tt': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
 'lock': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
 'x': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
 'burger': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
}
MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Sector+11+North+Karachi'
WA = 'https://wa.me/923059386182'

NAV_ITEMS = [
 ('index.html', 'Home', 'home'),
 ('about.html', 'About', 'about'),
 ('machinery.html', 'Machinery', 'machinery'),
 ('packages.html', '7-Step Package', 'packages'),
 ('gallery.html', 'Gallery', 'gallery'),
 ('contact.html', 'Contact', 'contact'),
]

def topbar():
    return f'''<div class="topbar"><div class="container">
  <span class="titem email-t">{IC['mail']}<a data-bind-href="c_email" data-bind="c_email" href="mailto:shehzadautotuningworkshop@gmail.com">shehzadautotuningworkshop@gmail.com</a></span>
  <span style="display:flex;gap:22px">
    <span class="titem">{IC['phone']}Shehzad Ustaad: <b data-bind="m1_phone">0305-9386182</b></span>
    <span class="titem phone-2">{IC['phone']}Asif Ustaad: <b data-bind="m2_phone">0345-9387182</b></span>
  </span>
</div></div>'''

def nav(active):
    l = ''
    for href, t, key in NAV_ITEMS:
        cls = ' on' if key == active else ''
        l += f'<a class="{cls}" href="{href}">{t}</a>'
    return f'''<nav class="nav"><div class="container">
  <a class="brand" href="index.html">
    <img src="{LOGO}" alt="Shehzad Auto Tuning Workshop logo">
    <span><span class="bt" data-bind="brand_top">Shehzad</span><br><span class="bs" data-bind="brand_sub">Auto Tuning Workshop</span></span>
  </a>
  <div class="navlinks">{l}</div>
  <div class="cta">
    <a class="btn btn-red" href="packages.html">{IC['cal']}<span data-bind="nav_btn">Book Diagnostic</span></a>
    <button class="burger" data-open-drawer aria-label="Menu">{IC['burger']}</button>
  </div>
</div></nav>'''

def drawer(active):
    links = ''
    for i, (href, t, key) in enumerate(NAV_ITEMS, 1):
        cls = 'dlink on' if key == active else 'dlink'
        links += f'<a class="{cls}" href="{href}"><span class="t">{t}</span></a>'
    return f'''<div class="overlay" id="overlay"></div>
<aside class="drawer" id="drawer">
  <div class="d-top">
    <div class="d-brand"><img src="{LOGO}" alt="logo"><span data-bind="brand_top">Shehzad</span></div>
    <button class="d-close" aria-label="Close">{IC['x']}</button>
  </div>
  <nav>
    <div class="d-sec">Menu</div>
    {links}
    <div class="d-sec">Direct</div>
    <a class="dlink" href="tel:03059386182"><span class="t" style="font-size:14px">0305-9386182</span></a>
    <a class="dlink" href="{WA}" target="_blank" rel="noopener"><span class="t" style="font-size:14px">WhatsApp</span></a>
    <a class="dlink" data-bind-href="c_email" href="mailto:shehzadautotuningworkshop@gmail.com"><span class="t" style="font-size:14px">Email Us</span></a>
  </nav>
  <a class="d-admin" href="admin.html">{IC['lock']}Admin Panel</a>
  <div class="d-foot">Mon – Sat · 09:00 – 21:00<br>Sector 11, North Karachi</div>
</aside>'''

def hero_section():
    return f'''<section class="hero-wrap veyra-scene-wrap"><div class="container">
  <div class="scene-intro">
    <h1><span data-bind="hero_l1">Full Computerized</span> <span class="red" data-bind="hero_l2">Tuning</span> <span data-bind="hero_l3">&amp; EFI Specialist</span></h1>
    <p data-bind="scene_subtitle">Explore our workshop. Select a point to learn more.</p>
  </div>
  <div class="scene-frame" aria-label="Explore Shehzad Auto Tuning Workshop">
    <img class="scene-car" data-bind-img="hero_image" alt="Car at Shehzad Auto Tuning Workshop" draggable="false">
    <button class="scene-point" type="button" style="--x:25%;--y:48%" data-scene-point="0" aria-label="Explore engine tuning"><span>+</span><small>Engine tuning</small></button>
    <button class="scene-point" type="button" style="--x:64%;--y:72%" data-scene-point="1" aria-label="Explore EFI repair"><span>+</span><small>EFI repair</small></button>
    <button class="scene-point" type="button" style="--x:55%;--y:51%" data-scene-point="2" aria-label="Explore diagnostics"><span>+</span><small>Diagnostics</small></button>
    <button class="scene-point" type="button" style="--x:48%;--y:71%" data-scene-point="3" aria-label="Explore workshop packages"><span>+</span><small>Packages</small></button>
  </div>
  <div class="scene-detail" data-scene-detail hidden>
    <div><span class="scene-eyebrow">WORKSHOP SERVICE</span><h2 data-scene-title></h2><p data-scene-copy></p></div>
    <a class="scene-link" data-scene-link href="machinery.html">Explore service {IC['arrow']}</a>
    <button class="scene-close" type="button" data-scene-close aria-label="Close service details">{IC['x']}</button>
  </div>
  <div class="scene-notes" data-scene-notes></div>
</div></section>'''

def services_section():
    return f'''<section class="sec"><div class="container">
  <div class="sec-head">
    <h2><span data-bind="h_services">Our Core</span> <span class="red" data-bind="h_services_red">Services</span></h2>
    <p class="sub" data-bind="h_services_sub">Expert care for your vehicle's performance, efficiency and reliability.</p>
  </div>
  <div class="svc-grid" data-grid="services"></div>
</div></section>'''

def location_section():
    return f'''<section class="sec" style="padding-top:0"><div class="container">
  <div class="loc-card">
    <div class="loc-side">
      <span class="pin">{IC['pin']}</span>
      <h3><span data-bind="loc_title">Our</span> <span class="red" data-bind="loc_title_red">Location</span></h3>
      <p data-bind="loc_sub">Find us on Google Maps for easy directions.</p>
      <a class="btn btn-red" href="{MAPS_URL}" target="_blank" rel="noopener"><span data-bind="loc_btn">Open in Google Maps</span>{IC['arrow']}</a>
    </div>
    <div class="loc-map">
      {MAP_SVG}
      <div class="pin-card">
        <span class="ic">{IC['car']}</span>
        <div><div class="m1" data-bind="brand_top" style="font-size:15px">Shehzad</div><div class="m1" style="font-weight:700">Auto Tuning Workshop</div><div class="m2">Sec 11, North Karachi</div></div>
      </div>
    </div>
    <div class="loc-side">
      <h3 style="display:flex;align-items:center;gap:10px"><span style="color:var(--red);width:24px;height:24px;display:inline-block">{IC['pin']}</span><span data-bind="visit_title">Visit Our Workshop</span></h3>
      <p data-bind="visit_sub">Professional service, trusted by car owners in the region.</p>
      <div class="loc-vitem">{IC['car']}<span data-bind="visit_i1">All Japanese &amp; Local Cars</span></div>
      <div class="loc-vitem">{IC['shield']}<span data-bind="visit_i2">Expert Technicians</span></div>
    </div>
  </div>
</div></section>'''

def footer():
    q = ''
    for href, t, _ in NAV_ITEMS:
        q += f'<li><a href="{href}">{t}</a></li>'
    return f'''<footer><div class="container">
  <div class="foot-grid">
    <div class="f-brand">
      <div class="f1"><img src="{LOGO}" alt="logo"><span><span class="bt" data-bind="brand_top">Shehzad</span><br><span class="bs" data-bind="brand_sub">Auto Tuning Workshop</span></span></div>
      <p class="tagline" data-bind="foot_tagline">Tuning Today — Better Tomorrow</p>
    </div>
    <div class="f-col"><h4>Quick Links</h4><ul>{q}</ul></div>
    <div class="f-col"><h4>Contact Info</h4>
      <div class="f-ci">{IC['mail']}<a data-bind-href="c_email" data-bind="c_email" href="mailto:shehzadautotuningworkshop@gmail.com">shehzadautotuningworkshop@gmail.com</a></div>
      <div class="f-ci">{IC['phone']}<span>Shahzad Ustaad: <b data-bind="m1_phone" style="color:#fff">0305-9386182</b></span></div>
      <div class="f-ci">{IC['phone']}<span>Asif Ustaad: <b data-bind="m2_phone" style="color:#fff">0345-9387182</b></span></div>
    </div>
    <div class="f-col"><h4>Follow Us</h4>
      <div class="socials">
        <a data-bind-href="fb_link" href="{WA}" target="_blank" rel="noopener" aria-label="Facebook">{IC['fb']}</a>
        <a data-bind-href="ig_link" href="{WA}" target="_blank" rel="noopener" aria-label="Instagram">{IC['ig']}</a>
        <a data-bind-href="yt_link" href="{WA}" target="_blank" rel="noopener" aria-label="YouTube">{IC['yt']}</a>
        <a data-bind-href="tt_link" href="{WA}" target="_blank" rel="noopener" aria-label="TikTok">{IC['tt']}</a>
      </div>
    </div>
  </div>
  <div class="foot-bottom"><span>© <span data-year>2026</span> Shehzad Auto Tuning Workshop. All Rights Reserved.</span></div>
</div></footer>
<a class="fab" href="{WA}" target="_blank" rel="noopener" aria-label="WhatsApp">{IC['wa']}</a>'''

def masters_block():
    return f'''<div class="masters-grid">
  <div class="master">
    <div class="photo"><img data-bind-img="m1_image" alt="Shahzad Ustaad"></div>
    <h3 data-bind="m1_name">Shahzad Ustaad</h3>
    <span class="role" data-bind="m1_role">Lead Diagnostician</span>
    <div class="spec" data-bind="m1_spec">18+ years · Japanese JDM &amp; Hybrid EFI systems</div>
    <p class="bio" data-bind="m1_bio">Master diagnostician specializing in ECU communication protocols, fuel trim recovery, catalytic converter flow calibration, and complex intermittent wiring faults.</p>
    <div class="contact">
      <a class="num" data-bind-href="m1_phone" data-bind="m1_phone" href="tel:03059386182">0305-9386182</a>
      <a class="wa" data-bind-href="m1_wa" href="https://wa.me/923059386182" target="_blank" rel="noopener">WhatsApp</a>
    </div>
  </div>
  <div class="master">
    <div class="photo"><img data-bind-img="m2_image" alt="Asif Ustaad"></div>
    <h3 data-bind="m2_name">Asif Ustaad</h3>
    <span class="role" data-bind="m2_role">Mechanical Tuner</span>
    <div class="spec" data-bind="m2_spec">16+ years · Engine overhaul &amp; valve calibration</div>
    <p class="bio" data-bind="m2_bio">Expert mechanical specialist in throttle actuation assemblies, intake manifold decoking, spark gap indexing, and deep valvetrain knock prevention.</p>
    <div class="contact">
      <a class="num" data-bind-href="m2_phone" data-bind="m2_phone" href="tel:03459387182">0345-9387182</a>
      <a class="wa" data-bind-href="m2_wa" href="https://wa.me/923459387182" target="_blank" rel="noopener">WhatsApp</a>
    </div>
  </div>
</div>'''

def stats_block():
    return f'''<div class="stats">
  <div class="stat"><div class="n" data-bind="s1n">15+</div><div class="l" data-bind="s1l">Years of<br>Experience</div></div>
  <div class="stat"><div class="n" data-bind="s2n">X431</div><div class="l" data-bind="s2l">Launch &amp;<br>ASNU Tech</div></div>
  <div class="stat"><div class="n" data-bind="s3n">100%</div><div class="l" data-bind="s3l">Genuine<br>Diagnosis</div></div>
  <div class="stat"><div class="n" data-bind="s4n">24h</div><div class="l" data-bind="s4l">Same-Day<br>Delivery</div></div>
</div>'''

def steps_block():
    return '<div class="hgrid cols4" data-grid="steps"></div>'

def prices_block():
    TIERS = {1: 'Introductory Diagnostic', 2: 'Core Performance Tune', 3: 'Total Vehicle Rejuvenation'}
    def card(i, featured=False):
        cls = 'price featured' if featured else 'price'
        tag = '<span class="tag">Signature Choice</span>' if featured else ''
        if featured:
            btn = f'<a class="btn btn-red" href="https://wa.me/923059386182" target="_blank" rel="noopener">Book EFI Service</a>'
        else:
            btn = '<a class="btn btn-ghost" href="contact.html">Request This Package</a>'
        return ('<div class="%s">%s\n<div class="tier">%s</div>\n<h3 data-bind="pkg%d_t">Package</h3>\n'
                '<div class="amount"><span class="cur">Rs.</span><span class="num" data-bind="pkg%d_price">0</span><span class="per" data-bind="pkg%d_per">/ vehicle</span></div>\n'
                '<ul data-bind="pkg%d_f"></ul>\n%s\n</div>' % (cls, tag, TIERS[i], i, i, i, i, btn))
    return '<div class="price-grid">' + card(1) + card(2, True) + card(3) + '</div>'

def page_hero(w1, w2_key, red, sub):
    return f'''<div class="page-hero"><div class="container">
  <h1>{w1} <span class="red" data-bind="{red}">{''}</span></h1>
  <p class="lead">{sub}</p>
</div></div>'''

def page(title, active, body, admin=False):
    scripts = '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>\n' + f'<script>\n{JS}\n</script>' + (f'\n<script>\n{ADMIN_JS}\n</script>' if admin else '')
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title}</title>
<link rel="icon" type="image/png" href="{LOGO}">
<style>
{CSS}
</style>
</head>
<body>
{body}
{scripts}
</body>
</html>'''

def chrome(active, main, admin=False):
    return topbar() + nav(active) + main + footer() + drawer(active)

# ================= PAGES =================

home_body = chrome('home', f'''
<main class="tesla-home">
  <section class="garage-hero">
    <div class="garage-hero-copy"><span class="garage-kicker"><i></i><span data-bind="hero_badge">Japanese &amp; Local Cars Specialist</span></span>
      <h1><span data-bind="hero_l1">Full Computerized</span><br><em data-bind="hero_l2">Tuning</em><br><span data-bind="hero_l3">&amp; EFI Specialist</span></h1>
      <p data-bind="h_services_sub">Expert care for your vehicle's performance, efficiency and reliability.</p>
      <div class="garage-actions"><a class="garage-btn" href="packages.html"><span data-bind="hero_btn1">Book Scan</span><b>↗</b></a><a class="garage-link" href="tel:03059386182" data-bind-href="m1_phone"><span data-bind="hero_btn2">Call Now</span>　↗</a></div>
    </div>
    <div class="garage-carstage"><div class="car-stage-label">SHEHZAD AUTO TUNING <span>· EST. KARACHI</span></div><img data-bind-img="hero_image" alt="Vehicle inside Shehzad Auto Tuning Workshop"><div class="stage-index">01 <span>/ 04</span></div><div class="stage-line"></div></div>
    <div class="hero-side-note">PRECISION / PERFORMANCE / TRUST</div>
  </section>
  <div class="spec-ribbon"><span class="ribbon-mark">SATW <b>®</b></span><div class="spec-items">
    <div class="spec-item"><strong data-bind="s1n">15+</strong><span data-bind="s1l">Years of<br>Experience</span></div>
    <div class="spec-item"><strong data-bind="s2n">X431</strong><span data-bind="s2l">Launch &amp;<br>ASNU Tech</span></div>
    <div class="spec-item"><strong data-bind="s3n">100%</strong><span data-bind="s3l">Genuine<br>Diagnosis</span></div>
    <div class="spec-item"><strong data-bind="s4n">24h</strong><span data-bind="s4l">Same-Day<br>Delivery</span></div>
  </div><span class="ribbon-end">KARACHI · PAKISTAN</span></div>
  <section class="garage-feature container">
    <div class="feature-heading"><div><span class="section-index">01 / THE PEOPLE</span><h2>Skill you can<br><em>feel on the road.</em></h2></div><p>Direct access to the technicians who inspect, diagnose and tune your vehicle.</p></div>
    <div class="feature-panels">
      <article class="feature-panel feature-panel-one"><img data-bind-img="m1_image" alt="Lead diagnostician at the workshop"><div class="feature-overlay"><span>01 — DIAGNOSTICS</span><h3 data-bind="m1_name">Shahzad Ustaad</h3><p data-bind="m1_spec">Lead Diagnostician</p><a href="about.html">MEET THE TEAM　↗</a></div></article>
      <article class="feature-panel feature-panel-two"><img data-bind-img="m2_image" alt="Workshop technician"><div class="feature-overlay"><span>02 — MECHANICAL TUNING</span><h3 data-bind="m2_name">Asif Ustaad</h3><p data-bind="m2_spec">Mechanical Tuner</p><a href="machinery.html">OUR WORKSHOP　↗</a></div></article>
    </div>
  </section>
  <section class="service-catalog"><div class="container"><div class="catalog-head"><div><span class="section-index">02 / SERVICES</span><h2><span data-bind="h_services">Our Core</span> <em data-bind="h_services_red">Services</em></h2></div><p data-bind="h_services_sub">Expert care for your vehicle's performance, efficiency and reliability.</p><span class="catalog-chip">SPECIALIST CARE</span></div><div class="service-grid garage-service-grid" data-grid="services"></div></div></section>
  <div class="measurement-rule" aria-hidden="true"><span>ENGINEERED FOR THE DRIVE</span></div>
  <section class="package-showcase container"><div class="catalog-head"><div><span class="section-index">03 / WORKSHOP MENU</span><h2>Choose your <em>service.</em></h2></div><p data-bind="sub_packages">Clear packages. Careful diagnostics. No surprises.</p><a class="catalog-chip" href="packages.html">ALL PACKAGES　↗</a></div><div class="garage-prices">{prices_block()}</div></section>
  <section class="garage-cta container"><div class="cta-copy"><span class="section-index">READY WHEN YOU ARE</span><h2>Let’s get your<br><em>car feeling right.</em></h2><p data-bind="loc_sub">Find us on Google Maps for easy directions.</p><div class="garage-actions"><a class="garage-btn" href="packages.html">BOOK A DIAGNOSTIC <b>↗</b></a><a class="garage-link" href="contact.html">CONTACT THE WORKSHOP　↗</a></div></div><div class="cta-image"><img data-bind-img="hero_image" alt="Shehzad Auto Tuning Workshop"><span>SECTOR 11 · NORTH KARACHI</span></div></section>
  <section class="garage-location container"><div><span class="section-index">04 / FIND THE WORKSHOP</span><h2 data-bind="visit_title">Visit Our Workshop</h2><p data-bind="c_addr">Sector 11, North Karachi</p></div><a class="garage-btn" href="https://www.google.com/maps/search/?api=1&amp;query=Sector+11+North+Karachi" target="_blank" rel="noopener"><span data-bind="loc_btn">Open in Google Maps</span><b>↗</b></a></section>
</main>
''')

about_body = chrome('about', f'''
{page_hero('<span data-bind="h_about">About the</span>', 'h_about_red', 'h_about_red', '<span data-bind="sub_about">Fifteen years on the bench in Karachi — a workshop where every claim is backed by scanner data and every job ends with a clean zero-fault report.</span>')}
<section class="sec" style="padding-top:0"><div class="container">
  <div class="loc-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center">
    <div>
      <h2 style="font-size:clamp(26px,3vw,34px)">A bench, not a shop.</h2>
      <p style="margin-top:18px;font-size:15px;line-height:1.85">Shehzad Auto Tuning Workshop was built around one rule: <b style="color:#fff">no work without data.</b> Every car that enters the bay goes through the Launch X431 before a single bolt is touched — you see the live fault codes, fuel trims, and sensor readings on screen, in your presence.</p>
      <p style="margin-top:14px;font-size:15px;line-height:1.85">Injectors are cleaned in a calibrated ASNU ultrasonic bath and flow-bench tested. Throttle bodies are decoked and relearned. And nothing leaves the workshop without a final road validation and a zero-fault report in your hand. That is the whole philosophy — surgical, honest, repeatable.</p>
      <div style="margin-top:30px"><a class="btn btn-red" href="packages.html">View Packages {IC['arrow']}</a></div>
    </div>
    <div class="hero-visual" style="position:relative"><div style="position:relative"><div style="position:absolute;top:16px;left:16px;right:-16px;bottom:-16px;border:1px solid var(--red-line);border-radius:14px"></div><div class="g-item" style="position:relative;aspect-ratio:1/1"><img data-bind-img="m2_image" alt="Inside the workshop" style="width:100%;height:100%;object-fit:cover"></div></div></div>
  </div>
</div></section>
<section class="sec" style="padding-top:0"><div class="container">{stats_block()}</div></section>
<section class="sec" style="padding-top:0"><div class="container">
  <h2 style="font-size:clamp(26px,3vw,34px)">The hands behind the <span class="red">bench</span>.</h2>
  <p style="margin-top:12px;font-size:14.5px;max-width:540px">Direct one-on-one communication. You consult directly with the chief mechanics who diagnose your engine with hands-on precision.</p>
  {masters_block()}
</div></section>
''')

machinery_body = chrome('machinery', f'''
{page_hero('<span data-bind="h_machinery">Machinery &amp;</span>', 'h_machinery_red', 'h_machinery_red', '<span data-bind="h_machinery_sub">Launch X431 master computer, ASNU ultrasonic injector bench, and full diagnostic setup — professional machinery for professional results.</span>')}
<section class="sec" style="padding-top:0"><div class="container">
  <div class="svc-grid" data-grid="services"></div>
</div></section>
<section class="sec" style="padding-top:0"><div class="container">
  <h2><span data-bind="h_protocol">The 4-Step</span> <span class="red" data-bind="h_protocol_red">Protocol</span></h2>
  <p class="sub" style="margin-top:12px;font-size:14.5px;max-width:560px">Every car goes through the same disciplined process — from drive-in to handover.</p>
  {steps_block()}
</div></section>
<section class="sec" style="padding-top:0"><div class="container">
  <h2>Every service ends with <span class="red">four things</span>.</h2>
  <div class="hgrid cols4">
    <div class="hcell"><div class="num">✓</div><h3>Pre-Inspection Report</h3><p>Free full-system scan before work starts — you approve the scope first.</p></div>
    <div class="hcell"><div class="num">✓</div><h3>Live Data on Screen</h3><p>You observe the diagnosis and calibration on the bench monitor, in real time.</p></div>
    <div class="hcell"><div class="num">✓</div><h3>Final Verification</h3><p>The job is only complete when every module reads clean after the road test.</p></div>
    <div class="hcell"><div class="num">✓</div><h3>Zero-Fault Report</h3><p>A signed document with before/after data — your proof, on paper.</p></div>
  </div>
</div></section>
''')

packages_body = chrome('packages', f'''
{page_hero('<span data-bind="h_packages">7-Step</span>', 'h_packages_red', 'h_packages_red', '<span data-bind="sub_packages">No unexpected invoices. Every package includes a full pre-inspection report and final computer verification.</span>')}
<section class="sec" style="padding-top:10px"><div class="container" style="text-align:center">{prices_block()}</div></section>
<section class="sec" style="padding-top:0"><div class="container">
  <h2 style="text-align:center">Every package <span class="red">includes</span></h2>
  <div class="hgrid cols4">
    <div class="hcell"><div class="num">&#10003;</div><h3>Full Pre-Inspection Scan</h3><p>All control modules scanned before work begins, with a written report.</p></div>
    <div class="hcell"><div class="num">&#10003;</div><h3>Genuine Parts Only</h3><p>Quoted upfront with part name and source — no unapproved replacement.</p></div>
    <div class="hcell"><div class="num">&#10003;</div><h3>Live Bench Observation</h3><p>Watch your car's live data on screen while the work is done.</p></div>
    <div class="hcell"><div class="num">&#10003;</div><h3>Zero-Fault Handover</h3><p>Final road validation and a clean scan report before you drive out.</p></div>
  </div>
</div></section>
<section class="sec" style="padding-top:0" id="book"><div class="container">
  <div class="loc-grid" style="display:grid;grid-template-columns:1fr 1.1fr;gap:56px;align-items:start">
    <div>
      <h2>Book your <span class="red">bay slot</span>.</h2>
      <p style="margin-top:16px;font-size:14.5px;line-height:1.75;max-width:440px">Fill the form and a master technician will call you back to confirm your slot — usually the same day. Prefer to talk? Call <b style="color:#fff" data-bind="m1_phone">0305-9386182</b> or WhatsApp us directly.</p>
      <div style="display:flex;flex-wrap:wrap;gap:13px;margin-top:28px">
        <a class="btn btn-red" href="https://wa.me/923059386182?text=I%20want%20to%20book%20a%20service%20slot" target="_blank" rel="noopener">WhatsApp Booking</a>
        <a class="btn btn-line" href="tel:03059386182">{IC['phone']}Call Now</a>
      </div>
    </div>
    <div class="form-card">
      <form data-form="booking">
        <div class="form-grid">
          <div class="field"><label>Full Name *</label><input name="name" required placeholder="e.g. Ali Raza"></div>
          <div class="field"><label>Phone / WhatsApp *</label><input name="phone" required placeholder="03xx-xxxxxxx"></div>
          <div class="field"><label>Car Model</label><input name="car" placeholder="e.g. Toyota Corolla 1.8"></div>
          <div class="field"><label>Package</label>
            <select name="service">
              <option>Basic Computer Scan — Rs. 1,500</option>
              <option>Complete EFI &amp; Throttle Service — Rs. 4,500</option>
              <option>7-Step Signature Master Package — Rs. 7,500</option>
              <option>Other / Not Sure Yet</option>
            </select>
          </div>
          <div class="field"><label>Preferred Date</label><input type="date" name="date"></div>
          <div class="field full"><label>Notes (symptoms, issues)</label><textarea name="notes" placeholder="e.g. hesitation at low RPM, check light on…"></textarea></div>
          <div class="full"><button class="btn btn-red" type="submit" style="width:100%">Request Booking</button></div>
        </div>
      </form>
    </div>
  </div>
</div></section>
''')

gallery_body = chrome('gallery', f'''
{page_hero('<span data-bind="h_gallery">Workshop</span>', 'h_gallery_red', 'h_gallery_red', 'Inside our workshop — bays, bench, machinery and the cars that come through the door.')}
<section class="sec" style="padding-top:0"><div class="container">
  <div class="gallery" data-grid="gallery"></div>
</div></section>
''')

contact_body = chrome('contact', f'''
{page_hero('<span data-bind="h_contact">Contact</span>', 'h_contact_red', 'h_contact_red', '<span data-bind="sub_contact">One call to a master technician — not a call center. We answer, we explain the data, and we quote before any work begins.</span>')}
<section class="sec" style="padding-top:0"><div class="container">
  <div class="loc-items">
    <div class="loc-it"><div class="l1">Address</div><div class="l2" data-bind="c_addr">Address</div></div>
    <div class="loc-it"><div class="l1">Working Hours</div><div class="l2" data-bind="c_hours">Hours</div></div>
    <div class="loc-it"><div class="l1">Amenities</div><div class="l2" data-bind="c_amen">Amenities</div></div>
    <div class="loc-it"><div class="l1">Email</div><div class="l2"><a data-bind-href="c_email" data-bind="c_email" href="mailto:shehzadautotuningworkshop@gmail.com" style="color:var(--red2)">shehzadautotuningworkshop@gmail.com</a></div></div>
  </div>
  <div class="loc-grid" style="display:grid;grid-template-columns:1fr 1.1fr;gap:56px;align-items:start;margin-top:56px">
    <div class="loc-map" style="border-radius:18px;min-height:420px">
      {MAP_SVG}
      <div class="pin-card">
        <span class="ic">{IC['car']}</span>
        <div><div class="m1">Shehzad Auto Tuning Workshop</div><div class="m2">Sec 11, North Karachi</div></div>
      </div>
    </div>
    <div class="form-card">
      <h3 style="font-size:20px;margin-bottom:20px">Send us a <span class="red">message</span></h3>
      <form data-form="contact">
        <div class="form-grid">
          <div class="field"><label>Full Name *</label><input name="name" required placeholder="Your name"></div>
          <div class="field"><label>Phone *</label><input name="phone" required placeholder="03xx-xxxxxxx"></div>
          <div class="field full"><label>Email (optional)</label><input name="email" type="email" placeholder="you@example.com"></div>
          <div class="field full"><label>Message *</label><textarea name="message" required placeholder="Car model, year, symptoms…"></textarea></div>
          <div class="full"><button class="btn btn-red" type="submit" style="width:100%">Send Message</button></div>
        </div>
      </form>
    </div>
  </div>
</div></section>
''')

# --- ADMIN ---
A_ICONS = {
 'dash': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>',
 'text': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V5h16v2M9 20h6M12 5v15"/></svg>',
 'img': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>',
 'book': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
 'msg': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
 'key': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/></svg>',
}

ADMIN_BODY = f'''<div id="login-view" style="display:none">
  <div class="admin-login"><div class="login-card">
    <div class="lg"><img src="{LOGO}" alt="logo"></div>
    <h1>Admin Access</h1>
    <p class="ls">Restricted area — authorized staff only.</p>
    <div class="err" id="lg-err">Invalid username or password.</div>
    <div class="form-grid" style="grid-template-columns:1fr">
      <div class="field"><label>Email</label><input id="lg-user" type="email" autocomplete="username" placeholder="your admin email"></div>
      <div class="field"><label>Password</label><input id="lg-pass" type="password" autocomplete="current-password" placeholder="••••••••"></div>
      <div class="full"><button class="btn btn-red" id="lg-go" style="width:100%">Sign In</button></div>
    </div>
    <p class="hint">Admin accounts are securely managed through Supabase Authentication.</p>
  </div></div>
</div>
<div id="app-view" class="admin-app" style="display:none">
  <div class="a-top">
    <img src="{LOGO}" alt="logo">
    <div><div class="at">Admin Panel</div><div class="as">Shehzad Auto Tuning Workshop — store control</div></div>
    <div class="right">
      <span class="who">Signed in as <b id="a-who"></b></span>
      <a class="btn btn-ghost" style="padding:9px 16px" href="index.html" id="open-site">Open Website</a>
      <button class="btn btn-red" style="padding:9px 16px" id="logout-btn">Sign Out</button>
    </div>
  </div>
  <div class="a-body">
    <div class="a-side">
      <div class="st">Store Control</div>
      <button class="a-tab" data-tab="dash">{A_ICONS['dash']}Dashboard</button>
      <button class="a-tab" data-tab="content">{A_ICONS['text']}Content &amp; Text</button>
      <button class="a-tab" data-tab="images">{A_ICONS['img']}Images &amp; Gallery</button>
      <div class="st">Inbox</div>
      <button class="a-tab" data-tab="book">{A_ICONS['book']}Bookings</button>
      <button class="a-tab" data-tab="msg">{A_ICONS['msg']}Messages</button>
      <div class="st">System</div>
      <button class="a-tab" data-tab="users">{A_ICONS['key']}Access &amp; Settings</button>
    </div>
    <div class="a-main">
      <div class="a-pane" id="pane-dash" style="display:none">
        <h2>Dashboard</h2><p class="desc">Live overview of your store — updates as customers use the website.</p>
        <div class="kpis">
          <div class="kpi"><div class="k">Total Bookings</div><div class="v" id="kpi-book">0</div><div class="s">from booking form</div></div>
          <div class="kpi"><div class="k">Messages</div><div class="v" id="kpi-msg">0</div><div class="s">from contact form</div></div>
          <div class="kpi"><div class="k">Bookings · 7 Days</div><div class="v" id="kpi-week">0</div><div class="s">recent activity</div></div>
          <div class="kpi"><div class="k">Team Access</div><div class="v" id="kpi-users">1</div><div class="s">can open this panel</div></div>
        </div>
        <div class="a-card"><h3>Recent Bookings</h3><div class="cd">Latest requests from the booking form.</div>
          <table class="tbl"><thead><tr><th>Name</th><th>Phone</th><th>Service</th><th>Date</th><th>Received</th></tr></thead><tbody id="recent-table"></tbody></table>
        </div>
      </div>
      <div class="a-pane" id="pane-content" style="display:none">
        <h2>Content &amp; Text</h2><p class="desc">Edit any text on the website — save on change, applies across all pages instantly.</p>
        <div id="content-editor"></div>
        <div id="svc-mgr"></div>
        <div id="step-mgr"></div>
      </div>
      <div class="a-pane" id="pane-images" style="display:none">
        <h2>Images &amp; Gallery</h2><p class="desc">Replace the hero car photo and technician photos, or add/remove gallery photos. Paste a link or upload a file (keep under 1.4 MB).</p>
        <div class="a-card"><h3>Sitewide Images</h3><div class="cd">Changes save to browser storage and apply to every page.</div><div id="image-editor"></div></div>
        <div id="gal-mgr"></div>
      </div>
      <div class="a-pane" id="pane-book" style="display:none">
        <h2>Bookings</h2><p class="desc">All appointment requests from the website.</p>
        <div class="a-card"><table class="tbl"><thead><tr><th>Customer</th><th>Phone</th><th>Package</th><th>Date</th><th>Notes</th><th></th></tr></thead><tbody id="book-table"></tbody></table></div>
      </div>
      <div class="a-pane" id="pane-msg" style="display:none">
        <h2>Messages</h2><p class="desc">All messages from the contact form.</p>
        <div class="a-card"><table class="tbl"><thead><tr><th>From</th><th>Phone</th><th>Email</th><th>Message</th><th></th></tr></thead><tbody id="msg-table"></tbody></table></div>
      </div>
      <div class="a-pane" id="pane-users" style="display:none">
        <h2>Access &amp; Settings</h2><p class="desc">Admin access is verified by Supabase Auth and database roles. Passwords are never stored in this website.</p>
        <div class="a-card"><h3>Secure Admin Account</h3><div id="user-list"></div>
          <div class="form-grid" style="margin-top:18px">
            <div class="field"><label>New password</label><input id="ch-new" type="password" autocomplete="new-password" placeholder="At least 10 characters"></div>
            <div class="field"><label>Confirm new password</label><input id="ch-confirm" type="password" autocomplete="new-password"></div>
            <div class="full"><button class="btn btn-ghost" id="ch-pass-btn">Update my password</button></div>
          </div>
          <div class="cd" style="margin-top:12px">Create staff accounts in Supabase Authentication, then grant access by adding their user ID to <code>site_admin_roles</code>. Never share or store passwords in the site editor.</div>
        </div>
        <div class="a-card" style="border-color:var(--red-line)"><h3 style="color:var(--red2)">Danger Zone</h3><div class="cd">Reset the entire website — all text, images, services, bookings and messages — back to factory defaults.</div>
          <button class="a-del" id="reset-btn" style="padding:12px 20px">Reset Website to Defaults</button>
        </div>
      </div>
    </div>
  </div>
</div>'''

pages = {
    'index.html': page('Shehzad Auto — Full Computerized Tuning & EFI Specialist | Karachi', 'home', home_body),
    'about.html': page('About — Shehzad Auto Tuning Workshop', 'about', about_body),
    'machinery.html': page('Machinery & Equipment — Shehzad Auto Tuning Workshop', 'machinery', machinery_body),
    'packages.html': page('7-Step Package & Pricing — Shehzad Auto Tuning Workshop', 'packages', packages_body),
    'gallery.html': page('Gallery — Shehzad Auto Tuning Workshop', 'gallery', gallery_body),
    'contact.html': page('Contact — Shehzad Auto Tuning Workshop', 'contact', contact_body),
    'admin.html': page('Admin Panel — Shehzad Auto Tuning Workshop', '', ADMIN_BODY, admin=True),
}

for name, html in pages.items():
    path = f'{ROOT}/{name}'
    open(path, 'w').write(html)
    print(f'{name:15s} {os.path.getsize(path)/1024:7.0f} KB')
print('BUILD OK')
