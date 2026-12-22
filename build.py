#!/usr/bin/env python3
"""Build static extensionless routes for Shehzad Auto Tuning Workshop."""
import json, os

ROOT = os.path.dirname(os.path.abspath(__file__))

LOGO = '/logo2.png'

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
MAPS_URL = 'https://maps.app.goo.gl/TxmLZivNFYGbmN946'
WA = 'https://wa.me/923059386182'

NAV_ITEMS = [
 ('/', 'Home', 'home'),
 ('/about/', 'About', 'about'),
 ('/services/', 'Services', 'services'),
 ('/technology/', 'Technology', 'technology'),
 ('/pricing/', 'Pricing', 'pricing'),
 ('/work/', 'Our Work', 'work'),
 ('/contact/', 'Contact', 'contact'),
]

# Header and drawer use the requested visual order/label while keeping the existing destinations.
NAVBAR_ITEMS = [
 ('/', 'Home', 'home'),
 ('/services/', 'Services', 'services'),
 ('/pricing/', 'Pricing', 'pricing'),
 ('/technology/', 'Technology', 'technology'),
 ('/work/', 'Gallery', 'work'),
 ('/about/', 'About', 'about'),
 ('/contact/', 'Contact', 'contact'),
]

def topbar():
    return f'''<div class="topbar"><div class="container">
  <span class="titem email-t">{IC['mail']}<a data-bind-href="c_email" data-bind="c_email" href="mailto:shehzadautotuningworkshop@gmail.com">shehzadautotuningworkshop@gmail.com</a></span>
  <span style="display:flex;gap:22px">
    <span class="titem">{IC['phone']}Shehzad: <b data-bind="m1_phone">0305-9386182</b></span>
    <span class="titem phone-2">{IC['phone']}Asif: <b data-bind="m2_phone">0345-9387412</b></span>
  </span>
</div></div>'''

def nav(active):
    l = ''
    for href, t, key in NAVBAR_ITEMS:
        cls = ' on' if key == active else ''
        current = ' aria-current="page"' if key == active else ''
        l += f'<a class="{cls}" href="{href}" data-nav-link{current}>{t}</a>'
    return f'''<nav class="nav" aria-label="Primary navigation"><div class="container">
  <a class="brand" href="/" aria-label="Shehzad Auto Tuning Workshop home">
    <img src="{LOGO}" alt="Shehzad Auto Tuning Workshop logo">
    <span><span class="bt" data-bind="brand_top">Shehzad</span><br><span class="bs" data-bind="brand_sub">Auto Tuning Workshop</span></span>
  </a>
  <div class="navlinks">{l}</div>
  <div class="cta">
    <div class="site-theme-wrap nav-theme"><span>Theme</span><div id="site-theme-control-desktop" data-pull-theme="site" aria-label="Pull to switch website theme"></div></div>
    <a class="btn btn-red nav-appointment" href="/book-appointment">{IC['cal']}<span data-bind="nav_btn">Book an Appointment</span></a>
    <label class="burger uiverse-menu-button" for="site-menu-toggle" data-open-drawer role="button" tabindex="0" aria-label="Open site menu" aria-haspopup="dialog" aria-expanded="false" aria-controls="drawer">
      <input id="site-menu-toggle" type="checkbox" aria-hidden="true" tabindex="-1">
      <span class="top"></span><span class="mid"></span><span class="bot"></span>
    </label>
  </div>
</div></nav>'''

def drawer(active):
    links = ''
    for i, (href, t, key) in enumerate(NAVBAR_ITEMS, 1):
        cls = 'dlink on' if key == active else 'dlink'
        links += f'<a class="{cls}" href="{href}"><span class="t">{t}</span></a>'
    return f'''<div class="overlay" id="overlay"></div>
<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden="true">
  <div class="d-top">
    <div class="d-brand"><img src="{LOGO}" alt="logo"><span data-bind="brand_top">Shehzad</span></div>
    <button class="d-close" aria-label="Close">{IC['x']}</button>
  </div>
  <nav>
    <div class="d-sec">Menu</div>
    {links}
    <div class="d-sec">Direct</div>
    <a class="dlink" href="tel:03059386182"><span class="t" style="font-size:14px">0305-9386182</span></a>
    <a class="dlink" data-bind-href="m1_wa" data-wa-message="Hello, I would like information about workshop services." href="{WA}" target="_blank" rel="noopener"><span class="t" style="font-size:14px">WhatsApp</span></a>
    <a class="dlink" data-bind-href="c_email" href="mailto:shehzadautotuningworkshop@gmail.com"><span class="t" style="font-size:14px">Email Us</span></a>
  </nav>
  <div class="drawer-theme">
    <span class="d-sec">Appearance</span>
    <div class="site-theme-wrap"><span>Light / Dark</span><div id="site-theme-control-mobile" data-pull-theme="site" aria-label="Pull to switch website theme"></div></div>
  </div>
  <a class="btn btn-red drawer-booking" href="/book-appointment">Book an Appointment</a>
  <a class="d-admin" href="/admin.html">{IC['lock']}Admin Panel</a>
  <div class="d-foot">Daily · 09:30 – 19:00<br>Tool Plaza, Peshawar Ring Rd., near Al Haj Sher Tower, Hayatabad, Peshawar</div>
</aside>'''

def services_section():
    return f'''<section class="sec"><div class="container">
  <div class="sec-head">
    <h2><span data-bind="h_services">Our Core</span> <span class="red" data-bind="h_services_red">Services</span></h2>
    <p class="sub" data-bind="h_services_sub">Expert care for your vehicle's performance, efficiency and reliability.</p>
  </div>
  <div class="svc-grid" data-grid="services"></div>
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
      <div class="f-ci">{IC['phone']}<span>Shehzad: <b data-bind="m1_phone" style="color:#fff">0305-9386182</b></span></div>
      <div class="f-ci">{IC['phone']}<span>Asif: <b data-bind="m2_phone" style="color:#fff">0345-9387412</b></span></div>
    </div>
    <div class="f-col"><h4>Information</h4><a class="btn btn-red" style="margin:8px 0" href="/book-appointment">Book an Appointment</a>
      <ul><li><a href="/faq/">FAQs</a></li><li><a href="/privacy/">Privacy</a></li><li><a href="/terms/">Terms</a></li><li><a href="/reviews/">Reviews</a></li></ul>
      <div class="f-ci"><a data-bind-href="m1_wa" data-wa-message="Hello, I would like information about workshop services." href="{WA}" target="_blank" rel="noopener">WhatsApp the workshop ↗</a></div>
    </div>
  </div>
  <div class="foot-bottom"><span>© <span data-year>2026</span> Shehzad Auto Tuning Workshop. All Rights Reserved.</span></div>
</div></footer>
<a class="fab" data-bind-href="m1_wa" data-wa-message="Hello, I would like information about workshop services." href="{WA}" target="_blank" rel="noopener" aria-label="WhatsApp">{IC['wa']}</a>'''

