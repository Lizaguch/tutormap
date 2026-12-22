import { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Gamepad2,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Wallet,
  Laptop,
} from 'lucide-react';
import { ALL_SUBJECTS, Subject, Tutor } from '../types/tutor';
import { HERO_IMAGE_URL } from '../data/tutors';
import { TutorCard } from './TutorCard';

interface HomePageProps {
  tutors: Tutor[];
  favorites: string[];
  onToggleFavorite: (tutorId: string) => void;
  onOpenSearch: (subject?: Subject | 'all', query?: string) => void;
  onSelectTutor: (tutorId: string) => void;
  onScrollToHowItWorks: () => void;
  onStartGame: () => void;
}

export function HomePage({
  tutors,
  favorites,
  onToggleFavorite,
  onOpenSearch,
  onSelectTutor,
  onScrollToHowItWorks,
  onStartGame,
}: HomePageProps) {
  const [selectedSubject, setSelectedSubject] = useState<Subject | 'all'>('all');
  const [heroQuery, setHeroQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const featuredTutors = tutors.filter((t) => t.featured).slice(0, 6);

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenSearch(selectedSubject, heroQuery.trim());
  };

  return (
    <div className="bg-white">
      {/* Hero Section: balanced 2-column split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Slogan + Value Prop + Search Bar + Two Main Buttons */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[14px] font-semibold text-[#7138E8] mb-3">
              პლატფორმა აბიტურიენტებისთვის საქართველოში
            </p>
            <h1 className="text-[clamp(2.1rem,4.1vw,3.55rem)] leading-[1.12] font-bold tracking-tight text-[#211A3A] max-w-2xl">
              შენი გზა წარმატებამდე იწყება აქ.
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.65] text-[#585074] max-w-xl">
              TutorMap ეხმარება აბიტურიენტებს იპოვონ და შეადარონ რეპეტიტორები
              ინტერაქტიულ რუკაზე — საგნის, ლოკაციის, ფასის, გამოცდილებისა და
              სწავლების ფორმატის (ფიზიკური ან ონლაინ) მიხედვით.
            </p>

            {/* Interactive Subject Search Bar */}
            <form
              onSubmit={handleHeroSubmit}
              className="mt-8 p-2 rounded-2xl bg-[#F9F7FD] border border-[#E6DDF5] flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-2xl"
            >
              <div className="flex items-center gap-2.5 px-3 py-2.5 flex-1 min-w-0">
                <Search className="w-4 h-4 text-[#7138E8] shrink-0" />
                <select
                  aria-label="აირჩიე საგანი"
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value as Subject | 'all')}
                  className="w-full bg-transparent text-[15px] font-medium text-[#211A3A] focus:outline-none cursor-pointer"
                >
                  <option value="all">ყველა საგანი</option>
                  {ALL_SUBJECTS.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div className="hidden sm:block w-px h-7 bg-[#E2D8F2]" aria-hidden="true" />

              <div className="px-3 py-2 flex-1 min-w-0">
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="სახელი ან უბანი (მაგ. ვაკე)"
                  className="w-full bg-transparent text-[15px] text-[#211A3A] placeholder:text-[#847BA0] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-[#7138E8] text-white text-[14px] font-semibold hover:bg-[#5D29CE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                ძებნა
              </button>
            </form>

            {/* Quick subject selector row */}
            <div className="mt-4 flex items-center flex-wrap gap-2 text-[13px]">
              <span className="text-[#585074] mr-1">პოპულარული საგნები:</span>
              {ALL_SUBJECTS.map((subject) => (
                <button
                  key={subject}
                  type="button"
                  onClick={() => onOpenSearch(subject)}
                  className="px-3 py-1 rounded-lg bg-[#F1EAFF] text-[#4A1EAA] font-medium hover:bg-[#E4D5FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {subject}
                </button>
              ))}
            </div>

            {/* Two Main Hero Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenSearch('all')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#7138E8] text-white text-[15px] font-semibold hover:bg-[#5D29CE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>მასწავლებლის მოძებნა</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onScrollToHowItWorks}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#F1EAFF] text-[#211A3A] text-[15px] font-semibold hover:bg-[#E5D7FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                როგორ მუშაობს?
              </button>

              <button
                type="button"
                onClick={onStartGame}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#D8C5FF] text-[#4A1EAA] text-[15px] font-semibold hover:bg-[#F1EAFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>თამაშის დაწყება</span>
              </button>
            </div>
          </div>

          {/* Right Column: Editorial visual anchor */}
          <div className="lg:col-span-5 relative">
            <div className="h-full min-h-[300px] lg:min-h-[420px] rounded-3xl overflow-hidden bg-[#F1EAFF] relative">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="აბიტურიენტი მეცადინეობს მშვიდ გარემოში"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#F1EAFF] to-[#DFD3FA] flex flex-col items-center justify-center p-8 text-center">
                  <Compass className="w-12 h-12 text-[#7138E8] mb-3" />
                  <p className="text-[16px] font-semibold text-[#211A3A]">TutorMap საქართველო</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#211A3A]/75 via-[#211A3A]/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white flex items-end justify-between gap-4">
                <div>
                  <p className="text-[12px] text-[#E6DCFF]">საქართველოს რუკა</p>
                  <p className="text-[16px] font-semibold">თბილისი · ბათუმი · ქუთაისი</p>
                </div>
                <span className="text-[13px] font-semibold bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 tabular-nums">
                  {tutors.length} პროფილი
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip below hero */}
        <div className="mt-12 pt-8 border-t border-[#EAE4F5] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-[28px] font-bold text-[#211A3A] tabular-nums">5 საგანი</p>
            <p className="text-[14px] text-[#585074] mt-1">ქართული, ინგლისური, მათემატიკა, ისტორია, ბიოლოგია</p>
          </div>
          <div>
            <p className="text-[28px] font-bold text-[#211A3A] tabular-nums">130–200 ₾</p>
            <p className="text-[14px] text-[#585074] mt-1">გამჭვირვალე თვიური ფასი სადემონსტრაციო ბაზაში</p>
          </div>
          <div>
            <p className="text-[28px] font-bold text-[#211A3A] tabular-nums">2 ფორმატი</p>
            <p className="text-[14px] text-[#585074] mt-1">ფიზიკური გაკვეთილები უბანში და ონლაინ მთელ ქვეყანაში</p>
          </div>
          <div>
            <p className="text-[28px] font-bold text-[#211A3A] tabular-nums">{tutors.length} დემო პროფილი</p>
            <p className="text-[14px] text-[#585074] mt-1">ფიქტიური მონაცემები სტარტაპის პრეზენტაციისთვის</p>
          </div>
        </div>
      </section>

      {/* Featured Tutors Section */}
      <section className="bg-[#F9F7FD] py-16 lg:py-20 border-y border-[#EAE4F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[13px] font-semibold text-[#7138E8] mb-2">
                რჩეული პროფილები · სადემონსტრაციო მონაცემები
              </p>
              <h2 className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold tracking-tight text-[#211A3A]">
                გაიცანი პოპულარული რეპეტიტორები
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenSearch('all')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#7138E8] hover:text-[#4A1EAA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>ყველას ნახვა რუკაზე</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTutors.map((tutor) => (
              <TutorCard
                key={tutor.id}
                tutor={tutor}
                isFavorite={favorites.includes(tutor.id)}
                onToggleFavorite={onToggleFavorite}
                onSelect={onSelectTutor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 scroll-mt-20">
        <div className="max-w-2xl mb-12">
          <p className="text-[13px] font-semibold text-[#7138E8] mb-2">მარტივი პროცესი</p>
          <h2 className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold tracking-tight text-[#211A3A]">
            როგორ მუშაობს TutorMap?
          </h2>
          <p className="mt-3 text-[16px] text-[#585074] leading-relaxed">
            სამი ნაბიჯი სწორი რეპეტიტორის ასარჩევად და საგამოცდო მომზადების დასაწყებად.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="pt-6 border-t-2 border-[#7138E8]">
            <p className="text-[14px] font-bold text-[#7138E8] tabular-nums mb-3">01.</p>
            <h3 className="text-[19px] font-bold text-[#211A3A] mb-2.5">
              აირჩიე საგანი და ფორმატი
            </h3>
            <p className="text-[15px] leading-relaxed text-[#585074]">
              მიუთითე ქართული, ინგლისური, მათემატიკა, ისტორია ან ბიოლოგია. შეგიძლია გაფილტრო ფიზიკური და ონლაინ გაკვეთილების მიხედვით.
            </p>
          </div>

          <div className="pt-6 border-t-2 border-[#DCD0FA]">
            <p className="text-[14px] font-bold text-[#7138E8] tabular-nums mb-3">02.</p>
            <h3 className="text-[19px] font-bold text-[#211A3A] mb-2.5">
              შეადარე რუკაზე და ფასებით
            </h3>
            <p className="text-[15px] leading-relaxed text-[#585074]">
              ინტერაქტიულ რუკაზე ნახავ შენთან ახლოს მდებარე უბნებს. შეადარე თვიური ფასი ლარში, გამოცდილების წლები და მოსწავლეების შეფასებები.
            </p>
          </div>

          <div className="pt-6 border-t-2 border-[#DCD0FA]">
            <p className="text-[14px] font-bold text-[#7138E8] tabular-nums mb-3">03.</p>
            <h3 className="text-[19px] font-bold text-[#211A3A] mb-2.5">
              გაგზავნე ჯავშნის მოთხოვნა
            </h3>
            <p className="text-[15px] leading-relaxed text-[#585074]">
              აირჩიე თავისუფალი დრო პროფილში, დაამატე რჩეულებში სასურველი მასწავლებლები და გაგზავნე გაკვეთილის დაჯავშნის მოთხოვნა.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section: Asymmetric editorial layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="rounded-3xl bg-[#211A3A] text-white p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-[#C9B3FA] mb-2">
                რატომ TutorMap?
              </p>
              <h2 className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold tracking-tight leading-tight">
                შექმნილია სპეციალურად ქართველი აბიტურიენტებისთვის
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#CFC8E5]">
                აღარ გჭირდება ჯგუფებსა და ჩატებში ათობით განცხადების ძებნა. ყველა საჭირო ინფორმაცია ერთ სივრცეშია თავმოყრილი და შედარება წამებში ხდება.
              </p>
              <button
                type="button"
                onClick={() => onOpenSearch('all')}
                className="mt-7 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#7138E8] text-white text-[14px] font-semibold hover:bg-[#5D29CE] transition-colors cursor-pointer"
              >
                <span>რუკის გახსნა</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/6 border border-white/10">
                <MapPin className="w-5 h-5 text-[#C9B3FA] mb-3" />
                <h3 className="text-[17px] font-semibold mb-1.5">ლოკაციით ძებნა</h3>
                <p className="text-[14px] leading-relaxed text-[#CFC8E5]">
                  OpenStreetMap ინტერაქტიული რუკა ზოგავს მგზავრობის დროს და გაჩვენებს ზოგად უბანს კონფიდენციალურობის დაცვით.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/6 border border-white/10">
                <Wallet className="w-5 h-5 text-[#C9B3FA] mb-3" />
                <h3 className="text-[17px] font-semibold mb-1.5">გამჭვირვალე ფასები</h3>
                <p className="text-[14px] leading-relaxed text-[#CFC8E5]">
                  ყველა მასწავლებლის თვიური ტარიფი ლარში წინასწარ ჩანს — მოულოდნელი პირობების გარეშე.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/6 border border-white/10">
                <SlidersHorizontal className="w-5 h-5 text-[#C9B3FA] mb-3" />
                <h3 className="text-[17px] font-semibold mb-1.5">ჭკვიანი ფილტრები</h3>
                <p className="text-[14px] leading-relaxed text-[#CFC8E5]">
                  გაფილტრე საგნით, გამოცდილების წლებით, რეიტინგით, ფასის დიაპაზონითა და ქალაქით ერთ ეკრანზე.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/6 border border-white/10">
                <Laptop className="w-5 h-5 text-[#C9B3FA] mb-3" />
                <h3 className="text-[17px] font-semibold mb-1.5">ონლაინ და ფიზიკური</h3>
                <p className="text-[14px] leading-relaxed text-[#CFC8E5]">
                  აირჩიე პირისპირ შეხვედრა შენს ქალაქში ან ონლაინ გაკვეთილი საქართველოს ნებისმიერი წერტილიდან.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex items-center gap-2.5 text-[13px] text-[#B9B0D6]">
            <ShieldCheck className="w-4 h-4 text-[#C9B3FA] shrink-0" />
            <span>
              პლატფორმაზე შესაძლებელია სტუმრად დათვალიერება რეგისტრაციის გარეშე — დემო რეჟიმში.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
