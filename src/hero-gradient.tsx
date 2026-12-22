import React from 'react';
import { createRoot } from 'react-dom/client';
import { GradientText } from '../components/ui/gradient-text-fill';

document.querySelectorAll<HTMLElement>('[data-gradient-text]').forEach((target) => {
  createRoot(target).render(<GradientText as="span">{target.dataset.gradientText || target.textContent || ''}</GradientText>);
});
