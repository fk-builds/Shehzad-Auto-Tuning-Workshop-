import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LiquidText } from '../components/ui/liquid-text';

const HERO_TEXT = 'TUNE RIGHT';

function HeroLiquidTitle() {
  const [fontSize, setFontSize] = useState(82);

  useEffect(() => {
    const updateFontSize = () => {
      const heading = document.querySelector<HTMLElement>('.showroom-word');
      const availableWidth = heading?.clientWidth || window.innerWidth * 0.96;
      const maxFontSize = window.innerWidth <= 800
        ? Math.min(145, Math.max(64, window.innerWidth * 0.18))
        : Math.min(245, Math.max(72, window.innerWidth * 0.18));
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (!context) return;
      context.font = '900 1px sans-serif';
      const widthPerPixel = context.measureText(HERO_TEXT).width - 0.085 * (HERO_TEXT.length - 1);
      setFontSize(Math.min(maxFontSize, availableWidth / widthPerPixel));
    };

    updateFontSize();
    window.addEventListener('resize', updateFontSize);
    return () => window.removeEventListener('resize', updateFontSize);
  }, []);

  return <LiquidText text={HERO_TEXT} fontSize={fontSize} />;
}

const target = document.querySelector<HTMLElement>('[data-liquid-text]');
if (target) createRoot(target).render(<HeroLiquidTitle />);
