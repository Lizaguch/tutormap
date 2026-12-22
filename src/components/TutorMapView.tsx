import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { FORMAT_LABELS, TeachingFormat, Tutor } from '../types/tutor';
import { formatRating } from '../data/tutors';

interface TutorMapViewProps {
  tutors: Tutor[];
  activeTutorId: string | null;
  hoveredTutorId?: string | null;
  onMarkerClick: (tutorId: string) => void;
  onOpenProfile: (tutorId: string) => void;
  focusCity: 'all' | 'თბილისი' | 'ბათუმი' | 'ქუთაისი';
  onCityZoom?: (city: 'all' | 'თბილისი' | 'ბათუმი' | 'ქუთაისი') => void;
  visible?: boolean;
}

const CITY_VIEWS: Record<'all' | 'თბილისი' | 'ბათუმი' | 'ქუთაისი', { center: [number, number]; zoom: number }> = {
  all: { center: [41.92, 43.55], zoom: 7 },
  თბილისი: { center: [41.724, 44.782], zoom: 12 },
  ბათუმი: { center: [41.6405, 41.628], zoom: 13 },
  ქუთაისი: { center: [42.263, 42.707], zoom: 13 },
};

function createPopupElement(tutor: Tutor, onOpenProfile: (id: string) => void): HTMLElement {
  const wrapper = document.createElement('div');
  wrapper.className = 'p-3.5 bg-white text-[#211A3A]';

  const top = document.createElement('div');
  top.className = 'flex items-center gap-2.5 mb-2.5';

  if (tutor.photoUrl) {
    const img = document.createElement('img');
    img.src = tutor.photoUrl;
    img.alt = tutor.name;
    img.referrerPolicy = 'no-referrer';
    img.className = 'w-11 h-11 rounded-xl object-cover object-top shrink-0 bg-[#F1EAFF]';
    img.addEventListener('error', () => {
      const mono = document.createElement('div');
      mono.className =
        'w-11 h-11 rounded-xl bg-[#F1EAFF] text-[#4A1EAA] flex items-center justify-center text-sm font-bold shrink-0';
      mono.textContent = tutor.initials;
      img.replaceWith(mono);
    });
    top.appendChild(img);
  } else {
    const mono = document.createElement('div');
    mono.className =
      'w-11 h-11 rounded-xl bg-[#F1EAFF] text-[#4A1EAA] flex items-center justify-center text-sm font-bold shrink-0';
    mono.textContent = tutor.initials;
    top.appendChild(mono);
  }

  const info = document.createElement('div');
  info.className = 'min-w-0 pr-5';

  const subject = document.createElement('div');
  subject.className = 'text-[11px] font-semibold text-[#7138E8] truncate';
  subject.textContent = tutor.subject;

  const name = document.createElement('div');
  name.className = 'text-[14px] font-bold text-[#211A3A] truncate';
  name.textContent = tutor.name;

  const meta = document.createElement('div');
  meta.className = 'text-[12px] text-[#585074] tabular-nums';
  meta.textContent = `★ ${formatRating(tutor.rating)} · ${tutor.experienceYears} წ. · ${tutor.monthlyPriceGel} ₾ / თვეში`;

  info.appendChild(subject);
  info.appendChild(name);
  info.appendChild(meta);
  top.appendChild(info);
  wrapper.appendChild(top);

  const location = document.createElement('div');
  location.className = 'text-[12px] text-[#585074] mb-3';
  location.textContent = `${tutor.city}, ${tutor.district.replace(' (ონლაინ)', '')} · ${FORMAT_LABELS[tutor.format]}`;
  wrapper.appendChild(location);

  const button = document.createElement('button');
  button.type = 'button';
  button.className =
    'w-full py-2 px-3 rounded-xl bg-[#7138E8] text-white text-[12px] font-semibold hover:bg-[#5D29CE] transition-colors cursor-pointer';
  button.textContent = 'პროფილის ნახვა';
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    onOpenProfile(tutor.id);
  });
  wrapper.appendChild(button);

  return wrapper;
}

