import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/** A date as "Nov 2026". Accepts any string `Date` parses, including `YYYY-MM`. */
export function formatMonth(date: string) {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}
