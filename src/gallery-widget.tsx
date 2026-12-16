import React from 'react';
import './widget.css';
import { createRoot } from 'react-dom/client';
import HangingGlassGallery, { type GlassImage } from '../components/ui/hanging-glass-gallery';

declare global {
  interface Window {
    C?: { gallery?: string[] };
    SA_READY?: Promise<void>;
  }
}

function imagesFromWorkshop(): GlassImage[] {
  // Remote content can legitimately contain an empty gallery. Keep the page
  // populated from the site's established workshop media until staff add CMS media.
  const cmsUrls = Array.isArray(window.C?.gallery) ? window.C.gallery : [];
  const urls = cmsUrls.some((url) => typeof url === 'string' && url.trim())
    ? cmsUrls
    : ['/imgs/car.jpg', '/imgs/hero.jpg', '/imgs/tech1.jpg', '/imgs/tech2.jpg'];
  return urls.filter((url) => typeof url === 'string' && url.trim()).map((src, index) => ({
    src,
    alt: `Workshop media image ${index + 1}. Presented as workshop imagery, not a verified customer case.`,
  }));
}

async function mountWorkshopGallery() {
  const host = document.querySelector<HTMLElement>('[data-hanging-glass-gallery]');
  if (!host || host.dataset.mounted === 'true') return;
  // Module scripts may run while the document is interactive but before the
  // classic CMS listener has started. Wait for it, then wait for remote CMS data.
  if (!window.SA_READY && document.readyState !== 'complete') {
    await new Promise<void>((resolve) => document.addEventListener('DOMContentLoaded', () => resolve(), { once: true }));
  }
  if (window.SA_READY) await window.SA_READY;
  const root = createRoot(host);
  root.render(<HangingGlassGallery
    images={imagesFromWorkshop()}
    eyebrow="SHEHZAD AUTO · WORKSHOP MEDIA"
    title={<>Inside the <em>workshop.</em></>}
    caption="Drag to explore. Select a pane to reveal another photo from the workshop media library. These images are not presented as verified customer case studies."
    autoPlay
    height="100svh"
  />);
  host.dataset.mounted = 'true';
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { void mountWorkshopGallery(); }, { once: true });
else void mountWorkshopGallery();
