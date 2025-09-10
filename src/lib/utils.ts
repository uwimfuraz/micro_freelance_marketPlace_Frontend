// src/lib/utils.ts
import { type ClassValue, clsx } from 'clsx';
// import { twMerge } from 'tailwind-merge'; // Uncomment if you install tailwind-merge

export function cn(...inputs: ClassValue[]) {
  // If using twMerge, uncomment the line below and comment the one after
  // return twMerge(clsx(inputs));
  return clsx(inputs);
}