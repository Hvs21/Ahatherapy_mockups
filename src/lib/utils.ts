import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Maybe } from './types';
import humps from 'humps';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const getInitials = (name: Maybe<string>) => {
  if (!name) return '';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();
};

export function dateNow(date: Date = new Date()): string {
  const pad = (n: number) => n.toString().padStart(2, '0');

  const day = pad(date.getUTCDate());
  const month = pad(date.getUTCMonth() + 1);
  const year = date.getUTCFullYear();

  const hours = pad(date.getUTCHours());
  const minutes = pad(date.getUTCMinutes());
  const seconds = pad(date.getUTCSeconds());

  return `${day}-${month}-${year}T${hours}:${minutes}:${seconds}Z`;
}

export function calculateAge(dateOfBirth: string | Date): number {
  if (!dateOfBirth) return 0;
  const dob =
    typeof dateOfBirth === 'string' ? new Date(dateOfBirth) : dateOfBirth;
  const today = new Date();

  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();

  // Adjust age if birthday hasn't occurred this year
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }

  return age;
}

export const camelizeString = (str: string): string => {
  return humps.camelize(str);
};

// Utility function to ensure a value is always an array
export const ensureArray = <T>(value: T | T[] | undefined | null): T[] => {
  if (value === undefined || value === null) {
    return [];
  }
  if (Array.isArray(value)) {
    return value;
  }
  // If it's a string or other value, wrap it in an array
  return [value];
};

// Get time-based greeting
export const getTimeBasedGreeting = (): string => {
  const hour = new Date().getHours();

  if (hour < 12) {
    return 'Good Morning';
  } else if (hour < 18) {
    return 'Good Afternoon';
  } else {
    return 'Good Evening';
  }
};

// Standardized date formatting functions using en-GB locale

/**
 * Formats a date to "DD Mon YYYY" format (e.g., "18 Dec 2025")
 * @param date - Date object or ISO string
 * @returns Formatted date string
 */
export const formatDate = (date: Date | string): string => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Formats a date with time to "DD Mon YYYY, HH:MM" format (e.g., "18 Dec 2025, 14:30")
 * @param date - Date object or ISO string
 * @returns Formatted date and time string
 */
export const formatDateTime = (date: Date | string): string => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const dateStr = dateObj.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const timeStr = dateObj.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  return `${dateStr}, ${timeStr}`;
};

/**
 * Formats a date with time to "DD Mon YYYY at HH:MM AM/PM" format (e.g., "18 Dec 2025 at 2:30 PM")
 * @param date - Date object or ISO string
 * @returns Formatted date and time string with 12-hour format
 */
export const formatDateTime12h = (date: Date | string): string => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const dateStr = dateObj.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const timeStr = dateObj.toLocaleTimeString('en-GB', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `${dateStr} at ${timeStr}`;
};

/**
 * Formats a date to "YYYY-MM-DD" format in local time
 * @param date - Date object
 * @returns Formatted date string (YYYY-MM-DD)
 */
export const formatDateISO = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Converts local date and time to UTC ISO string format (without milliseconds)
 * @param date - Date string in YYYY-MM-DD format
 * @param time - Time string in HH:mm format
 * @returns UTC ISO string in format YYYY-MM-DDTHH:mm:ssZ (without .000)
 * @example
 * convertLocalToUTC('2025-01-05', '14:30') // Returns UTC time, e.g., '2025-01-05T09:00:00Z' for EST
 */
export const convertLocalToUTC = (date: string, time: string): string => {
  const localDate = new Date(`${date}T${time}:00`);
  return localDate.toISOString().replace('.000Z', 'Z');
};
