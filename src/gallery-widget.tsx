import React from 'react';
import './widget.css';
import { createRoot } from 'react-dom/client';
import WorkshopGallery, { type WorkshopImage } from '../components/ui/workshop-gallery';
import { OrigamiFold } from '../components/shadcn-space/animated-text/animated-text-12';
import Button37 from '../components/shadcn-space/button/button-37';
import OrbitingCirclesSpotlight from '../components/shadcn-space/orbiting-circles/orbiting-circles-03';

declare global {
  interface Window {
    C?: { gallery?: string[] };
    SA_READY?: Promise<void>;
  }
}

function imagesFromWorkshop(): WorkshopImage[] {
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
  const host = document.querySelector<HTMLElement>('[data-workshop-gallery]');
  if (!host || host.dataset.mounted === 'true') return;
  // Module scripts may run while the document is interactive but before the
  // classic CMS listener has started. Wait for it, then wait for remote CMS data.
  if (!window.SA_READY && document.readyState !== 'complete') {
    await new Promise<void>((resolve) => document.addEventListener('DOMContentLoaded', () => resolve(), { once: true }));
  }
  if (window.SA_READY) await window.SA_READY;
  const root = createRoot(host);
  root.render(<WorkshopGallery
    images={imagesFromWorkshop()}
    eyebrow="SHEHZAD AUTO · WORKSHOP MEDIA"
    title={<>Inside the <em>workshop.</em></>}
    caption="Browse the workshop media library and select any image to view it larger. These images are not presented as verified customer case studies."
  />);
  host.dataset.mounted = 'true';
}

function mountWorkshopOrbit() {
  const host = document.querySelector<HTMLElement>('[data-workshop-orbit]');
  if (!host || host.dataset.mounted === 'true') return;
  createRoot(host).render(<OrbitingCirclesSpotlight />);
  host.dataset.mounted = 'true';
}

function mountPaperPlaneButton() {
  const host = document.querySelector<HTMLElement>('[data-paper-plane]');
  if (!host || host.dataset.mounted === 'true') return;
  createRoot(host).render(<Button37 />);
  host.dataset.mounted = 'true';
}

function mountOrigamiFold() {
  const host = document.querySelector<HTMLElement>('[data-origami-fold]');
  if (!host || host.dataset.mounted === 'true') return;
  const text = host.dataset.origamiFold || host.textContent?.trim() || 'REVIEWS';
  const root = createRoot(host);
  root.render(<OrigamiFold
    text={text}
    className="review-origami-fold"
    inkColor="currentColor"
    accentColor="#e51d2a"
    secondaryColor="#ee795e"
  />);
  host.dataset.mounted = 'true';
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { void mountWorkshopGallery(); mountOrigamiFold(); mountPaperPlaneButton(); mountWorkshopOrbit(); }, { once: true });
} else {
  void mountWorkshopGallery();
  mountOrigamiFold();
  mountPaperPlaneButton();
  mountWorkshopOrbit();
}