export function TutorMapView({
  tutors,
  activeTutorId,
  hoveredTutorId,
  onMarkerClick,
  onOpenProfile,
  focusCity,
  onCityZoom,
  visible = true,
}: TutorMapViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const onMarkerClickRef = useRef(onMarkerClick);
  const onOpenProfileRef = useRef(onOpenProfile);

  onMarkerClickRef.current = onMarkerClick;
  onOpenProfileRef.current = onOpenProfile;

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const initial = CITY_VIEWS[focusCity] ?? CITY_VIEWS.all;
    const map = L.map(containerRef.current, {
      center: initial.center,
      zoom: initial.zoom,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 18,
    }).addTo(map);

    mapRef.current = map;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  // Refresh size when container becomes visible (e.g. mobile toggle)
  useEffect(() => {
    if (visible && mapRef.current) {
      const timer = window.setTimeout(() => {
        mapRef.current?.invalidateSize();
      }, 100);
      return () => window.clearTimeout(timer);
    }
  }, [visible]);

  // Update markers whenever tutors or active/hovered tutor change
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const currentMarkers = markersRef.current;
    const tutorIds = new Set(tutors.map((t) => t.id));

    // Remove stale markers
    currentMarkers.forEach((marker, id) => {
      if (!tutorIds.has(id)) {
        marker.remove();
        currentMarkers.delete(id);
      }
    });

    // Add or update markers
    tutors.forEach((tutor) => {
      const isHighlighted = tutor.id === activeTutorId || tutor.id === hoveredTutorId;
      const isOnline = tutor.format === TeachingFormat.ONLINE;

      const icon = L.divIcon({
        className: 'tutormap-marker',
        html: `<div class="tutormap-pin ${isOnline ? 'is-online' : ''} ${
          isHighlighted ? 'is-active' : ''
        }">${tutor.monthlyPriceGel} ₾/თვე</div>`,
        iconSize: [86, 32],
        iconAnchor: [43, 16],
        popupAnchor: [0, -18],
      });

      const existing = currentMarkers.get(tutor.id);
      if (existing) {
        existing.setIcon(icon);
        existing.setZIndexOffset(isHighlighted ? 900 : 0);
      } else {
        const marker = L.marker([tutor.lat, tutor.lng], {
          icon,
          zIndexOffset: isHighlighted ? 900 : 0,
        }).addTo(map);

        marker.bindPopup(() => createPopupElement(tutor, (id) => onOpenProfileRef.current(id)), {
          closeButton: true,
          autoPan: true,
          autoPanPadding: [24, 24],
        });

        marker.on('click', () => {
          onMarkerClickRef.current(tutor.id);
        });

        currentMarkers.set(tutor.id, marker);
      }
    });
  }, [tutors, activeTutorId, hoveredTutorId]);

  // Fly to focused city when changed (skip initial mount)
  const hasMountedRef = useRef(false);
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const view = CITY_VIEWS[focusCity] ?? CITY_VIEWS.all;
    map.flyTo(view.center, view.zoom, { duration: 0.65 });
  }, [focusCity]);

  // Open popup when active tutor changes from map/card interaction
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !activeTutorId) return;
    const marker = markersRef.current.get(activeTutorId);
    if (marker) {
      map.panTo(marker.getLatLng(), { animate: true, duration: 0.45 });
      marker.openPopup();
    }
  }, [activeTutorId]);

  const cities: ('all' | 'თბილისი' | 'ბათუმი' | 'ქუთაისი')[] = ['all', 'თბილისი', 'ბათუმი', 'ქუთაისი'];

  return (
    <div className="relative h-full w-full rounded-2xl overflow-hidden border border-[#EAE4F5] bg-[#F4F1FA]">
      <div ref={containerRef} className="h-full w-full min-h-[420px]" />

      {/* City quick-zoom overlay */}
      {onCityZoom && (
        <div className="absolute top-3 right-3 z-[400] max-w-[calc(100%-64px)] overflow-x-auto no-scrollbar flex items-center gap-1 p-1 rounded-xl bg-white/95 backdrop-blur-sm border border-[#EAE4F5] shadow-sm">
          {cities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => onCityZoom(city)}
              className={`px-2.5 py-1.5 rounded-lg text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                focusCity === city
                  ? 'bg-[#7138E8] text-white'
                  : 'text-[#585074] hover:bg-[#F1EAFF] hover:text-[#211A3A]'
              }`}
            >
              {city === 'all' ? 'საქართველო' : city}
            </button>
          ))}
        </div>
      )}

      {/* Minimal map legend */}
      <div className="absolute bottom-3 left-3 z-[400] px-3 py-2 rounded-xl bg-white/95 backdrop-blur-sm border border-[#EAE4F5] text-[12px] text-[#585074] flex items-center gap-3 shadow-sm">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#211A3A]" />
          ფიზიკური
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#585074]" />
          ონლაინ
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#7138E8]" />
          არჩეული
        </span>
      </div>
    </div>
  );
}

interface DistrictMiniMapProps {
  lat: number;
  lng: number;
  districtLabel: string;
}

export function DistrictMiniMap({ lat, lng, districtLabel }: DistrictMiniMapProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const map = L.map(ref.current, {
      center: [lat, lng],
      zoom: 14,
      zoomControl: false,
      dragging: true,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 17,
    }).addTo(map);

    // Privacy-friendly general area circle (no exact home address)
    L.circle([lat, lng], {
      color: '#7138E8',
      fillColor: '#7138E8',
      fillOpacity: 0.16,
      radius: 420,
      weight: 2,
    })
      .addTo(map)
      .bindTooltip(districtLabel, { direction: 'top' });

    return () => {
      map.remove();
    };
  }, [lat, lng, districtLabel]);

  return (
    <div
      ref={ref}
      className="w-full h-56 rounded-2xl overflow-hidden border border-[#EAE4F5] bg-[#F4F1FA]"
      aria-label={`ზოგადი ლოკაცია: ${districtLabel}`}
    />
  );
}
