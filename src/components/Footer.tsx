import { Mail, MapPin, Phone } from 'lucide-react';
import { PageView, Subject, ALL_SUBJECTS } from '../types/tutor';

interface FooterProps {
  onNavigate: (view: PageView, sectionId?: string) => void;
  onSelectSubject: (subject: Subject) => void;
  onOpenAuth: () => void;
}

export function Footer({ onNavigate, onSelectSubject, onOpenAuth }: FooterProps) {
  return (
    <footer className="bg-[#211A3A] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5 text-[22px] font-bold tracking-tight">
              <svg
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <rect width="28" height="28" rx="9" fill="#7138E8" />
                <path
                  d="M14 6.5C10.9624 6.5 8.5 8.96243 8.5 12C8.5 16.125 14 21.5 14 21.5C14 21.5 19.5 16.125 19.5 12C19.5 8.96243 17.0376 6.5 14 6.5Z"
                  fill="#FFFFFF"
                />
                <circle cx="14" cy="11.8" r="2.3" fill="#7138E8" />
              </svg>
              <span>TutorMap</span>
            </div>
            <p className="text-[14px] leading-relaxed text-[#CFC8E5] max-w-xs">
              შენი გზა წარმატებამდე იწყება აქ. პლატფორმა აბიტურიენტებისთვის საქართველოში —
              რეპეტიტორების შედარება რუკაზე ფასით, გამოცდილებით და ფორმატით.
            </p>
            <p className="text-[12px] text-[#9E95BD] pt-1">
              საუნივერსიტეტო სტარტაპ პროექტი · ნიმუშის მონაცემები
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[13px] font-semibold text-[#F1EAFF]">ნავიგაცია</h3>
            <ul className="space-y-2.5 text-[14px] text-[#CFC8E5]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  მთავარი
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('search')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  მასწავლებლები
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'how-it-works')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  როგორ მუშაობს
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('favorites')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  რჩეულები
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  შესვლა / რეგისტრაცია
                </button>
              </li>
            </ul>
          </div>

          {/* Subjects */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[13px] font-semibold text-[#F1EAFF]">საგნები</h3>
            <ul className="space-y-2.5 text-[14px] text-[#CFC8E5]">
              {ALL_SUBJECTS.map((subject) => (
                <li key={subject}>
                  <button
                    type="button"
                    onClick={() => onSelectSubject(subject)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {subject}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[13px] font-semibold text-[#F1EAFF]">კონტაქტი</h3>
            <ul className="space-y-3 text-[14px] text-[#CFC8E5]">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B79BFF] shrink-0" />
                <span>hello@tutormap.ge</span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#B79BFF] shrink-0" />
                <span>+995 32 200 00 00 (დემო)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#B79BFF] shrink-0" />
                <span>თბილისი, საქართველო</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#A89FC7]">
          <span>© 2026 TutorMap. ყველა უფლება დაცულია.</span>
          <span>
            ყველა რეპეტიტორის პროფილი და საკონტაქტო ნომერი ფიქტიურია და წარმოდგენილია დემონსტრაციისთვის.
          </span>
        </div>
      </div>
    </footer>
  );
}