def masters_block():
    return f'''<div class="masters-grid uiverse-team-grid">
  <article class="master uiverse-team-card">
    <div class="photo uiverse-person-imgBox"><img data-bind-img="m1_image" alt="Shehzad profile photo"></div>
    <div class="uiverse-person-name"><h3 data-bind="m1_name">Shehzad</h3><p class="uiverse-person-role" data-bind="m1_role">Lead Diagnostician</p></div>
    <div class="uiverse-person-spec" data-bind="m1_spec">18+ years · Japanese JDM &amp; Hybrid EFI systems</div>
    <p class="bio uiverse-person-bio" data-bind="m1_bio">Master diagnostician specializing in ECU communication protocols, fuel trim recovery, catalytic converter flow calibration, and complex intermittent wiring faults.</p>
    <div class="uiverse-team-actions">
      <a class="uiverse-team-action uiverse-call-action" data-bind-href="m1_phone" href="tel:03059386182" aria-label="Call Shehzad">{IC['phone']}</a>
      <a class="uiverse-team-action uiverse-whatsapp-action" data-bind-href="m1_wa" data-wa-message="Hello Shehzad, I would like to ask about workshop services." href="https://wa.me/923059386182" target="_blank" rel="noopener" aria-label="WhatsApp Shehzad">{IC['wa']}</a>
    </div>
  </article>
  <article class="master uiverse-team-card">
    <div class="photo uiverse-person-imgBox"><img data-bind-img="m2_image" alt="Asif profile photo"></div>
    <div class="uiverse-person-name"><h3 data-bind="m2_name">Asif</h3><p class="uiverse-person-role" data-bind="m2_role">Mechanical Tuner</p></div>
    <div class="uiverse-person-spec" data-bind="m2_spec">16+ years · Engine overhaul &amp; valve calibration</div>
    <p class="bio uiverse-person-bio" data-bind="m2_bio">Expert mechanical specialist in throttle actuation assemblies, intake manifold decoking, spark gap indexing, and deep valvetrain knock prevention.</p>
    <div class="uiverse-team-actions">
      <a class="uiverse-team-action uiverse-call-action" data-bind-href="m2_phone" href="tel:03459387412" aria-label="Call Asif">{IC['phone']}</a>
      <a class="uiverse-team-action uiverse-whatsapp-action" data-bind-href="m2_wa" data-wa-message="Hello Asif, I would like to contact the workshop team." href="https://wa.me/923459387412" target="_blank" rel="noopener" aria-label="WhatsApp Asif">{IC['wa']}</a>
    </div>
  </article>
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

def page(title, active, body, admin=False, route='/', description='Automotive diagnostics, EFI service and workshop appointments in Karachi. Contact Shehzad Auto Tuning Workshop for details.'):
    canonical = 'https://shehzad-auto-tuning-workshop.vercel.app' + route
    schema = json.dumps({'@context':'https://schema.org','@type':'AutoRepair','name':'Shehzad Auto Tuning Workshop','url':'https://shehzad-auto-tuning-workshop.vercel.app/'})
    robots = '<meta name="robots" content="noindex,nofollow">' if admin else ''
    scripts = '<script src="/site/vendor/supabase.umd.js"></script>\n<script src="/site/common.js"></script>' + ('\n<script src="/site/admin.js"></script>' if admin else '') + ('\n<script type="module" src="/site/generated/workshop-gallery.js"></script>' if ('data-workshop-gallery' in body or 'data-origami-fold' in body or 'data-paper-plane' in body or 'data-workshop-orbit' in body) else '') + ('\n<script src="/site/drag-gallery.js"></script>' if 'data-drag-gallery' in body else '') + ('\n<script src="/site/arc-services.js"></script>' if 'data-arc-services' in body else '') + ('\n<script src="/site/review-arc.js"></script>' if 'data-reviews' in body else '') + ('\n<script src="/site/google-reviews.js"></script>' if 'data-reviews' in body else '') + ('\n<script src="/site/visionaries.js"></script>' if 'data-visionaries' in body else '') + ('\n<script src="/site/momentum-slider.js"></script>' if 'data-momentum-slider' in body else ('\n<script src="/site/workshop-selector.js"></script>' if 'data-workshop-selector' in body else '')) + '\n<script src="/site/generated/admin-theme.js"></script>\n<script type="module" src="/site/experience.js"></script>'
    if 'data-trailmark-carousel' in body: scripts += '\n<script src="/site/trailmark-carousel.js"></script>'
    if 'data-workshop-orbit-hero' in body: scripts += '\n<script src="/site/agenciex-hero.js"></script>'
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="{description}">
{robots}
<link rel="canonical" href="{canonical}">
<link rel="stylesheet" href="/site/style.css">
<link rel="stylesheet" href="/site/design-system.css">
<link rel="stylesheet" href="/site/page-compositions.css">
<link rel="stylesheet" href="/site/home-editorial.css">
<link rel="stylesheet" href="/site/review-responsive.css">
<link rel="stylesheet" href="/site/review-avatars.css">
{'<link rel="stylesheet" href="/site/generated/style.css">' if 'data-workshop-gallery' in body else ''}
<link rel="stylesheet" href="/site/plasma-workshop.css">
<link rel="stylesheet" href="/site/plasma-page-details.css">
<link rel="stylesheet" href="/site/plasma-reference.css">
<link rel="stylesheet" href="/site/uiverse-play-button.css">
<link rel="stylesheet" href="/site/landing-refinement.css">
<link rel="stylesheet" href="/site/monochrome-redesign.css">{'<link rel="stylesheet" href="/site/workshop-selector.css">' if 'data-workshop-selector' in body else ''}{'<link rel="stylesheet" href="/site/momentum-slider.css">' if 'data-momentum-slider' in body else ''}{'<link rel="stylesheet" href="/site/drag-gallery.css">' if 'data-drag-gallery' in body else ''}{'<link rel="stylesheet" href="/site/visionaries.css">' if 'data-visionaries' in body else ''}{'<link rel="stylesheet" href="/site/agenciex-hero.css">' if 'data-workshop-orbit-hero' in body else ''}
{'<link rel="stylesheet" href="/site/uiverse-menu-checkbox.css">' if 'data-open-drawer' in body else ''}
{'<link rel="stylesheet" href="/site/uiverse-send-button.css">' if 'uiverse-send-button' in body else ''}
{'<link rel="stylesheet" href="/site/uiverse-pricing-cards.css">' if 'data-uiverse-pricing' in body else ''}
{'<link rel="stylesheet" href="/site/uiverse-team-cards.css">' if 'uiverse-team-card' in body else ''}
{'<link rel="stylesheet" href="/site/uiverse-print-receipt.css">' if 'data-uiverse-receipt' in body else ''}
<meta property="og:type" content="website"><meta property="og:title" content="{title}"><meta property="og:description" content="{description}"><meta property="og:url" content="{canonical}">
<meta name="theme-color" content="#07090C">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Shehzad Auto">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" sizes="192x192" href="/site/icons/app-icon-192.png">
<title>{title}</title>
<link rel="icon" type="image/png" href="{LOGO}">
<script type="application/ld+json">{schema}</script>
</head>
<body>
{body}
{scripts}
</body>
</html>'''

def home_banner():
    return '''<section class="home-banner-carousel" data-banner-carousel aria-label="Featured workshop banners" aria-roledescription="carousel">
  <div class="home-banner-viewport" data-banner-viewport><article class="home-banner-slide is-active" data-banner-slide role="group" aria-label="1 of 4" style="--banner-image:url('/imgs/hero.jpg')"><div class="home-banner-copy"><span class="home-banner-kicker">COMPUTERIZED DIAGNOSTICS</span><h2>A clearer picture of what your vehicle needs.</h2><a class="btn btn-blue" href="/services/obd-diagnostics/">Explore diagnostics</a></div></article><noscript><div class="home-banner-slide" style="background-image:linear-gradient(90deg,#08111d99,#08111d33),url('/imgs/car.jpg')"><div class="home-banner-copy"><h2>Workshop video and updates</h2></div></div></noscript><button type="button" class="home-banner-arrow home-banner-prev" data-banner-prev aria-label="Previous banner">‹</button><button type="button" class="home-banner-arrow home-banner-next" data-banner-next aria-label="Next banner">›</button></div>
  <div class="home-banner-controls" data-banner-controls></div>
</section>'''

