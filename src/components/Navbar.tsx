import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DemoUser, PageView, UserRole } from '../types/tutor';

interface NavbarProps {
  activeView: PageView;
  onNavigate: (view: PageView, sectionId?: string) => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  user: DemoUser | null;
  favoritesCount: number;
}

export function Navbar({
  activeView,
  onNavigate,
  onOpenAuth,
  onLogout,
  user,
  favoritesCount,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLink = (view: PageView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(view, sectionId);
  };

  const navLinks: { label: string; view: PageView; sectionId?: string; active: boolean }[] = [
    { label: 'მთავარი', view: 'home', active: activeView === 'home' },
    { label: 'მასწავლებლები', view: 'search', active: activeView === 'search' || activeView === 'profile' },
    { label: 'როგორ მუშაობს', view: 'home', sectionId: 'how-it-works', active: false },
    {
      label: favoritesCount > 0 ? `რჩეულები (${favoritesCount})` : 'რჩეულები',
      view: 'favorites',
      active: activeView === 'favorites',
    },
  ];

  const actionLabel =
    user && user.role !== UserRole.GUEST ? user.name.split(' ')[0] : 'შესვლა';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EAE4F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single clean brand wordmark */}
        <button
          type="button"
          onClick={() => handleLink('home')}
          className="flex items-center gap-2.5 text-[22px] font-bold tracking-tight text-[#211A3A] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-85 transition-opacity"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="28" height="28" rx="9" fill="#7138E8" />
            <path
              d="M14 6.5C10.9624 6.5 8.5 8.96243 8.5 12C8.5 16.125 14 21.5 14 21.5C14 21.5 19.5 16.125 19.5 12C19.5 8.96243 17.0376 6.5 14 6.5Z"
              fill="#FFFFFF"
            />
            <circle cx="14" cy="11.8" r="2.3" fill="#7138E8" />
          </svg>
          <span>TutorMap</span>
        </button>

        {/* Zone 2: Clean single-line typography navigation links */}
        <nav
          aria-label="მთავარი ნავიგაცია"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium"
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleLink(link.view, link.sectionId)}
              className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                link.active
                  ? 'text-[#7138E8]'
                  : 'text-[#585074] hover:text-[#211A3A]'
              }`}
            >
              {link.label}
              {link.active && (
                <span className="absolute left-0 right-0 -bottom-[22px] h-[2px] bg-[#7138E8] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {user && user.role !== UserRole.GUEST ? (
            <button
              type="button"
              onClick={() => handleLink('favorites')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-semibold rounded-xl bg-[#F1EAFF] text-[#4A1EAA] hover:bg-[#E6D9FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="ანგარიში და რჩეულები"
            >
              <span>{actionLabel}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-semibold rounded-xl bg-[#7138E8] text-white hover:bg-[#5D29CE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              შესვლა
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#211A3A] hover:bg-[#F1EAFF] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'მენიუს დახურვა' : 'მენიუს გახსნა'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#EAE4F5] px-4 pb-5 pt-2 animate-fade-up">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleLink(link.view, link.sectionId)}
                className={`w-full text-left px-3 py-3 rounded-xl text-[15px] font-medium transition-colors cursor-pointer ${
                  link.active
                    ? 'bg-[#F1EAFF] text-[#7138E8]'
                    : 'text-[#211A3A] hover:bg-[#F9F7FD]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#EAE4F5] flex flex-col gap-2">
            {user && user.role !== UserRole.GUEST ? (
              <>
                <div className="px-3 text-[13px] text-[#585074]">
                  {user.name} · {user.role === UserRole.TUTOR ? 'მასწავლებელი' : 'აბიტურიენტი'} (დემო)
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full py-3 rounded-xl text-[14px] font-semibold bg-[#F9F7FD] text-[#211A3A] hover:bg-[#F1EAFF] transition-colors cursor-pointer"
                >
                  გასვლა
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-3 rounded-xl text-[15px] font-semibold bg-[#7138E8] text-white hover:bg-[#5D29CE] transition-colors cursor-pointer"
              >
                შესვლა / რეგისტრაცია
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
