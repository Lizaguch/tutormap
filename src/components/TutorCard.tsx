import { Heart, MapPin, Star, Monitor } from 'lucide-react';
import { FORMAT_LABELS, TeachingFormat, Tutor } from '../types/tutor';
import { formatRating } from '../data/tutors';
import { Avatar } from './Avatar';

interface TutorCardProps {
  tutor: Tutor;
  isFavorite: boolean;
  isSelected?: boolean;
  compact?: boolean;
  onToggleFavorite: (tutorId: string) => void;
  onSelect: (tutorId: string) => void;
  onHover?: (tutorId: string | null) => void;
  onLocateOnMap?: (tutorId: string) => void;
}

export function TutorCard({
  tutor,
  isFavorite,
  isSelected = false,
  compact = false,
  onToggleFavorite,
  onSelect,
  onHover,
  onLocateOnMap,
}: TutorCardProps) {
  return (
    <article
      onClick={() => onSelect(tutor.id)}
      onMouseEnter={() => onHover?.(tutor.id)}
      onMouseLeave={() => onHover?.(null)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(tutor.id);
        }
      }}
      className={`group relative rounded-2xl bg-white transition-all duration-200 cursor-pointer flex flex-col justify-between ${
        compact ? 'p-4' : 'p-5'
      } ${
        isSelected
          ? 'border-2 border-[#7138E8] shadow-[0_12px_32px_-12px_rgba(113,56,232,0.28)]'
          : 'border border-[#EAE4F5] hover:border-[#C9B3FA] hover:shadow-[0_10px_28px_-12px_rgba(33,26,58,0.14)]'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5 min-w-0">
            <Avatar tutor={tutor} size={compact ? 'md' : 'lg'} />
            <div className="min-w-0 pt-0.5">
              <p className="text-[13px] font-medium text-[#7138E8] truncate">
                {tutor.subject}
              </p>
              <h3 className="text-[17px] font-bold text-[#211A3A] tracking-tight truncate mt-0.5 group-hover:text-[#7138E8] transition-colors">
                {tutor.name}
              </h3>
              <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 mt-1 text-[13px] text-[#585074]">
                <span className="inline-flex items-center gap-1 font-semibold text-[#211A3A] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#F5A623] text-[#F5A623]" />
                  {formatRating(tutor.rating)}
                </span>
                <span className="tabular-nums">({tutor.reviewCount})</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{tutor.experienceYears} წ. გამოცდილება</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(tutor.id);
            }}
            aria-label={isFavorite ? 'რჩეულებიდან ამოშლა' : 'რჩეულებში დამატება'}
            aria-pressed={isFavorite}
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-[#F1EAFF] text-[#7138E8]'
                : 'text-[#8C83A6] hover:bg-[#F9F7FD] hover:text-[#7138E8]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#7138E8]' : ''}`} />
          </button>
        </div>

        <p className="mt-3.5 text-[14px] leading-relaxed text-[#585074] line-clamp-2">
          {tutor.headline}
        </p>
      </div>

      <div className="mt-4 pt-3.5 border-t border-[#F1ECF9] flex items-center justify-between gap-3">
        {onLocateOnMap ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onLocateOnMap(tutor.id);
            }}
            className="flex items-center gap-2 text-[13px] text-[#585074] hover:text-[#7138E8] min-w-0 cursor-pointer transition-colors"
            title="რუკაზე ჩვენება"
          >
            {tutor.format === TeachingFormat.ONLINE ? (
              <Monitor className="w-3.5 h-3.5 text-[#7138E8] shrink-0" />
            ) : (
              <MapPin className="w-3.5 h-3.5 text-[#7138E8] shrink-0" />
            )}
            <span className="truncate underline decoration-[#EAE4F5] underline-offset-4 hover:decoration-[#7138E8]">
              {tutor.city}, {tutor.district.replace(' (ონლაინ)', '')} · {FORMAT_LABELS[tutor.format]}
            </span>
          </button>
        ) : (
          <div className="flex items-center gap-2 text-[13px] text-[#585074] min-w-0">
            {tutor.format === TeachingFormat.ONLINE ? (
              <Monitor className="w-3.5 h-3.5 text-[#7138E8] shrink-0" />
            ) : (
              <MapPin className="w-3.5 h-3.5 text-[#7138E8] shrink-0" />
            )}
            <span className="truncate">
              {tutor.city}, {tutor.district.replace(' (ონლაინ)', '')} · {FORMAT_LABELS[tutor.format]}
            </span>
          </div>
        )}

        <div className="text-right shrink-0 whitespace-nowrap">
          <span className="text-[16px] font-bold text-[#211A3A] tabular-nums">
            {tutor.monthlyPriceGel} ₾
          </span>
          <span className="text-[12px] text-[#585074]"> / თვეში</span>
        </div>
      </div>
    </article>
  );
}
