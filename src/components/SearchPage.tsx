import { useEffect, useMemo, useRef, useState } from 'react';
import {
  List,
  Map as MapIcon,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  ALL_SUBJECTS,
  SearchFilters,
  Subject,
  TeachingFormat,
  Tutor,
} from '../types/tutor';
import { TutorCard } from './TutorCard';
import { TutorMapView } from './TutorMapView';

interface SearchPageProps {
  tutors: Tutor[];
  filters: SearchFilters;
  onChangeFilters: (next: SearchFilters) => void;
  onResetFilters: () => void;
  favorites: string[];
  onToggleFavorite: (tutorId: string) => void;
  onSelectTutor: (tutorId: string) => void;
}

export function SearchPage({
  tutors,
  filters,
  onChangeFilters,
  onResetFilters,
  favorites,
  onToggleFavorite,
  onSelectTutor,
}: SearchPageProps) {
  const [activeMapTutorId, setActiveMapTutorId] = useState<string | null>(null);
  const [hoveredTutorId, setHoveredTutorId] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(true);
  const [mobileTab, setMobileTab] = useState<'list' | 'map'>('list');

  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const filteredTutors = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    const list = tutors.filter((tutor) => {
      if (filters.subject !== 'all' && tutor.subject !== filters.subject) return false;

      if (filters.format === 'in_person') {
        if (tutor.format !== TeachingFormat.IN_PERSON && tutor.format !== TeachingFormat.HYBRID) {
          return false;
        }
      } else if (filters.format === 'online') {
        if (tutor.format !== TeachingFormat.ONLINE && tutor.format !== TeachingFormat.HYBRID) {
          return false;
        }
      }

      if (filters.city !== 'all' && tutor.city !== filters.city) return false;
      if (tutor.monthlyPriceGel < filters.minPrice || tutor.monthlyPriceGel > filters.maxPrice) {
        return false;
      }
      if (tutor.experienceYears < filters.minExperience) return false;
      if (tutor.rating < filters.minRating) return false;

      if (q) {
        const hay = `${tutor.name} ${tutor.subject} ${tutor.city} ${tutor.district} ${tutor.headline}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    switch (filters.sortBy) {
      case 'price_asc':
        sorted.sort((a, b) => a.monthlyPriceGel - b.monthlyPriceGel);
        break;
      case 'price_desc':
        sorted.sort((a, b) => b.monthlyPriceGel - a.monthlyPriceGel);
        break;
      case 'rating_desc':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'experience_desc':
        sorted.sort((a, b) => b.experienceYears - a.experienceYears);
        break;
      default:
        sorted.sort(
          (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || b.rating - a.rating
        );
        break;
    }

    return sorted;
  }, [tutors, filters]);

  useEffect(() => {
    if (activeMapTutorId && !filteredTutors.some((t) => t.id === activeMapTutorId)) {
      setActiveMapTutorId(null);
    }
  }, [filteredTutors, activeMapTutorId]);

  const handleMarkerClick = (tutorId: string) => {
    setActiveMapTutorId(tutorId);
    const el = cardRefs.current.get(tutorId);
    if (el && mobileTab === 'list') {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const hasActiveFilters =
    filters.query !== '' ||
    filters.subject !== 'all' ||
    filters.format !== 'all' ||
    filters.minPrice > 130 ||
    filters.maxPrice < 200 ||
    filters.minExperience > 0 ||
    filters.minRating > 0 ||
    filters.city !== 'all';

  return (
    <div className="bg-[#F9F7FD] min-h-[calc(100vh-72px)]">
      {/* Top Filter Toolbar */}
      <div className="bg-white border-b border-[#EAE4F5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
            <div>
              <h1 className="text-[26px] sm:text-[30px] font-bold tracking-tight text-[#211A3A]">
                იპოვე რეპეტიტორი რუკაზე
              </h1>
              <p className="text-[14px] text-[#585074] mt-1">
                <span className="font-semibold text-[#211A3A] tabular-nums">
                  {filteredTutors.length}
                </span>{' '}
                შესაბამისი პროფილი · ფიქტიური სადემონსტრაციო მონაცემები
              </p>
            </div>

            {/* Mobile List / Map Switch */}
            <div className="flex lg:hidden items-center p-1 rounded-xl bg-[#F1EAFF] self-start">
              <button
                type="button"
                onClick={() => setMobileTab('list')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                  mobileTab === 'list' ? 'bg-white text-[#211A3A] shadow-sm' : 'text-[#585074]'
                }`}
              >
                <List className="w-4 h-4" />
                <span>სია</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileTab('map')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                  mobileTab === 'map' ? 'bg-white text-[#211A3A] shadow-sm' : 'text-[#585074]'
                }`}
              >
                <MapIcon className="w-4 h-4" />
                <span>რუკა</span>
              </button>
            </div>
          </div>

          {/* Search Input + Format Segmented Control + Advanced Toggle */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-[#7138E8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={filters.query}
                onChange={(e) => onChangeFilters({ ...filters, query: e.target.value })}
                placeholder="მოძებნე სახელით, საგნით ან უბნით..."
                className="w-full h-11 pl-10 pr-9 rounded-xl bg-[#F9F7FD] border border-[#E6DDF5] text-[14px] text-[#211A3A] placeholder:text-[#847BA0] focus:outline-none focus:border-[#7138E8]"
              />
              {filters.query && (
                <button
                  type="button"
                  onClick={() => onChangeFilters({ ...filters, query: '' })}
                  aria-label="ძებნის გასუფთავება"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[#585074] hover:bg-[#EAE4F5] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Teaching Format Filter */}
            <div
              role="group"
              aria-label="სწავლების ფორმატი"
              className="flex items-center p-1 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] shrink-0"
            >
              {(
                [
                  { id: 'all', label: 'ყველა ფორმატი' },
                  { id: 'in_person', label: 'ფიზიკური' },
                  { id: 'online', label: 'ონლაინ' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeFilters({ ...filters, format: item.id })}
                  className={`px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filters.format === item.id
                      ? 'bg-[#7138E8] text-white'
                      : 'text-[#585074] hover:text-[#211A3A]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Sort Select */}
            <select
              aria-label="დახარისხება"
              value={filters.sortBy}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  sortBy: e.target.value as SearchFilters['sortBy'],
                })
              }
              className="h-11 px-3.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[13px] font-semibold text-[#211A3A] focus:outline-none focus:border-[#7138E8] cursor-pointer shrink-0"
            >
              <option value="recommended">რეკომენდებული</option>
              <option value="price_asc">ფასი (თვეში): ზრდადობით</option>
              <option value="price_desc">ფასი (თვეში): კლებადობით</option>
              <option value="rating_desc">მაღალი რეიტინგი</option>
              <option value="experience_desc">მეტი გამოცდილება</option>
            </select>

            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              className={`inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl text-[13px] font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showAdvanced
                  ? 'bg-[#F1EAFF] border-[#D8C5FF] text-[#4A1EAA]'
                  : 'bg-white border-[#EAE4F5] text-[#211A3A] hover:bg-[#F9F7FD]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>ფილტრები</span>
            </button>
          </div>

          {/* Subject Filter Row */}
          <div className="mt-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            <button
              type="button"
              onClick={() => onChangeFilters({ ...filters, subject: 'all' })}
              className={`px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filters.subject === 'all'
                  ? 'bg-[#211A3A] text-white'
                  : 'bg-[#F9F7FD] text-[#585074] border border-[#EAE4F5] hover:border-[#C9B3FA]'
              }`}
            >
              ყველა საგანი
            </button>
            {ALL_SUBJECTS.map((subject: Subject) => (
              <button
                key={subject}
                type="button"
                onClick={() => onChangeFilters({ ...filters, subject })}
                className={`px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filters.subject === subject
                    ? 'bg-[#7138E8] text-white'
                    : 'bg-[#F9F7FD] text-[#585074] border border-[#EAE4F5] hover:border-[#C9B3FA]'
                }`}
              >
                {subject}
              </button>
            ))}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="ml-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-medium text-[#7138E8] hover:bg-[#F1EAFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>გასუფთავება</span>
              </button>
            )}
          </div>

          {/* Advanced Sliders & Dropdowns (Price, Experience, Rating, City) */}
          {showAdvanced && (
            <div className="mt-4 pt-4 border-t border-[#F1ECF9] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div>
                <div className="flex items-center justify-between text-[13px] mb-1.5">
                  <span className="font-medium text-[#585074]">თვიური ფასის დიაპაზონი</span>
                  <span className="font-bold text-[#211A3A] tabular-nums">
                    {filters.minPrice}–{filters.maxPrice} ₾ / თვეში
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    aria-label="მინიმალური თვიური ფასი"
                    value={filters.minPrice}
                    onChange={(e) => {
                      const nextMin = Number(e.target.value);
                      onChangeFilters({
                        ...filters,
                        minPrice: nextMin,
                        maxPrice: Math.max(nextMin, filters.maxPrice),
                      });
                    }}
                    className="w-full h-10 px-2.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[13px] font-semibold text-[#211A3A] tabular-nums focus:outline-none focus:border-[#7138E8] cursor-pointer"
                  >
                    {[130, 150, 160, 180, 200].map((val) => (
                      <option key={val} value={val}>
                        {val} ₾-დან
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="მაქსიმალური თვიური ფასი"
                    value={filters.maxPrice}
                    onChange={(e) => {
                      const nextMax = Number(e.target.value);
                      onChangeFilters({
                        ...filters,
                        maxPrice: nextMax,
                        minPrice: Math.min(filters.minPrice, nextMax),
                      });
                    }}
                    className="w-full h-10 px-2.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[13px] font-semibold text-[#211A3A] tabular-nums focus:outline-none focus:border-[#7138E8] cursor-pointer"
                  >
                    {[130, 150, 160, 180, 200].map((val) => (
                      <option key={val} value={val}>
                        {val} ₾-მდე
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#847BA0] tabular-nums">
                  {[130, 150, 160, 180, 200].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() =>
                        onChangeFilters({
                          ...filters,
                          minPrice: preset,
                          maxPrice: preset,
                        })
                      }
                      className={`hover:text-[#7138E8] cursor-pointer transition-colors ${
                        filters.minPrice === preset && filters.maxPrice === preset
                          ? 'font-bold text-[#7138E8]'
                          : ''
                      }`}
                    >
                      {preset} ₾
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="exp-select"
                  className="block text-[13px] font-medium text-[#585074] mb-1.5"
                >
                  მინიმალური გამოცდილება
                </label>
                <select
                  id="exp-select"
                  value={filters.minExperience}
                  onChange={(e) =>
                    onChangeFilters({ ...filters, minExperience: Number(e.target.value) })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[13px] font-semibold text-[#211A3A] focus:outline-none focus:border-[#7138E8] cursor-pointer"
                >
                  <option value={0}>ნებისმიერი</option>
                  <option value={4}>4+ წელი</option>
                  <option value={6}>6+ წელი</option>
                  <option value={10}>10+ წელი</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="rating-select"
                  className="block text-[13px] font-medium text-[#585074] mb-1.5"
                >
                  მინიმალური რეიტინგი
                </label>
                <select
                  id="rating-select"
                  value={filters.minRating}
                  onChange={(e) =>
                    onChangeFilters({ ...filters, minRating: Number(e.target.value) })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[13px] font-semibold text-[#211A3A] focus:outline-none focus:border-[#7138E8] cursor-pointer"
                >
                  <option value={0}>ნებისმიერი</option>
                  <option value={4.6}>4.6+</option>
                  <option value={4.8}>4.8+</option>
                  <option value={4.9}>4.9+</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="city-select"
                  className="block text-[13px] font-medium text-[#585074] mb-1.5"
                >
                  ქალაქი
                </label>
                <select
                  id="city-select"
                  value={filters.city}
                  onChange={(e) =>
                    onChangeFilters({
                      ...filters,
                      city: e.target.value as SearchFilters['city'],
                    })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[13px] font-semibold text-[#211A3A] focus:outline-none focus:border-[#7138E8] cursor-pointer"
                >
                  <option value="all">ყველა ქალაქი</option>
                  <option value="თბილისი">თბილისი</option>
                  <option value="ბათუმი">ბათუმი</option>
                  <option value="ქუთაისი">ქუთაისი</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Split Content: Tutor Cards + Interactive Map */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Tutor List Column */}
          <div
            className={`lg:col-span-5 xl:col-span-5 space-y-4 ${
              mobileTab === 'map' ? 'hidden lg:block' : 'block'
            }`}
          >
            {filteredTutors.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#EAE4F5] p-10 text-center">
                <p className="text-[18px] font-bold text-[#211A3A] mb-2">
                  ამ ფილტრებით რეპეტიტორი ვერ მოიძებნა
                </p>
                <p className="text-[14px] text-[#585074] mb-5">
                  სცადე ფასის დიაპაზონის გაზრდა ან ფილტრების გასუფთავება.
                </p>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="px-5 py-2.5 rounded-xl bg-[#7138E8] text-white text-[14px] font-semibold hover:bg-[#5D29CE] transition-colors cursor-pointer"
                >
                  ფილტრების გასუფთავება
                </button>
              </div>
            ) : (
              filteredTutors.map((tutor) => (
                <div
                  key={tutor.id}
                  ref={(node) => {
                    if (node) cardRefs.current.set(tutor.id, node);
                    else cardRefs.current.delete(tutor.id);
                  }}
                >
                  <TutorCard
                    tutor={tutor}
                    compact
                    isFavorite={favorites.includes(tutor.id)}
                    isSelected={activeMapTutorId === tutor.id}
                    onToggleFavorite={onToggleFavorite}
                    onSelect={(id) => onSelectTutor(id)}
                    onHover={(id) => setHoveredTutorId(id)}
                    onLocateOnMap={(id) => {
                      setActiveMapTutorId(id);
                      if (window.innerWidth < 1024) {
                        setMobileTab('map');
                      }
                    }}
                  />
                </div>
              ))
            )}
          </div>

          {/* Sticky Interactive Leaflet Map Column */}
          <div
            className={`lg:col-span-7 xl:col-span-7 lg:sticky lg:top-[92px] h-[540px] lg:h-[calc(100vh-116px)] ${
              mobileTab === 'list' ? 'hidden lg:block' : 'block'
            }`}
          >
            <TutorMapView
              tutors={filteredTutors}
              activeTutorId={activeMapTutorId}
              hoveredTutorId={hoveredTutorId}
              onMarkerClick={handleMarkerClick}
              onOpenProfile={onSelectTutor}
              focusCity={filters.city}
              onCityZoom={(city) => onChangeFilters({ ...filters, city })}
              visible={mobileTab === 'map'}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
