import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatInr(n: number, mode: 'plain' | 'cr' = 'plain') {
  if (mode === 'cr') return `₹${n.toLocaleString('en-IN')} Cr`;
  return n.toLocaleString('en-IN');
}
