import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** shadcn-compatible class merger for UI components. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
