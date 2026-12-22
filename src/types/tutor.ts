export enum Subject {
  GEORGIAN = 'ქართული',
  ENGLISH = 'ინგლისური',
  MATH = 'მათემატიკა',
  HISTORY = 'ისტორია',
  BIOLOGY = 'ბიოლოგია',
}

export const ALL_SUBJECTS: Subject[] = [
  Subject.GEORGIAN,
  Subject.ENGLISH,
  Subject.MATH,
  Subject.HISTORY,
  Subject.BIOLOGY,
];

export enum TeachingFormat {
  IN_PERSON = 'in_person',
  ONLINE = 'online',
  HYBRID = 'hybrid',
}

export const FORMAT_LABELS: Record<TeachingFormat, string> = {
  [TeachingFormat.IN_PERSON]: 'ფიზიკური',
  [TeachingFormat.ONLINE]: 'ონლაინ',
  [TeachingFormat.HYBRID]: 'ფიზიკური და ონლაინ',
};

export interface Review {
  id: string;
  authorName: string;
  year: string;
  rating: number;
  comment: string;
  isDemoUserReview?: boolean;
}

export interface TimeSlot {
  day: string;
  times: string[];
}

export interface Tutor {
  id: string;
  name: string;
  initials: string;
  subject: Subject;
  photoUrl?: string;
  avatarTone: string;
  experienceYears: number;
  monthlyPriceGel: number;
  rating: number;
  reviewCount: number;
  format: TeachingFormat;
  city: string;
  district: string;
  lat: number;
  lng: number;
  headline: string;
  bio: string;
  education: string;
  examFocus: string[];
  languages: string;
  studentsPrepared: number;
  availableSlots: TimeSlot[];
  reviews: Review[];
  featured?: boolean;
  responseTime: string;
}

export enum UserRole {
  STUDENT = 'student',
  TUTOR = 'tutor',
  GUEST = 'guest',
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  subject?: Subject;
  city?: string;
  district?: string;
  monthlyPriceGel?: number;
}

export interface StoredAccount extends DemoUser {
  passwordHashDemo: string;
}

export interface BookingRequest {
  id: string;
  tutorId: string;
  tutorName: string;
  tutorSubject: Subject;
  studentName: string;
  studentPhone: string;
  preferredDay: string;
  preferredTime: string;
  format: TeachingFormat.IN_PERSON | TeachingFormat.ONLINE;
  monthlyPriceGel: number;
  note: string;
  createdAt: string;
  status: 'მოთხოვნა გაგზავნილია';
}

export type PageView = 'home' | 'search' | 'profile' | 'favorites';

export interface SearchFilters {
  query: string;
  subject: Subject | 'all';
  format: 'all' | 'in_person' | 'online';
  minPrice: number;
  maxPrice: number;
  minExperience: number;
  minRating: number;
  sortBy: 'recommended' | 'price_asc' | 'price_desc' | 'rating_desc' | 'experience_desc';
  city: 'all' | 'თბილისი' | 'ბათუმი' | 'ქუთაისი';
}