def chrome(active, main, admin=False):
    # Keep the primary hero and interactive car scene first; the featured carousel follows it
    # as an editorial media break instead of displacing the actual homepage introduction.
    # The decorative Uiverse play shape links to the actual workshop gallery (no dead action).
    if not admin and active != 'projects':
        play_button = '<span class="uiverse-play-wrap"><a class="uiverse-play-button" href="/work/" aria-label="View workshop gallery"><span>VIEW GALLERY</span></a></span>'
        cta_at = main.find('class="hero-cta"')
        if cta_at >= 0:
            close_at = main.find('</div>', cta_at)
            if close_at >= 0:
                main = main[:close_at] + play_button + main[close_at:]
        elif '<form data-form="booking">' in main:
            form_end = main.find('</form>', main.find('<form data-form="booking">'))
            if form_end >= 0:
                form_end += len('</form>')
                main = main[:form_end] + play_button + main[form_end:]
        else:
            hero_end = main.find('</div></div>', main.find('class="page-hero"')) if 'class="page-hero"' in main else -1
            if hero_end >= 0:
                hero_end += len('</div></div>')
                main = main[:hero_end] + play_button + main[hero_end:]
            else:
                main_end = main.rfind('</main>')
                if main_end >= 0:
                    main = main[:main_end] + play_button + main[main_end:]
    return '<div class="scroll-progress" aria-hidden="true"></div>' + nav(active) + main + footer() + drawer(active)

# ================= PAGES =================

home_body = chrome('home', f'''
<main class="experience-home">
<section class="agency-orbit-hero" id="top" data-workshop-orbit-hero aria-label="Shehzad Auto Tuning Workshop, interactive workshop gallery">
  <div class="agency-hero-top"><span class="agency-hero-index">01 / 04</span><span class="agency-hero-coord">PRECISION · PERFORMANCE · CARE</span><span class="agency-hero-percent" data-load-percent>00<span>%</span></span></div>
  <div class="agency-hero-title"><p class="agency-kicker">A WORKSHOP FOR THE WAY YOUR CAR SHOULD FEEL</p><h1><span>SHEHZAD</span><span class="agency-title-second">AUTO <i>TUNING</i></span></h1><div class="agency-title-foot"><span>DIAGNOSTICS &amp; EFI · RAWALPINDI / PAKISTAN</span><a href="/contact/">LET’S TALK <b aria-hidden="true">↗</b></a></div></div>
  <div class="orbit-showcase" data-orbit-stage tabindex="0" role="region" aria-label="Drag to spin through workshop services">
    <div class="orbit-track" data-orbit-track>
      <article class="orbit-card orbit-card--01"><img src="/imgs/car.jpg" alt="Vehicle at the workshop"><div class="orbit-card-caption"><span>01 / DIAGNOSTICS</span><h2>Read the data.</h2></div><span class="orbit-card-mark">SA—01</span></article>
      <article class="orbit-card orbit-card--02"><img src="/imgs/hero.jpg" alt="Workshop vehicle and performance tuning"><div class="orbit-card-caption"><span>02 / PERFORMANCE</span><h2>Find the balance.</h2></div><span class="orbit-card-mark">SA—02</span></article>
      <article class="orbit-card orbit-card--03"><img src="/imgs/tech1.jpg" alt="Automotive diagnostic equipment"><div class="orbit-card-caption"><span>03 / EFI SERVICE</span><h2>Precision, in every check.</h2></div><span class="orbit-card-mark">SA—03</span></article>
      <article class="orbit-card orbit-card--04"><img src="/imgs/tech2.jpg" alt="Workshop service equipment"><div class="orbit-card-caption"><span>04 / WORKSHOP</span><h2>Built around your car.</h2></div><span class="orbit-card-mark">SA—04</span></article>
      <article class="orbit-card orbit-card--05"><img src="/imgs/hero-sports-coupe.jpg" alt="Sports coupe representing vehicle care"><div class="orbit-card-caption"><span>05 / ENGINE CARE</span><h2>Power with purpose.</h2></div><span class="orbit-card-mark">SA—05</span></article>
      <article class="orbit-card orbit-card--06"><img src="/imgs/hero-sports-coupe-transparent.png" alt="Sports coupe at the centre of a tuning showcase"><div class="orbit-card-caption"><span>06 / TUNING</span><h2>Make every drive count.</h2></div><span class="orbit-card-mark">SA—06</span></article>
    </div>
    <span class="orbit-drag-hint"><i aria-hidden="true">↔</i> Drag to spin</span>
    <span class="orbit-stage-side orbit-stage-side--left" aria-hidden="true">WORKSHOP / SERVICES</span><span class="orbit-stage-side orbit-stage-side--right" aria-hidden="true">EST. RAWALPINDI</span>
  </div>
  <div class="agency-hero-bottom"><a href="/services/">EXPLORE SERVICES <span aria-hidden="true">↓</span></a><span>SCROLL TO DISCOVER</span><span>WE’LL HELP YOU FIND THE NEXT STEP.</span></div>
</section>
<section class="agency-stats" data-agency-stats aria-label="Workshop at a glance">
  <div class="agency-stats-head"><span>THE WORKSHOP, AT A GLANCE</span><span>FACTS &amp; EQUIPMENT</span></div>
  <div class="agency-stats-grid">
    <div class="agency-stat"><strong data-count="15" data-suffix="+">0+</strong><span>YEARS’ EXPERIENCE*</span></div>
    <div class="agency-stat"><strong data-count="2" data-pad="2">00</strong><span>WORKSHOP SPECIALISTS</span></div>
    <div class="agency-stat"><strong data-count="4" data-pad="2">00</strong><span>FEATURED SERVICE AREAS</span></div>
    <div class="agency-stat"><strong data-static="X431">X431</strong><span>LAUNCH DIAGNOSTICS</span></div>
  </div>
  <p class="agency-stats-note">*Experience figure follows existing workshop information. Service availability varies by vehicle; contact us to confirm.</p>
</section>
<section class="loop-strip-band" aria-label="Workshop services"><div class="loop-strip loop-strip-dark" aria-hidden="true"><div class="loop-strip-track"><span data-bind-text="marquee_text">COMPUTERIZED DIAGNOSTICS&nbsp; · &nbsp;ENGINE TUNING&nbsp; · &nbsp;EFI SERVICE&nbsp; · &nbsp;INJECTOR CLEANING&nbsp; · &nbsp;</span><span data-bind-text="marquee_text">COMPUTERIZED DIAGNOSTICS&nbsp; · &nbsp;ENGINE TUNING&nbsp; · &nbsp;EFI SERVICE&nbsp; · &nbsp;INJECTOR CLEANING&nbsp; · &nbsp;</span></div></div><div class="loop-strip loop-strip-light" aria-hidden="true"><div class="loop-strip-track"><span data-bind-text="marquee_text">COMPUTERIZED DIAGNOSTICS&nbsp; · &nbsp;ENGINE TUNING&nbsp; · &nbsp;EFI SERVICE&nbsp; · &nbsp;INJECTOR CLEANING&nbsp; · &nbsp;</span><span data-bind-text="marquee_text">COMPUTERIZED DIAGNOSTICS&nbsp; · &nbsp;ENGINE TUNING&nbsp; · &nbsp;EFI SERVICE&nbsp; · &nbsp;INJECTOR CLEANING&nbsp; · &nbsp;</span></div></div></section>
<section class="editorial-intro reveal-section" id="about-intro"><div class="section-number">01 — THE WORKSHOP</div><div class="editorial-copy"><h2><span data-bind-text="intro_title">A CAREFUL LOOK AT</span><br><em data-bind-text="intro_emphasis">WHAT YOUR CAR NEEDS.</em></h2><p data-bind="sub_about">Review the findings, ask questions and discuss the next step before authorizing work.</p><a class="text-link" href="/about/"><span data-bind-text="intro_link">OUR APPROACH</span> <span>↗</span></a></div><div class="editorial-photo"><img data-bind-img="hero_image" alt="Workshop vehicle and diagnostic environment"><span>VISUALIZATION · WORKSHOP MEDIA</span></div></section>
<section class="interactive-services reveal-section" id="services"><div class="section-heading"><div><div class="section-number">02 — WHAT WE DO</div><h2><span data-bind-text="services_title">WORKSHOP SERVICES</span><br><em data-bind-text="services_emphasis">FOR YOUR VEHICLE.</em></h2></div><a class="text-link" href="/services/"><span data-bind-text="services_link">ALL SERVICES</span> <span>↗</span></a></div><div class="arc-services" data-arc-services aria-label="Workshop services carousel"><div class="arc-services-stage"><div class="service-experience-grid" data-grid="services"></div></div><div class="arc-services-controls"><button type="button" data-arc-prev aria-label="Previous service">←</button><div class="arc-services-dots" data-arc-dots role="group" aria-label="Choose a service"></div><button type="button" data-arc-next aria-label="Next service">→</button></div></div></section>
<section class="technology-section reveal-section" id="technology"><div class="section-heading"><div><div class="section-number">03 — DIAGNOSTIC TECHNOLOGY</div><h2><span data-bind-text="technology_title">REVIEW THE DATA.</span><br><em data-bind-text="technology_emphasis">DISCUSS NEXT STEPS.</em></h2></div><p data-bind="h_machinery_sub">Launch X431 master computer and diagnostic equipment for evidence-led service.</p></div><div class="technology-feature"><div class="tech-image"><img data-bind-img="m1_image" alt="Technician and workshop diagnostic equipment"><span>WORKSHOP MEDIA / 01</span></div><div class="tech-copy"><span class="eyebrow">DATA-LED WORKFLOW</span><h3><span data-bind-text="technology_feature_title">Clear findings.</span><br><em data-bind-text="technology_feature_emphasis">Confident decisions.</em></h3><p data-bind-text="technology_feature_copy">Computerized diagnostics help identify reported faults and review live vehicle data before repair decisions are made.</p><a class="text-link" href="/technology/"><span data-bind-text="technology_link">EXPLORE TECHNOLOGY</span> <span>↗</span></a></div></div></section>
<section class="horizontal-story" id="story"><div class="story-head"><span class="section-number" data-bind-text="story_label">04 — HOW WE WORK</span><span><span data-bind-text="story_hint">SCROLL TO MOVE</span> <b>→</b></span></div><div class="story-rail"><article class="story-panel"><span>01 / PRECISION</span><h3><span data-bind-text="story1_title">Start with</span><br><em data-bind-text="story1_emphasis">the evidence.</em></h3><p data-bind-text="story1_copy">Begin with the concern you bring in and a diagnostic check before parts decisions.</p></article><article class="story-panel"><span>02 / DIAGNOSTICS</span><h3><span data-bind-text="story2_title">Read the</span><br><em data-bind-text="story2_emphasis">vehicle data.</em></h3><p data-bind-text="story2_copy">Inspect fault codes and live readings with the available diagnostic setup.</p></article><article class="story-panel"><span>03 / TECHNOLOGY</span><h3><span data-bind-text="story3_title">Use the</span><br><em data-bind-text="story3_emphasis">right tools.</em></h3><p data-bind-text="story3_copy">Computerized testing and workshop equipment support a measured process.</p></article><article class="story-panel"><span>04 / PERFORMANCE</span><h3><span data-bind-text="story4_title">Repair with</span><br><em data-bind-text="story4_emphasis">purpose.</em></h3><p data-bind-text="story4_copy">Discuss findings and service options before moving forward with the work.</p></article><article class="story-panel"><span>05 / EXPERTISE</span><h3><span data-bind-text="story5_title">Verify before</span><br><em data-bind-text="story5_emphasis">handover.</em></h3><p data-bind-text="story5_copy">Recheck the reported concern and explain the work completed.</p></article></div></section>
<section class="projects-section reveal-section" id="projects"><div class="section-heading"><div><div class="section-number">05 — WORKSHOP GALLERY</div><h2><span data-bind-text="gallery_title">INSIDE THE</span><br><em data-bind-text="gallery_emphasis">WORKSHOP.</em></h2></div><a class="text-link" href="/work/"><span data-bind-text="gallery_link">VIEW GALLERY</span> <span>↗</span></a></div><p class="disclaimer-note" data-bind-text="gallery_disclaimer">Workshop imagery from the current site media library. Not presented as individually verified customer projects.</p><div class="drag-gallery" data-drag-gallery></div></section>

<section class="arc-testimonials-section reveal-section" id="reviews" aria-label="Customer reviews"><div class="arc-testimonials-heading"><span class="section-number">06 — CUSTOMER REVIEWS</span><h2><span class="review-heading-accessible">REVIEWS FROM</span><span class="review-origami-word" data-origami-fold="REVIEWS">REVIEWS</span><span class="review-heading-from"> FROM</span><br><em>OUR CUSTOMERS.</em></h2></div><div class="workshop-spotlight-wrap"><span class="section-number">INSIDE THE WORKSHOP</span><div data-workshop-orbit></div></div><div class="arc-testimonials-stage" data-reviews data-arc-testimonials></div></section>
<section class="location-section reveal-section" id="location"><div><div class="section-number">07 — VISIT US</div><h2 data-bind="visit_title">Visit Our Workshop</h2><p data-bind="c_addr">Tool Plaza, Peshawar Ring Rd., near Al Haj Sher Tower, Hayatabad, Peshawar</p><div class="location-contacts"><a data-bind-href="m1_phone" href="tel:03059386182" data-bind="m1_phone">0305-9386182</a><a data-bind-href="m1_wa" data-wa-message="Hello, I would like information about workshop services." href="https://wa.me/923059386182" target="_blank" rel="noopener">WHATSAPP ↗</a><span data-bind="c_hours">Daily · 9:30 AM–7:00 PM (holiday hours may differ; check the map pin before visiting).</span></div></div><a class="btn btn-outline" data-bind-href="map_link" href="https://maps.app.goo.gl/TxmLZivNFYGbmN946" target="_blank" rel="noopener" data-bind="loc_btn">OPEN WORKSHOP MAP PIN</a></section>
<section class="final-cta reveal-section"><div class="cta-image"><img data-bind-img="hero_image" alt="Workshop environment"></div><div class="final-cta-copy"><span class="section-number">08 — YOUR NEXT STEP</span><h2><span data-bind-text="cta_title">READY TO BOOK?</span><br><em data-bind-text="cta_emphasis">OR HAVE A QUESTION?</em></h2><p data-bind-text="cta_copy">Tell us what your vehicle needs. We’ll help you choose the next step.</p><div class="hero-cta"><a href="/book-appointment" class="btn btn-blue magnetic"><span data-bind-text="cta_button">BOOK AN APPOINTMENT</span> <span>↗</span></a><a href="/contact/" class="hero-contact"><span data-bind-text="cta_contact">CONTACT WORKSHOP</span> <span>↗</span></a></div></div></section>
</main>
''')

