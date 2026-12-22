/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  BookingRequest,
  DemoUser,
  PageView,
  Review,
  SearchFilters,
  StoredAccount,
  Subject,
  TeachingFormat,
  Tutor,
  UserRole,
} from './types/tutor';
import { SAMPLE_TUTORS } from './data/tutors';
import {
  loadBookings,
  loadCustomReviews,
  loadCustomTutors,
  loadDemoAccounts,
  loadDemoUser,
  loadFavorites,
  saveBookings,
  saveCustomReviews,
  saveCustomTutors,
  saveDemoAccounts,
  saveDemoUser,
  saveFavorites,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { SearchPage } from './components/SearchPage';
import { TutorProfilePage } from './components/TutorProfilePage';
import { FavoritesPage } from './components/FavoritesPage';
import { AuthModal } from './components/AuthModal';
import { QuizGameModal } from './components/QuizGameModal';

const DEFAULT_FILTERS: SearchFilters = {
  query: '',
  subject: 'all',
  format: 'all',
  minPrice: 130,
  maxPrice: 200,
  minExperience: 0,
  minRating: 0,
  sortBy: 'recommended',
  city: 'all',
};

const CITY_BASE_COORDS: Record<string, [number, number]> = {
  თბილისი: [41.7165, 44.7782],
  ბათუმი: [41.6418, 41.6305],
  ქუთაისი: [42.2645, 42.7072],
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ტმ';
  if (parts.length === 1) return parts[0].slice(0, 2);
  return `${parts[0][0]}${parts[1][0]}`;
}

export default function App() {
  const [view, setView] = useState<PageView>('home');
  const [selectedTutorId, setSelectedTutorId] = useState<string>(SAMPLE_TUTORS[0].id);
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);

  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [bookings, setBookings] = useState<BookingRequest[]>(() => loadBookings());
  const [customReviews, setCustomReviews] = useState<Record<string, Review[]>>(() =>
    loadCustomReviews()
  );
  const [customTutors, setCustomTutors] = useState<Tutor[]>(() => loadCustomTutors());
  const [accounts, setAccounts] = useState<StoredAccount[]>(() => loadDemoAccounts());
  const [user, setUser] = useState<DemoUser | null>(() => loadDemoUser());

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [quizGameOpen, setQuizGameOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const allTutors = useMemo(() => [...customTutors, ...SAMPLE_TUTORS], [customTutors]);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  useEffect(() => {
    saveCustomReviews(customReviews);
  }, [customReviews]);

  useEffect(() => {
    saveCustomTutors(customTutors);
  }, [customTutors]);

  useEffect(() => {
    saveDemoAccounts(accounts);
  }, [accounts]);

  useEffect(() => {
    saveDemoUser(user);
  }, [user]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (message: string) => setToast(message);

  const navigate = (nextView: PageView, sectionId?: string) => {
    setView(nextView);
    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenSearch = (subject?: Subject | 'all', query?: string) => {
    setFilters((prev) => ({
      ...prev,
      subject: subject ?? prev.subject,
      query: query !== undefined ? query : prev.query,
    }));
    navigate('search');
  };

  const handleSelectTutor = (tutorId: string) => {
    setSelectedTutorId(tutorId);
    navigate('profile');
  };

  const handleToggleFavorite = (tutorId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(tutorId);
      const next = exists ? prev.filter((id) => id !== tutorId) : [...prev, tutorId];
      showToast(exists ? 'წაიშალა რჩეულებიდან' : 'დაემატა რჩეულებში');
      return next;
    });
  };

  const handleAddBooking = (booking: BookingRequest) => {
    setBookings((prev) => [booking, ...prev]);
    showToast('გაკვეთილის მოთხოვნა შენახულია (დემო)');
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    showToast('მოთხოვნა გაუქმებულია');
  };

  const handleAddReview = (tutorId: string, review: Review) => {
    setCustomReviews((prev) => ({
      ...prev,
      [tutorId]: [review, ...(prev[tutorId] || [])],
    }));
    showToast('შეფასება დაემატა (დემო)');
  };

  const handleLogin = (loggedInUser: DemoUser) => {
    setUser(loggedInUser);
    showToast(`კეთილი იყოს შენი დაბრუნება, ${loggedInUser.name.split(' ')[0]}!`);
  };

  const handleRegister = (newAccount: StoredAccount) => {
    setAccounts((prev) => [...prev, newAccount]);
    const { passwordHashDemo: _ignored, ...safeUser } = newAccount;
    void _ignored;
    setUser(safeUser);

    if (newAccount.role === UserRole.TUTOR) {
      const cityKey = newAccount.city || 'თბილისი';
      const [baseLat, baseLng] = CITY_BASE_COORDS[cityKey] || CITY_BASE_COORDS.თბილისი;
      const offset = ((customTutors.length % 5) - 2) * 0.008;
      const isOnlineOnly = (newAccount.district || '').toLowerCase().includes('ონლაინ');
      const newTutor: Tutor = {
        id: `demo-tutor-profile-${Date.now()}`,
        name: newAccount.name,
        initials: getInitials(newAccount.name),
        subject: newAccount.subject || Subject.MATH,
        avatarTone: 'from-[#EDE6FF] to-[#D8C5FF] text-[#4A1EAA]',
        experienceYears: 4,
        monthlyPriceGel: newAccount.monthlyPriceGel || 160,
        rating: 5.0,
        reviewCount: 0,
        format: isOnlineOnly ? TeachingFormat.ONLINE : TeachingFormat.HYBRID,
        city: cityKey,
        district: newAccount.district || 'ცენტრი',
        lat: baseLat + offset,
        lng: baseLng + offset,
        headline: 'ახლად დამატებული სადემონსტრაციო რეპეტიტორის პროფილი.',
        bio: 'ეს პროფილი შეიქმნა დემო რეგისტრაციის შედეგად და შენახულია მხოლოდ ამ ბრაუზერში.',
        education: 'მითითებულია დემო ანგარიშის მიხედვით',
        examFocus: ['ინდივიდუალური გეგმა', 'ეროვნული გამოცდების ტესტები'],
        languages: 'ქართული',
        studentsPrepared: 12,
        responseTime: '1 საათში',
        availableSlots: [
          { day: 'ორშაბათი', times: ['17:00', '19:00'] },
          { day: 'ხუთშაბათი', times: ['16:00', '18:00'] },
        ],
        reviews: [],
      };
      setCustomTutors((prev) => [newTutor, ...prev]);
      showToast('შენი დემო პროფილი დაემატა რუკაზე!');
      return;
    }

    showToast('დემო ანგარიში წარმატებით შეიქმნა');
  };

  const handleGuestMode = () => {
    setUser({
      id: 'guest',
      name: 'სტუმარი',
      email: '',
      role: UserRole.GUEST,
    });
    showToast('აგრძელებ სტუმრის რეჟიმში');
  };

  const handleLogout = () => {
    setUser(null);
    showToast('ანგარიშიდან გამოხვედი');
  };

  const activeTutor =
    allTutors.find((t) => t.id === selectedTutorId) || allTutors[0];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#211A3A]">
      <Navbar
        activeView={view}
        onNavigate={navigate}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
        user={user}
        favoritesCount={favorites.length}
      />

      <main className="flex-1">
        {view === 'home' && (
          <HomePage
            tutors={allTutors}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onOpenSearch={handleOpenSearch}
            onSelectTutor={handleSelectTutor}
            onScrollToHowItWorks={() =>
              document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
            }
            onStartGame={() => setQuizGameOpen(true)}
          />
        )}

        {view === 'search' && (
          <SearchPage
            tutors={allTutors}
            filters={filters}
            onChangeFilters={setFilters}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectTutor={handleSelectTutor}
          />
        )}

        {view === 'profile' && (
          <TutorProfilePage
            tutor={activeTutor}
            customReviews={customReviews[activeTutor.id] || []}
            isFavorite={favorites.includes(activeTutor.id)}
            user={user}
            onBack={() => navigate('search')}
            onToggleFavorite={handleToggleFavorite}
            onAddBooking={handleAddBooking}
            onAddReview={handleAddReview}
          />
        )}

        {view === 'favorites' && (
          <FavoritesPage
            tutors={allTutors}
            favorites={favorites}
            bookings={bookings}
            user={user}
            onToggleFavorite={handleToggleFavorite}
            onSelectTutor={handleSelectTutor}
            onCancelBooking={handleCancelBooking}
            onOpenSearch={() => navigate('search')}
            onOpenAuth={() => setAuthModalOpen(true)}
            onLogout={handleLogout}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onSelectSubject={(subject) => handleOpenSearch(subject, '')}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      {authModalOpen && (
        <AuthModal
          accounts={accounts}
          onClose={() => setAuthModalOpen(false)}
          onLogin={handleLogin}
          onRegister={handleRegister}
          onContinueAsGuest={handleGuestMode}
        />
      )}

      {quizGameOpen && (
        <QuizGameModal
          onClose={() => setQuizGameOpen(false)}
          onFindTutors={(subject) => handleOpenSearch(subject, '')}
        />
      )}

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-[#211A3A] text-white text-[14px] font-medium shadow-xl animate-fade-up whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
