import React from 'react';
import { createRoot } from 'react-dom/client';
import { GradientText } from '../components/ui/gradient-text-fill';

const target = document.querySelector<HTMLElement>('[data-gradient-text]');
if (target) {
  createRoot(target).render(<GradientText as="span">{target.dataset.gradientText || target.textContent || 'RIGHT'}</GradientText>);
}
