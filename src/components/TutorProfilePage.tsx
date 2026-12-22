import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  GraduationCap,
  Heart,
  MapPin,
  MessageSquare,
  Monitor,
  Star,
} from 'lucide-react';
import {
  BookingRequest,
  DemoUser,
  FORMAT_LABELS,
  Review,
  TeachingFormat,
  Tutor,
} from '../types/tutor';
import { formatRating } from '../data/tutors';
import { Avatar } from './Avatar';
import { DistrictMiniMap } from './TutorMapView';
import { BookingModal } from './BookingModal';

interface TutorProfilePageProps {
  tutor: Tutor;
  customReviews: Review[];
  isFavorite: boolean;
  user: DemoUser | null;
  onBack: () => void;
  onToggleFavorite: (tutorId: string) => void;
  onAddBooking: (booking: BookingRequest) => void;
  onAddReview: (tutorId: string, review: Review) => void;
}

export function TutorProfilePage({
  tutor,
  customReviews,
  isFavorite,
  user,
  onBack,
  onToggleFavorite,
  onAddBooking,
  onAddReview,
}: TutorProfilePageProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [pickedSlot, setPickedSlot] = useState<{ day: string; time: string } | null>(null);

  // Review form state
  const [reviewName, setReviewName] = useState(user?.name || '');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  const allReviews = [...customReviews, ...tutor.reviews];
  const avgRating =
    allReviews.length > 0
      ? allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length
      : tutor.rating;

  const handleOpenBooking = (day?: string, time?: string) => {
    if (day && time) {
      setPickedSlot({ day, time });
    }
    setBookingOpen(true);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewName.trim().length < 2) {
      setReviewError('მიუთითე შენი სახელი.');
      return;
    }
    if (reviewComment.trim().length < 8) {
      setReviewError('დაწერე მინიმუმ მოკლე შეფასება.');
      return;
    }
    setReviewError('');
    onAddReview(tutor.id, {
      id: `rev-demo-${Date.now()}`,
      authorName: reviewName.trim(),
      year: 'დემო შეფასება',
      rating: reviewRating,
      comment: reviewComment.trim(),
      isDemoUserReview: true,
    });
    setReviewComment('');
  };

  return (
    <div className="bg-[#F9F7FD] min-h-[calc(100vh-72px)] pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#585074] hover:text-[#211A3A] mb-6 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ძებნაზე დაბრუნება</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Main Content */}
          <div className="lg:col-span-8 space-y-6">
            {/* Profile Hero Card */}
            <section className="rounded-3xl bg-white border border-[#EAE4F5] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-start gap-5 sm:gap-6">
                <Avatar tutor={tutor} size="xl" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[13px] font-semibold text-[#7138E8]">{tutor.subject}</p>
                      <h1 className="text-[26px] sm:text-[32px] font-bold tracking-tight text-[#211A3A] mt-0.5">
                        {tutor.name}
                      </h1>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(tutor.id)}
                      aria-label={isFavorite ? 'რჩეულებიდან ამოშლა' : 'რჩეულებში დამატება'}
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
                        isFavorite
                          ? 'bg-[#F1EAFF] border-[#D8C5FF] text-[#7138E8]'
                          : 'bg-white border-[#EAE4F5] text-[#585074] hover:text-[#7138E8]'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isFavorite ? 'fill-[#7138E8]' : ''}`} />
                    </button>
                  </div>

                  <p className="mt-2.5 text-[15px] text-[#585074] leading-relaxed">
                    {tutor.headline}
                  </p>

                  <div className="mt-4 flex items-center flex-wrap gap-x-4 gap-y-2 text-[14px] text-[#585074]">
                    <span className="inline-flex items-center gap-1 font-bold text-[#211A3A] tabular-nums">
                      <Star className="w-4 h-4 fill-[#F5A623] text-[#F5A623]" />
                      {formatRating(avgRating)}
                    </span>
                    <span className="tabular-nums">{allReviews.length} შეფასება</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{tutor.experienceYears} წ. გამოცდილება</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      {tutor.format === TeachingFormat.ONLINE ? (
                        <Monitor className="w-4 h-4 text-[#7138E8]" />
                      ) : (
                        <MapPin className="w-4 h-4 text-[#7138E8]" />
                      )}
                      {tutor.city}, {tutor.district.replace(' (ონლაინ)', '')} ·{' '}
                      {FORMAT_LABELS[tutor.format]}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-[#F1ECF9] grid grid-cols-3 gap-4">
                <div>
                  <p className="text-[12px] text-[#585074]">მომზადებული მოსწავლე</p>
                  <p className="text-[20px] font-bold text-[#211A3A] tabular-nums mt-0.5">
                    {tutor.studentsPrepared}+
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[#585074]">პასუხის დრო</p>
                  <p className="text-[20px] font-bold text-[#211A3A] mt-0.5">
                    {tutor.responseTime}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[#585074]">ენები</p>
                  <p className="text-[17px] sm:text-[20px] font-bold text-[#211A3A] mt-0.5 truncate">
                    {tutor.languages}
                  </p>
                </div>
              </div>
            </section>

            {/* About & Education */}
            <section className="rounded-3xl bg-white border border-[#EAE4F5] p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-[20px] font-bold text-[#211A3A] mb-3">
                  მასწავლებლის შესახებ
                </h2>
                <p className="text-[15px] leading-[1.7] text-[#585074]">{tutor.bio}</p>
              </div>

              <div className="pt-5 border-t border-[#F1ECF9]">
                <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#211A3A] mb-2">
                  <GraduationCap className="w-4 h-4 text-[#7138E8]" />
                  <span>განათლება</span>
                </h3>
                <p className="text-[14px] text-[#585074]">{tutor.education}</p>
              </div>

              <div className="pt-5 border-t border-[#F1ECF9]">
                <h3 className="text-[15px] font-bold text-[#211A3A] mb-3">
                  საგამოცდო ფოკუსი
                </h3>
                <div className="flex flex-wrap gap-2 text-[13px] font-medium text-[#4A1EAA]">
                  {tutor.examFocus.map((topic) => (
                    <span
                      key={topic}
                      className="px-3 py-1.5 rounded-lg bg-[#F1EAFF]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-[12px] text-[#847BA0] pt-2">
                შენიშვნა: პროფილი არის სადემონსტრაციო (ფიქტიური მონაცემები).
              </p>
            </section>

            {/* Location Mini-Map for In-Person / Hybrid Tutors */}
            {tutor.format !== TeachingFormat.ONLINE && (
              <section className="rounded-3xl bg-white border border-[#EAE4F5] p-6 sm:p-8">
                <h2 className="text-[20px] font-bold text-[#211A3A] mb-1.5">
                  ზოგადი ლოკაცია
                </h2>
                <p className="text-[14px] text-[#585074] mb-4">
                  {tutor.city}, {tutor.district} — ზუსტი მისამართი იგზავნება მხოლოდ გაკვეთილის
                  დადასტურების შემდეგ.
                </p>
                <DistrictMiniMap
                  lat={tutor.lat}
                  lng={tutor.lng}
                  districtLabel={`${tutor.city}, ${tutor.district}`}
                />
              </section>
            )}

            {/* Reviews Section */}
            <section className="rounded-3xl bg-white border border-[#EAE4F5] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-6">
                <h2 className="text-[20px] font-bold text-[#211A3A]">
                  მოსწავლეების შეფასებები ({allReviews.length})
                </h2>
                <span className="inline-flex items-center gap-1 text-[16px] font-bold text-[#211A3A] tabular-nums">
                  <Star className="w-4 h-4 fill-[#F5A623] text-[#F5A623]" />
                  {formatRating(avgRating)}
                </span>
              </div>

              <div className="space-y-5">
                {allReviews.map((review) => (
                  <article
                    key={review.id}
                    className="pb-5 border-b border-[#F1ECF9] last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <div>
                        <p className="text-[15px] font-bold text-[#211A3A]">
                          {review.authorName}
                        </p>
                        <p className="text-[12px] text-[#585074]">{review.year}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#211A3A] tabular-nums">
                        <Star className="w-3.5 h-3.5 fill-[#F5A623] text-[#F5A623]" />
                        {review.rating.toFixed(1)}
                      </span>
                    </div>
                    <p className="text-[14px] leading-relaxed text-[#585074]">
                      {review.comment}
                    </p>
                  </article>
                ))}
              </div>

              {/* Add Demo Review Form */}
              <form
                onSubmit={handleReviewSubmit}
                className="mt-7 pt-6 border-t border-[#EAE4F5] space-y-4"
              >
                <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#211A3A]">
                  <MessageSquare className="w-4 h-4 text-[#7138E8]" />
                  <span>დატოვე შეფასება (დემო)</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="შენი სახელი"
                    className="h-10 px-3.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] text-[#211A3A] focus:outline-none focus:border-[#7138E8]"
                  />
                  <select
                    aria-label="შეფასების ქულა"
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="h-10 px-3.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] font-medium text-[#211A3A] focus:outline-none focus:border-[#7138E8]"
                  >
                    <option value={5}>5.0 — შესანიშნავი</option>
                    <option value={4.5}>4.5 — ძალიან კარგი</option>
                    <option value={4}>4.0 — კარგი</option>
                    <option value={3.5}>3.5 — საშუალო</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="გააზიარე შთაბეჭდილება..."
                  className="w-full p-3.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] text-[#211A3A] focus:outline-none focus:border-[#7138E8] resize-none"
                />
                {reviewError && <p className="text-[13px] text-[#B42318]">{reviewError}</p>}
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#F1EAFF] text-[#4A1EAA] text-[13px] font-semibold hover:bg-[#E4D5FF] transition-colors cursor-pointer"
                >
                  შეფასების დამატება
                </button>
              </form>
            </section>
          </div>

          {/* Right Sticky Sidebar: Pricing + Available Times + Booking Button */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[92px] space-y-5">
            <div className="rounded-3xl bg-white border border-[#EAE4F5] p-6 shadow-[0_12px_32px_-16px_rgba(33,26,58,0.14)]">
              <div className="flex items-baseline justify-between gap-3 pb-5 border-b border-[#F1ECF9]">
                <div>
                  <span className="text-[28px] sm:text-[32px] font-bold text-[#211A3A] tabular-nums">
                    {tutor.monthlyPriceGel} ₾
                  </span>
                  <span className="text-[14px] text-[#585074]"> / თვეში</span>
                </div>
                <span className="text-[13px] font-medium text-[#7138E8]">
                  {FORMAT_LABELS[tutor.format]}
                </span>
              </div>

              <div className="mt-5">
                <h3 className="flex items-center gap-2 text-[14px] font-bold text-[#211A3A] mb-3">
                  <Calendar className="w-4 h-4 text-[#7138E8]" />
                  <span>თავისუფალი საათები</span>
                </h3>
                <div className="space-y-3">
                  {tutor.availableSlots.map((slot) => (
                    <div key={slot.day}>
                      <p className="text-[13px] font-semibold text-[#585074] mb-1.5">
                        {slot.day}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {slot.times.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => handleOpenBooking(slot.day, time)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F9F7FD] border border-[#EAE4F5] text-[13px] font-semibold text-[#211A3A] hover:bg-[#F1EAFF] hover:border-[#7138E8] hover:text-[#4A1EAA] transition-colors tabular-nums cursor-pointer"
                          >
                            <Clock className="w-3 h-3" />
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleOpenBooking()}
                className="mt-6 w-full py-3.5 rounded-xl bg-[#7138E8] text-white text-[15px] font-semibold hover:bg-[#5D29CE] transition-colors cursor-pointer"
              >
                გაკვეთილის დაჯავშნა
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(tutor.id)}
                className="mt-2.5 w-full py-3 rounded-xl bg-[#F9F7FD] text-[#211A3A] text-[14px] font-semibold hover:bg-[#F1EAFF] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isFavorite ? 'fill-[#7138E8] text-[#7138E8]' : 'text-[#585074]'
                  }`}
                />
                <span>{isFavorite ? 'შენახულია რჩეულებში' : 'რჩეულებში დამატება'}</span>
              </button>
            </div>
          </aside>
        </div>
      </div>

      {bookingOpen && (
        <BookingModal
          tutor={tutor}
          user={user}
          initialDay={pickedSlot?.day}
          initialTime={pickedSlot?.time}
          onClose={() => setBookingOpen(false)}
          onSubmitBooking={onAddBooking}
        />
      )}
    </div>
  );
}
