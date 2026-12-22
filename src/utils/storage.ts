import {
  BookingRequest,
  DemoUser,
  Review,
  StoredAccount,
  Tutor,
} from '../types/tutor';
import { DEFAULT_DEMO_ACCOUNTS } from '../data/tutors';

const KEYS = {
  favorites: 'tutormap_demo_favorites_v3',
  bookings: 'tutormap_demo_bookings_v3',
  user: 'tutormap_demo_user_v3',
  accounts: 'tutormap_demo_accounts_v3',
  customReviews: 'tutormap_demo_reviews_v3',
  customTutors: 'tutormap_demo_tutors_v3',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues in restricted browsers
  }
}

export function loadFavorites(): string[] {
  return readJson<string[]>(KEYS.favorites, ['tutor-nino-kapanadze', 'tutor-giorgi-maisuradze']);
}

export function saveFavorites(ids: string[]): void {
  writeJson(KEYS.favorites, ids);
}

export function loadBookings(): BookingRequest[] {
  return readJson<BookingRequest[]>(KEYS.bookings, []);
}

export function saveBookings(bookings: BookingRequest[]): void {
  writeJson(KEYS.bookings, bookings);
}

export function loadDemoUser(): DemoUser | null {
  return readJson<DemoUser | null>(KEYS.user, null);
}

export function saveDemoUser(user: DemoUser | null): void {
  writeJson(KEYS.user, user);
}

export function loadDemoAccounts(): StoredAccount[] {
  const stored = readJson<StoredAccount[] | null>(KEYS.accounts, null);
  if (!stored || stored.length === 0) {
    return DEFAULT_DEMO_ACCOUNTS;
  }
  return stored;
}

export function saveDemoAccounts(accounts: StoredAccount[]): void {
  writeJson(KEYS.accounts, accounts);
}

export function loadCustomReviews(): Record<string, Review[]> {
  return readJson<Record<string, Review[]>>(KEYS.customReviews, {});
}

export function saveCustomReviews(reviews: Record<string, Review[]>): void {
  writeJson(KEYS.customReviews, reviews);
}

export function loadCustomTutors(): Tutor[] {
  return readJson<Tutor[]>(KEYS.customTutors, []);
}

export function saveCustomTutors(tutors: Tutor[]): void {
  writeJson(KEYS.customTutors, tutors);
}