about_body = chrome('about', f'''
{page_hero('<span data-bind="h_about">About the</span>', 'h_about_red', 'h_about_red', '<span data-bind="sub_about">Fifteen years on the bench in Karachi — a workshop where every claim is backed by scanner data and every job ends with a clean zero-fault report.</span>')}
<section class="sec about-story-section"><div class="container">
  <div class="about-story-grid">
    <div class="about-story-copy">
      <span class="section-number">THE WORKSHOP / OUR APPROACH</span>
      <h2>A bench, not a shop.</h2>
      <p style="margin-top:18px">Shehzad Auto Tuning Workshop was built around one rule: <b>no work without data.</b> Every car that enters the bay goes through the Launch X431 before a single bolt is touched — you see the live fault codes, fuel trims, and sensor readings on screen, in your presence.</p>
      <p style="margin-top:14px">Injectors are cleaned in a calibrated ASNU ultrasonic bath and flow-bench tested. Throttle bodies are decoked and relearned. And nothing leaves the workshop without a final road validation and a zero-fault report in your hand. That is the whole philosophy — surgical, honest, repeatable.</p>
      <div style="margin-top:30px"><a class="btn btn-red" href="/pricing/">View Packages {IC['arrow']}</a></div>
    </div>
    <div class="about-story-media"><img data-bind-img="m2_image" alt="Inside the workshop"></div>
  </div>
</div></section>
<section class="sec about-team-section"><div class="container">
  <span class="section-number">THE PEOPLE BEHIND THE BENCH</span>
  <h2 style="font-size:clamp(26px,3vw,34px);margin-top:14px">The hands behind the <span class="red">bench</span>.</h2>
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

def uiverse_package_cards():
    cards = []
    details = []
    plans = [(1, 'BASE / DIAGNOSTICS', 'uiverse-plan-basic'), (2, 'ENGINE / EFI', 'uiverse-plan-efi'), (3, 'FULL WORKSHOP PACKAGE', 'uiverse-plan-master')]
    for index, label, class_name in plans:
        cards.append(f'''<article class="uiverse-plan-card {class_name}">
  <div class="uiverse-card-inner">
    <div class="uiverse-card-top"><span>{label}</span><span class="uiverse-chip" aria-hidden="true"></span></div>
    <div class="uiverse-card-bottom">
      <div class="uiverse-card-info"><span class="uiverse-label">WORKSHOP PACKAGE</span><span class="uiverse-value" data-bind-text="pkg{index}_t">Package</span></div>
      <div class="uiverse-card-price"><span class="uiverse-price-currency">PKR</span><span class="uiverse-price-value" data-bind-text="pkg{index}_price">0</span><span class="uiverse-price-unit" data-bind-text="pkg{index}_per">/ vehicle</span></div>
    </div>
  </div>
</article>''')
        details.append(f'''<article class="uiverse-package-detail"><span class="uiverse-package-index">PACKAGE 0{index}</span><h3 data-bind-text="pkg{index}_t">Workshop package</h3><p class="uiverse-package-amount">PKR <span data-bind-text="pkg{index}_price">0</span> <small data-bind-text="pkg{index}_per">/ vehicle</small></p><ul data-bind="pkg{index}_f"></ul><a class="uiverse-package-link" href="/book-appointment">Request this package <span aria-hidden="true">↗</span></a></article>''')
    return f'''<section class="uiverse-pricing-section" data-uiverse-pricing>
  <header class="uiverse-pricing-heading"><span class="section-number">WORKSHOP PRICING / 01</span><h2>Choose a service<br><em>for your vehicle.</em></h2><p>Published workshop package prices in PKR. Confirm vehicle suitability and current availability with the team.</p></header>
  <div class="uiverse-app-container"><div class="uiverse-wallet" aria-label="Stack of Shehzad Auto workshop package cards">
    <div class="uiverse-wallet-back" aria-hidden="true"></div>{''.join(cards)}
    <div class="uiverse-pocket"><svg class="uiverse-pocket-svg" viewBox="0 0 280 160" fill="none" aria-hidden="true"><path d="M 0 20 C 0 10, 5 10, 10 10 C 20 10, 25 25, 40 25 L 240 25 C 255 25, 260 10, 270 10 C 275 10, 280 10, 280 20 L 280 120 C 280 155, 260 160, 240 160 L 40 160 C 20 160, 0 155, 0 120 Z" fill="#1e341e"></path><path d="M 8 22 C 8 16, 12 16, 15 16 C 23 16, 27 29, 40 29 L 240 29 C 253 29, 257 16, 265 16 C 268 16, 272 16, 272 22 L 272 120 C 272 150, 255 152, 240 152 L 40 152 C 25 152, 8 152, 8 120 Z" stroke="#3d5635" stroke-width="1.5" stroke-dasharray="6 4"></path></svg>
      <div class="uiverse-pocket-content"><div class="uiverse-balance-slot"><div class="uiverse-balance-stars" aria-hidden="true">SATW</div><div class="uiverse-balance-real">3 service packages</div></div><div class="uiverse-balance-label">Workshop packages</div><div class="uiverse-eye-wrap" aria-hidden="true"><svg class="uiverse-eye uiverse-eye-slash" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle><line x1="3" y1="3" x2="21" y2="21"></line></svg><svg class="uiverse-eye uiverse-eye-open" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg></div></div>
    </div>
  </div></div>
  <div class="uiverse-package-grid">{''.join(details)}</div>
  <div class="uiverse-pricing-note"><p>Need help choosing? Contact the workshop with your vehicle details before booking.</p><a class="btn btn-blue" href="/contact/">Ask the workshop</a></div>
  <div class="uiverse-receipt-caption">Preview the current package rates on a workshop-style receipt. This is a price-list preview, not a paid invoice.</div>
  <div class="uiverse-receipt" data-uiverse-receipt>
    <div class="uiverse-receipt-printer" aria-hidden="true"></div>
    <div class="uiverse-receipt-display" aria-live="polite"><span class="uiverse-receipt-message">Click to print</span><div class="uiverse-receipt-letters" aria-hidden="true"><span class="uiverse-receipt-letter">P</span><span class="uiverse-receipt-letter">r</span><span class="uiverse-receipt-letter">i</span><span class="uiverse-receipt-letter">n</span><span class="uiverse-receipt-letter">t</span><span class="uiverse-receipt-letter">i</span><span class="uiverse-receipt-letter">n</span><span class="uiverse-receipt-letter">g</span><span class="uiverse-receipt-letter">.</span><span class="uiverse-receipt-letter">.</span><span class="uiverse-receipt-letter">.</span></div></div>
    <button class="uiverse-receipt-button" type="button" aria-label="Print workshop package price preview">🖨</button>
    <div class="uiverse-receipt-paper-wrap" aria-hidden="true"><div class="uiverse-receipt-paper">
      <div class="uiverse-receipt-header"><span><b data-bind="brand_top">Shehzad</b> Auto Tuning<br><span data-bind="c_addr">Tool Plaza, Peshawar Ring Rd., near Al Haj Sher Tower, Hayatabad, Peshawar</span><br>PACKAGE PRICE PREVIEW</span><div class="uiverse-receipt-logo" aria-hidden="true">🚘</div></div>
      <div class="uiverse-receipt-subheader">Workshop rate list<br>PKR · Please confirm before service</div>
      <table class="uiverse-receipt-table"><tbody>
        <tr><th>Package</th><th>Qty</th><th>Price</th></tr>
        <tr><td data-bind-text="pkg1_t">Diagnostics</td><td>1 x</td><td data-bind-text="pkg1_price">1,000</td></tr>
        <tr><td data-bind-text="pkg2_t">EFI Service</td><td>1 x</td><td data-bind-text="pkg2_price">2,500</td></tr>
        <tr><td data-bind-text="pkg3_t">Full Package</td><td>1 x</td><td data-bind-text="pkg3_price">4,000</td></tr>
        <tr class="uiverse-receipt-total"><td colspan="2">Rate-list sum*</td><td data-receipt-total>7,500</td></tr>
      </tbody></table>
      <div class="uiverse-receipt-thanks">*Not an invoice or final quote. Thank you!</div>
    </div></div>
  </div>
</section>'''

packages_body = chrome('pricing', f'''{page_hero('<span>Pricing</span>', 'h_packages_red', 'h_packages_red', 'Workshop packages and current prices in Pakistani rupees.')}
<main class="inner-experience-page container">{uiverse_package_cards()}</main>''')

# From Uiverse.io by marcelodolza - [https://uiverse.io/marcelodolza/fat-zebra-11](https://uiverse.io/marcelodolza/fat-zebra-11)
# MIT License, Copyright (c) marcelodolza (Marcelo Dolza)
uiverse_send_button = '''<button class="uiverse-send-button btn" type="submit" aria-label="Send message">
  <div class="uiverse-send-outline" aria-hidden="true"></div>
  <div class="uiverse-send-state uiverse-send-state--default" aria-hidden="true">
    <div class="uiverse-send-icon"><svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g style="filter:url(#uv-send-shadow)"><path d="M14.2199 21.63C13.0399 21.63 11.3699 20.8 10.0499 16.83L9.32988 14.67L7.16988 13.95C3.20988 12.63 2.37988 10.96 2.37988 9.78001C2.37988 8.61001 3.20988 6.93001 7.16988 5.60001L15.6599 2.77001C17.7799 2.06001 19.5499 2.27001 20.6399 3.35001C21.7299 4.43001 21.9399 6.21001 21.2299 8.33001L18.3999 16.82C17.0699 20.8 15.3999 21.63 14.2199 21.63ZM7.63988 7.03001C4.85988 7.96001 3.86988 9.06001 3.86988 9.78001C3.86988 10.5 4.85988 11.6 7.63988 12.52L10.1599 13.36C10.3799 13.43 10.5599 13.61 10.6299 13.83L11.4699 16.35C12.3899 19.13 13.4999 20.12 14.2199 20.12C14.9399 20.12 16.0399 19.13 16.9699 16.35L19.7999 7.86001C20.3099 6.32001 20.2199 5.06001 19.5699 4.41001C18.9199 3.76001 17.6599 3.68001 16.1299 4.19001L7.63988 7.03001Z" fill="currentColor"/><path d="M10.11 14.4C9.92005 14.4 9.73005 14.33 9.58005 14.18C9.29005 13.89 9.29005 13.41 9.58005 13.12L13.16 9.53C13.45 9.24 13.93 9.24 14.22 9.53C14.51 9.82 14.51 10.3 14.22 10.59L10.64 14.18C10.5 14.33 10.3 14.4 10.11 14.4Z" fill="currentColor"/></g><defs><filter id="uv-send-shadow"><feDropShadow dx="0" dy="1" stdDeviation="0.6" flood-opacity="0.5"/></filter></defs></svg></div>
    <p><span style="--i:0">S</span><span style="--i:1">e</span><span style="--i:2">n</span><span style="--i:3">d</span><span style="--i:4">M</span><span style="--i:5">e</span><span style="--i:6">s</span><span style="--i:7">s</span><span style="--i:8">a</span><span style="--i:9">g</span><span style="--i:10">e</span></p>
  </div>
  <div class="uiverse-send-state uiverse-send-state--sent" aria-hidden="true">
    <div class="uiverse-send-icon"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" height="1em" width="1em" stroke-width="0.5px" stroke="black"><g style="filter:url(#uv-send-shadow)"><path fill="currentColor" d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75ZM12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 6.9 17.1 2.75 12 2.75Z"/><path fill="currentColor" d="M10.5795 15.5801C10.3795 15.5801 10.1895 15.5001 10.0495 15.3601L7.21945 12.5301C6.92945 12.2401 6.92945 11.7601 7.21945 11.4701C7.50945 11.1801 7.98945 11.1801 8.27945 11.4701L10.5795 13.7701L15.7195 8.6301C16.0095 8.3401 16.4895 8.3401 16.7795 8.6301C17.0695 8.9201 17.0695 9.4001 16.7795 9.6901L11.1095 15.3601C10.9695 15.5001 10.7795 15.5801 10.5795 15.5801Z"/></g></svg></div>
    <p><span style="--i:5">S</span><span style="--i:6">e</span><span style="--i:7">n</span><span style="--i:8">t</span></p>
  </div>
</button>'''

contact_body = chrome('contact', f'''
{page_hero('<span data-bind="h_contact">Contact</span>', 'h_contact_red', 'h_contact_red', '<span data-bind="sub_contact">One call to a master technician — not a call center. We answer, we explain the data, and we quote before any work begins.</span>')}
<section class="sec" style="padding-top:0"><div class="container">
  <a class="btn btn-blue" href="/book-appointment">BOOK AN APPOINTMENT ↗</a><div class="loc-items">
    <div class="loc-it"><div class="l1">Address</div><div class="l2" data-bind="c_addr">Address</div></div>
    <div class="loc-it"><div class="l1">Working Hours</div><div class="l2" data-bind="c_hours">Hours</div></div>
    <div class="loc-it"><div class="l1">Amenities</div><div class="l2" data-bind="c_amen">Amenities</div></div>
    <div class="loc-it"><div class="l1">Email</div><div class="l2"><a data-bind-href="c_email" data-bind="c_email" href="mailto:shehzadautotuningworkshop@gmail.com" style="color:var(--red2)">shehzadautotuningworkshop@gmail.com</a></div></div>
  </div>
  <div class="loc-grid" style="display:grid;grid-template-columns:1fr 1.1fr;gap:56px;align-items:start;margin-top:56px">
    <div class="loc-map map-search-panel" style="border-radius:0;min-height:320px;display:flex;flex-direction:column;justify-content:center;padding:clamp(24px,5vw,52px)">
      <span class="section-number">AREA SEARCH · VERIFY BEFORE TRAVEL</span>
      <h3 style="font-size:clamp(24px,3vw,38px);margin:14px 0" data-bind="visit_title">Shehzad Auto Tuning Workshop</h3>
      <p data-bind="c_addr">Tool Plaza, Peshawar Ring Rd., near Al Haj Sher Tower, Hayatabad, Peshawar</p>
      <a class="btn btn-outline" style="align-self:flex-start;margin-top:20px" data-bind-href="map_link" href="{MAPS_URL}" target="_blank" rel="noopener">OPEN WORKSHOP MAP PIN ↗</a>
      <p style="margin-top:14px;font-size:11px">Open the workshop map pin. Please call ahead to confirm availability before visiting.</p>
    </div>
    <div class="form-card">
      <h3 style="font-size:20px;margin-bottom:20px">Send us a <span class="red">message</span></h3>
      <form data-form="contact">
        <div class="form-grid">
          <div class="field"><label>Full Name *</label><input name="name" required placeholder="Your name"></div>
          <div class="field"><label>Phone *</label><input name="phone" required placeholder="03xx-xxxxxxx"></div>
          <div class="field full"><label>Email (optional)</label><input name="email" type="email" placeholder="you@example.com"></div>
          <div class="field full"><label>Message *</label><textarea name="message" required placeholder="Car model, year, symptoms…"></textarea></div>
          <div class="full"><div class="uiverse-send-slot">{uiverse_send_button}</div></div>
          <div class="full"><div class="paper-plane-widget" data-paper-plane></div></div>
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
      <div class="admin-theme-wrap"><span>Appearance</span><div id="admin-theme-control" data-pull-theme="admin" aria-label="Pull to switch admin theme"></div></div>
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
        <div class="admin-page-head"><div><span class="admin-eyebrow">WORKSHOP OVERVIEW</span><h2>Dashboard</h2><p class="desc">A live snapshot of appointment requests, enquiries, and website content.</p></div><button class="btn btn-ghost" type="button" data-refresh-dashboard>Refresh data</button></div>
        <div class="kpis">
          <div class="kpi"><div class="k">Total Bookings</div><div class="v" id="kpi-book">0</div><div class="s">all appointment requests</div></div>
          <div class="kpi"><div class="k">Needs Follow-up</div><div class="v" id="kpi-msg">0</div><div class="s">new bookings and enquiries</div></div>
          <div class="kpi"><div class="k">Bookings · 7 Days</div><div class="v" id="kpi-week">0</div><div class="s">recent activity</div></div>
          <div class="kpi"><div class="k">New Enquiries</div><div class="v" id="kpi-users">0</div><div class="s">waiting for a response</div></div>
        </div>
        <div class="admin-shortcuts"><button type="button" data-go-tab="book">Review bookings <span>→</span></button><button type="button" data-go-tab="msg">Open customer messages <span>→</span></button><button type="button" data-go-tab="content">Edit site content <span>→</span></button><button type="button" data-go-tab="images">Manage workshop photos <span>→</span></button></div>
        <div class="a-card table-card"><h3>Recent Bookings</h3><div class="cd">Latest appointment requests from the website.</div>
          <table class="tbl"><thead><tr><th>Name</th><th>Phone</th><th>Service</th><th>Date</th><th>Status</th><th>Received</th></tr></thead><tbody id="recent-table"></tbody></table>
        </div>
      </div>
      <div class="a-pane" id="pane-content" style="display:none">
        <h2>Content &amp; Text</h2><p class="desc">Edit any text on the website — save on change, applies across all pages instantly.</p>
        <div id="content-editor"></div>
        <div id="banner-mgr"></div>
        <div id="svc-mgr"></div>
        <div id="step-mgr"></div>
        <div id="review-mgr"></div>
      </div>
      <div class="a-pane" id="pane-images" style="display:none">
        <h2>Images &amp; Gallery</h2><p class="desc">Replace the hero car photo and technician photos, or add/remove gallery photos. Paste a link or upload a file (keep under 1.4 MB).</p>
        <div class="a-card"><h3>Sitewide Images</h3><div class="cd">Changes save to browser storage and apply to every page.</div><div id="image-editor"></div></div>
        <div id="gal-mgr"></div>
      </div>
      <div class="a-pane" id="pane-book" style="display:none">
        <div class="admin-page-head"><div><span class="admin-eyebrow">CUSTOMER REQUESTS</span><h2>Bookings</h2><p class="desc">Review requests, update appointment status, or export a CSV copy.</p></div><button class="btn btn-ghost" type="button" data-export="bookings">Export CSV</button></div>
        <div class="admin-toolbar"><input id="book-search" type="search" placeholder="Search name, phone, service, notes…" aria-label="Search bookings"><button class="btn btn-ghost" type="button" data-refresh="bookings">Refresh</button></div>
        <div class="a-card table-card"><table class="tbl"><thead><tr><th>Customer</th><th>Phone</th><th>Service</th><th>Preferred time</th><th>Notes</th><th>Status</th><th>Received</th><th></th></tr></thead><tbody id="book-table"></tbody></table></div>
      </div>
      <div class="a-pane" id="pane-msg" style="display:none">
        <div class="admin-page-head"><div><span class="admin-eyebrow">CUSTOMER ENQUIRIES</span><h2>Messages</h2><p class="desc">Track follow-ups and keep incoming enquiries organised.</p></div><button class="btn btn-ghost" type="button" data-export="messages">Export CSV</button></div>
        <div class="admin-toolbar"><input id="msg-search" type="search" placeholder="Search name, phone, email, message…" aria-label="Search messages"><button class="btn btn-ghost" type="button" data-refresh="messages">Refresh</button></div>
        <div class="a-card table-card"><table class="tbl"><thead><tr><th>From</th><th>Phone</th><th>Email</th><th>Subject / message</th><th>Status</th><th>Received</th><th></th></tr></thead><tbody id="msg-table"></tbody></table></div>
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

# Extensionless multi-page route output, keeping legacy .html pages intact.
import re

def slugify(value):
    return re.sub(r'[^a-z0-9]+', '-', str(value).lower()).strip('-')

services_body = chrome('services', f'''
{page_hero('<span>Workshop</span>', 'h_services_red', 'h_services_red', '<span data-bind="h_services_sub">Verified services currently managed in the workshop CMS.</span>')}
<section class="sec inner-route"><div class="container"><div class="section-number">SERVICE DIRECTORY / LIVE CMS</div><p class="sub" data-bind="h_services_sub">Choose a service to see its current workshop description.</p><div class="service-experience-grid" data-grid="services"></div></div></section>
''')

def service_detail_body(slug):
    return chrome('services', f'''
<main class="inner-experience-page"><section class="detail-hero container" data-service-detail="{slug}" data-service-detail-index="{SERVICE_SLUGS.index(slug)}" data-service-slug="{slug}"><span class="section-number">SHEHZAD AUTO / SERVICE</span><h1 data-service-title>Loading service…</h1><p data-service-copy></p><a class="btn btn-blue" href="/book-appointment">REQUEST AN APPOINTMENT ↗</a><a class="text-link" href="/services/">ALL SERVICES</a><img data-bind-img="hero_image" alt="Workshop service environment"></section><section class="sec container"><h2>Discuss the right next step</h2><p>Service availability and the recommended approach depend on the vehicle and its reported concern. Contact the workshop before visiting.</p><a class="btn btn-outline" href="/contact/">CONTACT THE WORKSHOP ↗</a></section></main>
''')

technology_body = chrome('technology', f'''
{page_hero('<span>Workshop</span>', 'h_machinery_red', 'h_machinery_red', '<span data-bind="h_machinery_sub">Diagnostic tools and workshop equipment currently listed in the site content.</span>')}
<main class="inner-experience-page"><section class="tech-route container"><div class="section-number">EQUIPMENT / PROCESS</div><h2>Evidence before<br><em>recommendation.</em></h2><p data-bind="h_machinery_sub">Workshop equipment information.</p><div class="technology-panels"><article><span>01 / DIAGNOSTICS</span><h3>Computerized scanning</h3><p>Use the diagnostic process described by the workshop to review stored faults and vehicle data.</p></article><article><span>02 / INJECTOR SERVICE</span><h3>Test, clean, inspect</h3><p>Service details are confirmed with the workshop before booking; vehicle needs can vary.</p></article><article><span>03 / VERIFICATION</span><h3>Explain the findings</h3><p>Ask the technician about the observed readings and proposed work before authorizing repairs.</p></article></div><img data-bind-img="m1_image" alt="Workshop technician and equipment"></section></main>
''')


projects_body = chrome('projects', '''
<main class="visionaries-page"><section class="vis-root" data-visionaries tabindex="0" aria-label="Interactive workshop gallery"></section></main>
''')

def project_detail_body(index):
    n = index + 1
    return chrome('projects', f'''
<main class="inner-experience-page"><section class="project-detail container" data-project-asset="{index}"><div><span class="section-number">WORKSHOP MEDIA / {n:02d}</span><h1>Workshop <em>image.</em></h1><p>This image comes from the current workshop media library. It is not represented as a verified customer project or before/after repair record.</p><a class="text-link" href="/work/">BACK TO GALLERY ↗</a></div><img data-project-image alt="Workshop media image {n:02d}"></section></main>
''')

reviews_body = chrome('reviews', '''
<main class="customer-reviews-page">
  <section class="customer-reviews-heading container"><span class="section-number">CUSTOMER REVIEWS / VERIFIED SOURCES</span><h1>What customers <em>say.</em></h1><p>Reviews are shown with their source so you can check the original. Only customer feedback with a verifiable link is published.</p></section>
  <section class="customer-reviews-content container" aria-label="Customer reviews"><div data-reviews></div></section>
</main>
''')

book_body = chrome('packages', f'''
{page_hero('<span>Book a</span>', 'h_packages_red', 'h_packages_red', '<span data-bind="sub_packages">Request a time. The workshop will contact you to confirm availability.</span>')}
<main class="inner-experience-page container"><section class="booking-route"><div class="booking-intro"><span class="section-number">APPOINTMENT REQUEST</span><h2>Tell us about<br><em>your vehicle.</em></h2><p>Submitting a request does not confirm an appointment. The workshop will follow up using the phone number you provide.</p><a data-bind-href="m1_phone" href="tel:03059386182" data-bind="m1_phone">0305-9386182</a></div><div class="form-card"><form data-form="booking"><div class="form-grid"><div class="field"><label for="booking-name">Customer name *</label><input id="booking-name" name="name" required minlength="2" maxlength="120" autocomplete="name"></div><div class="field"><label for="booking-phone">Phone number *</label><input id="booking-phone" name="phone" required minlength="7" maxlength="32" autocomplete="tel" inputmode="tel"></div><div class="field"><label for="booking-car">Vehicle make / model</label><input id="booking-car" name="car" maxlength="120" autocomplete="off"></div><div class="field"><label for="booking-year">Vehicle year (optional)</label><input id="booking-year" name="year" inputmode="numeric" pattern="[0-9]{4}" maxlength="4"><label for="booking-service">Requested service</label><select id="booking-service" name="service" data-service-options><option>Loading workshop services…</option></select></div><div class="field"><label for="booking-date">Preferred date</label><input id="booking-date" type="date" name="date"></div><div class="field"><label for="booking-time">Preferred time</label><select id="booking-time" name="time"><option value="">No preference</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></div><div class="field full"><label for="booking-notes">Additional message</label><textarea id="booking-notes" name="notes" maxlength="1800" rows="4" placeholder="Symptoms or anything the technician should know"></textarea></div><div class="full"><button class="btn btn-blue" type="submit">SEND APPOINTMENT REQUEST <span>↗</span></button><p class="form-status" aria-live="polite"></p></div></div></form></div></section></main>
''')

faq_body = chrome('contact', f'''
{page_hero('<span>Frequently</span>', 'h_contact_red', 'h_contact_red', 'Answers based on the current workshop information. Confirm details with the team before a visit.')}
<main class="inner-experience-page container"><section class="faq-list"><details><summary>How do I request an appointment?</summary><p>Use the booking form or contact the workshop by phone or WhatsApp. A submitted request is not confirmed until the workshop replies.</p></details><details><summary>What information should I share?</summary><p>Share your vehicle make/model, contact number and symptoms so the workshop can discuss the request.</p></details><details><summary>Where is the workshop?</summary><p data-bind="c_addr">Tool Plaza, Peshawar Ring Rd., near Al Haj Sher Tower, Hayatabad, Peshawar</p><a data-bind-href="map_link" href="https://maps.app.goo.gl/TxmLZivNFYGbmN946" target="_blank" rel="noopener">Open workshop map pin ↗</a></details><details><summary>What are the current contact details and hours?</summary><p><span data-bind="c_hours">See contact page for current hours.</span> · <a data-bind-href="m1_phone" href="tel:03059386182" data-bind="m1_phone">0305-9386182</a></p></details><details><summary>Can you confirm service price before work?</summary><p>Contact the workshop with the vehicle and service details to confirm current availability and price.</p></details></section></main>
''')

privacy_body = chrome('contact', f'''
{page_hero('<span>Privacy</span>', 'h_contact_red', 'h_contact_red', 'How the existing website handles appointment and contact requests.')}
<main class="legal-copy container"><p data-bind-text="privacy_notice">Privacy notice is awaiting business review.</p><p>For a correction or deletion request, contact the workshop using the details on the <a href="/contact/">contact page</a>. This page is a plain-language website notice, not legal advice; verify the final policy with the business before relying on it as a formal legal document.</p></main>
''')

terms_body = chrome('contact', f'''
{page_hero('<span>Website</span>', 'h_contact_red', 'h_contact_red', 'Terms for using the workshop website and sending service requests.')}
<main class="legal-copy container"><p data-bind-text="terms_notice">Website terms are awaiting business review.</p><p>This concise site notice should be reviewed by the business for local legal requirements before use as formal terms. Contact the workshop with questions via the <a href="/contact/">contact page</a>.</p></main>
''')

pages = {
    'index.html': page('Shehzad Auto Tuning Workshop — Precision Diagnostics & EFI | Karachi', 'home', home_body, route='/', description='Computerized vehicle diagnostics, EFI services and workshop appointment requests for Shehzad Auto Tuning Workshop in Karachi.'),
    'about.html': page('About Shehzad Auto Tuning Workshop', 'about', about_body, route='/about/', description='Learn about Shehzad Auto Tuning Workshop and contact the workshop team in Karachi.'),
    'contact.html': page('Contact Shehzad Auto Tuning Workshop | Karachi', 'contact', contact_body, route='/contact/', description='Contact Shehzad Auto Tuning Workshop, request service information or find directions in Karachi.'),
    'admin.html': page('Admin Panel — Shehzad Auto Tuning Workshop', '', ADMIN_BODY, admin=True, route='/admin.html', description='Secure workshop administration.'),
    'about/index.html': page('About Shehzad Auto Tuning Workshop', 'about', about_body, route='/about/', description='Learn about Shehzad Auto Tuning Workshop and contact the workshop team in Karachi.'),
    'services/index.html': page('Vehicle Services | Shehzad Auto Tuning Workshop', 'services', services_body, route='/services/', description='Browse current computerized diagnostics, EFI and tuning services managed by the workshop.'),
    'technology/index.html': page('Diagnostic Technology | Shehzad Auto Tuning Workshop', 'technology', technology_body, route='/technology/', description='Workshop equipment and diagnostic process information.'),
    'work/index.html': page('Our Work | Shehzad Auto Tuning Workshop', 'work', projects_body, route='/work/', description='Browse workshop media, not asserted as verified customer projects.'),
    'reviews/index.html': page('Customer Reviews | Shehzad Auto Tuning Workshop', 'reviews', reviews_body, route='/reviews/', description='Read customer reviews and follow verified sources for Shehzad Auto Tuning Workshop.'),
    'pricing/index.html': page('Pricing | Shehzad Auto Tuning Workshop', 'pricing', packages_body, route='/pricing/', description='Request current service pricing directly from the workshop.'),
    'contact/index.html': page('Contact Shehzad Auto Tuning Workshop | Karachi', 'contact', contact_body, route='/contact/', description='Contact the workshop by phone or send a message.'),
    'book-appointment/index.html': page('Book an Appointment | Shehzad Auto Tuning Workshop', 'contact', book_body, route='/book-appointment', description='Request an appointment. The workshop will contact you to confirm availability.'),
    'faq/index.html': page('Frequently Asked Questions | Shehzad Auto Tuning', 'contact', faq_body, route='/faq/', description='Answers about contacting the workshop, appointment requests and service information.'),
    'privacy/index.html': page('Privacy Notice | Shehzad Auto Tuning Workshop', 'contact', privacy_body, route='/privacy/', description='Plain-language privacy notice for website contact and appointment requests.'),
    'terms/index.html': page('Website Terms | Shehzad Auto Tuning Workshop', 'contact', terms_body, route='/terms/', description='Website information and appointment request terms.'),
}

SERVICE_SLUGS = [
    'computer-engine-tuning', 'obd-diagnostics', 'throttle-injector-cleaning'
]
# Old generated paths remain as non-promotional directory redirects so outdated offers are not advertised.
retired_service_slugs = ['efi-repair', 'fuel-average-boost', 'engine-missing-solutions']
for slug in retired_service_slugs:
    path = f'/services/{slug}/'
    retired = chrome('services', '<main class="inner-experience-page container"><section class="detail-hero"><span class="section-number">SERVICE INFORMATION</span><h1>Service list updated.</h1><p>This legacy page is no longer an active service offer. Please check the current workshop service directory or contact the workshop to confirm scope.</p><a class="btn btn-blue" href="/services/">CURRENT SERVICES ↗</a></section></main>')
    pages[f'services/{slug}/index.html'] = page('Service Directory Updated | Shehzad Auto Tuning', 'services', retired, route=path, description='This legacy service page has been retired. See the current workshop service directory.')

sitemap_routes = sorted(set([
    '/', '/about/', '/services/', '/technology/', '/pricing/', '/work/', '/reviews/', '/contact/', '/book-appointment', '/privacy/', '/terms/',
]))
open(f'{ROOT}/sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>https://shehzad-auto-tuning-workshop.vercel.app{route}</loc></url>\n' for route in sitemap_routes) + '</urlset>\n')
open(f'{ROOT}/robots.txt', 'w').write('User-agent: *\nAllow: /\nSitemap: https://shehzad-auto-tuning-workshop.vercel.app/sitemap.xml\n')

for name, html in pages.items():
    path = f'{ROOT}/{name}'
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w').write(html)
    print(f'{name:15s} {os.path.getsize(path)/1024:7.0f} KB')
print('BUILD OK')
