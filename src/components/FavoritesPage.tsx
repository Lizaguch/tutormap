import { Calendar, Clock, Heart, LogOut, Trash2, UserRound } from 'lucide-react';
import {
  BookingRequest,
  DemoUser,
  FORMAT_LABELS,
  Tutor,
  UserRole,
} from '../types/tutor';
import { TutorCard } from './TutorCard';

interface FavoritesPageProps {
  tutors: Tutor[];
  favorites: string[];
  bookings: BookingRequest[];
  user: DemoUser | null;
  onToggleFavorite: (tutorId: string) => void;
  onSelectTutor: (tutorId: string) => void;
  onCancelBooking: (bookingId: string) => void;
  onOpenSearch: () => void;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export function FavoritesPage({
  tutors,
  favorites,
  bookings,
  user,
  onToggleFavorite,
  onSelectTutor,
  onCancelBooking,
  onOpenSearch,
  onOpenAuth,
  onLogout,
}: FavoritesPageProps) {
  const favoriteTutors = tutors.filter((t) => favorites.includes(t.id));

  return (
    <div className="bg-[#F9F7FD] min-h-[calc(100vh-72px)] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Account Banner */}
        <section className="rounded-3xl bg-white border border-[#EAE4F5] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#F1EAFF] text-[#7138E8] flex items-center justify-center shrink-0">
              <UserRound className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-[22px] sm:text-[26px] font-bold text-[#211A3A]">
                {user && user.role !== UserRole.GUEST
                  ? user.name
                  : 'სტუმრის რეჟიმი'}
              </h1>
              <p className="text-[14px] text-[#585074]">
                {user && user.role !== UserRole.GUEST
                  ? `${
                      user.role === UserRole.TUTOR ? 'მასწავლებელი' : 'აბიტურიენტი'
                    } · ${user.email} · დემო ანგარიში`
                  : 'შეგიძლია დაათვალიერო და შეინახო მასწავლებლები რეგისტრაციის გარეშე.'}
              </p>
            </div>
          </div>

          {user && user.role !== UserRole.GUEST ? (
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] font-semibold text-[#211A3A] hover:bg-[#F1EAFF] transition-colors cursor-pointer shrink-0"
            >
              <LogOut className="w-4 h-4" />
              <span>გასვლა</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#7138E8] text-white text-[14px] font-semibold hover:bg-[#5D29CE] transition-colors cursor-pointer shrink-0"
            >
              შესვლა / რეგისტრაცია
            </button>
          )}
        </section>

        {/* Tutor Workspace Summary when signed in as Tutor */}
        {user?.role === UserRole.TUTOR && (
          <section className="rounded-3xl bg-[#211A3A] text-white p-6 sm:p-8">
            <p className="text-[12px] font-semibold text-[#C9B3FA] mb-1">
              მასწავლებლის დემო კაბინეტი
            </p>
            <h2 className="text-[20px] font-bold mb-2">
              შენი განცხადების პარამეტრები
            </h2>
            <p className="text-[14px] text-[#CFC8E5] max-w-2xl">
              საგანი: {user.subject || 'ქართული'} · ქალაქი: {user.city || 'თბილისი'}{' '}
              ({user.district || 'ვაკე'}) · ტარიფი: {user.monthlyPriceGel || 180} ₾ / თვეში.
              ეს დემო პანელი აჩვენებს, როგორ გამოჩნდება მასწავლებლის კაბინეტი სრულ ვერსიაში.
            </p>
          </section>
        )}

        {/* Saved Favorites */}
        <section>
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-[22px] font-bold text-[#211A3A]">
              რჩეული მასწავლებლები ({favoriteTutors.length})
            </h2>
            <button
              type="button"
              onClick={onOpenSearch}
              className="text-[14px] font-semibold text-[#7138E8] hover:text-[#4A1EAA] cursor-pointer"
            >
              ძებნაში გადასვლა
            </button>
          </div>

          {favoriteTutors.length === 0 ? (
            <div className="rounded-3xl bg-white border border-[#EAE4F5] p-10 text-center">
              <Heart className="w-8 h-8 text-[#C9B3FA] mx-auto mb-3" />
              <p className="text-[17px] font-bold text-[#211A3A] mb-1.5">
                რჩეულების სია ცარიელია
              </p>
              <p className="text-[14px] text-[#585074] mb-5">
                დააჭირე გულის ღილაკს ნებისმიერი რეპეტიტორის ბარათზე შესანახად.
              </p>
              <button
                type="button"
                onClick={onOpenSearch}
                className="px-5 py-2.5 rounded-xl bg-[#7138E8] text-white text-[14px] font-semibold hover:bg-[#5D29CE] transition-colors cursor-pointer"
              >
                მასწავლებლის მოძებნა
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteTutors.map((tutor) => (
                <TutorCard
                  key={tutor.id}
                  tutor={tutor}
                  isFavorite={true}
                  onToggleFavorite={onToggleFavorite}
                  onSelect={onSelectTutor}
                />
              ))}
            </div>
          )}
        </section>

        {/* Booking Requests */}
        <section>
          <h2 className="text-[22px] font-bold text-[#211A3A] mb-5">
            ჩემი გაკვეთილის მოთხოვნები ({bookings.length})
          </h2>

          {bookings.length === 0 ? (
            <div className="rounded-3xl bg-white border border-[#EAE4F5] p-8 text-center">
              <p className="text-[15px] text-[#585074]">
                ჯერ არცერთი გაკვეთილის მოთხოვნა არ გაგიგზავნია. აირჩიე მასწავლებელი და
                სცადე დემო ჯავშანი.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((bk) => (
                <article
                  key={bk.id}
                  className="rounded-2xl bg-white border border-[#EAE4F5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center flex-wrap gap-2 text-[13px] text-[#7138E8] font-semibold">
                      <span>{bk.tutorSubject}</span>
                      <span aria-hidden="true">·</span>
                      <span>{bk.status} (დემო)</span>
                    </div>
                    <h3 className="text-[17px] font-bold text-[#211A3A]">
                      {bk.tutorName}
                    </h3>
                    <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-[13px] text-[#585074]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {bk.preferredDay}
                      </span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="w-3.5 h-3.5" />
                        {bk.preferredTime}
                      </span>
                      <span>{FORMAT_LABELS[bk.format]}</span>
                      <span className="font-semibold text-[#211A3A] tabular-nums">
                        {bk.monthlyPriceGel} ₾ / თვეში
                      </span>
                    </div>
                    {bk.note && (
                      <p className="text-[13px] text-[#585074] pt-1">
                        კომენტარი: „{bk.note}“
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectTutor(bk.tutorId)}
                      className="px-4 py-2 rounded-xl bg-[#F1EAFF] text-[#4A1EAA] text-[13px] font-semibold hover:bg-[#E4D5FF] transition-colors cursor-pointer"
                    >
                      პროფილი
                    </button>
                    <button
                      type="button"
                      onClick={() => onCancelBooking(bk.id)}
                      aria-label="მოთხოვნის გაუქმება"
                      className="w-10 h-10 rounded-xl flex items-center justify-center border border-[#EAE4F5] text-[#585074] hover:text-[#B42318] hover:border-[#FECDCA] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
