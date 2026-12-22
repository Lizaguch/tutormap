import { useState } from 'react';
import { GraduationCap, Info, UserRound, X } from 'lucide-react';
import {
  ALL_SUBJECTS,
  DemoUser,
  StoredAccount,
  Subject,
  UserRole,
} from '../types/tutor';

interface AuthModalProps {
  accounts: StoredAccount[];
  onClose: () => void;
  onLogin: (user: DemoUser) => void;
  onRegister: (account: StoredAccount) => void;
  onContinueAsGuest: () => void;
}

export function AuthModal({
  accounts,
  onClose,
  onLogin,
  onRegister,
  onContinueAsGuest,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [role, setRole] = useState<UserRole.STUDENT | UserRole.TUTOR>(UserRole.STUDENT);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState<Subject>(Subject.MATH);
  const [city, setCity] = useState('თბილისი');
  const [district, setDistrict] = useState('');
  const [monthlyPriceGel, setMonthlyPriceGel] = useState(160);
  const [error, setError] = useState('');

  const emailValid = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!emailValid(email)) {
      setError('გთხოვ, შეიყვანე სწორი ელ-ფოსტის მისამართი.');
      return;
    }

    if (password.length < 6) {
      setError('პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს.');
      return;
    }

    if (mode === 'login') {
      const match = accounts.find(
        (acc) => acc.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (!match || match.passwordHashDemo !== password) {
        setError('არასწორი ელ-ფოსტა ან პაროლი. სცადე ქვემოთ მოცემული დემო ანგარიში.');
        return;
      }
      const { passwordHashDemo: _ignored, ...safeUser } = match;
      void _ignored;
      onLogin(safeUser);
      onClose();
      return;
    }

    // Registration validation
    if (name.trim().length < 2) {
      setError('გთხოვ, მიუთითე სახელი და გვარი.');
      return;
    }
    if (password !== confirmPassword) {
      setError('პაროლები არ ემთხვევა ერთმანეთს.');
      return;
    }
    if (accounts.some((acc) => acc.email.toLowerCase() === email.trim().toLowerCase())) {
      setError('ამ ელ-ფოსტით ანგარიში უკვე არსებობს.');
      return;
    }
    if (role === UserRole.TUTOR && district.trim().length < 2) {
      setError('გთხოვ, მიუთითე შენი უბანი (მაგ. ვაკე ან ონლაინ).');
      return;
    }

    const newAccount: StoredAccount = {
      id: `demo-acc-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role,
      phone: phone.trim() || undefined,
      passwordHashDemo: password,
      ...(role === UserRole.TUTOR
        ? {
            subject,
            city,
            district: district.trim(),
            monthlyPriceGel,
          }
        : {}),
    };

    onRegister(newAccount);
    onClose();
  };

  const quickLogin = (targetRole: UserRole.STUDENT | UserRole.TUTOR) => {
    const match = accounts.find((acc) => acc.role === targetRole);
    if (match) {
      const { passwordHashDemo: _ignored, ...safeUser } = match;
      void _ignored;
      onLogin(safeUser);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#211A3A]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white border border-[#EAE4F5] shadow-2xl overflow-hidden animate-fade-up max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#EAE4F5] flex items-center justify-between gap-4">
          <h2 id="auth-title" className="text-[20px] font-bold text-[#211A3A]">
            {mode === 'login' ? 'ანგარიშში შესვლა' : 'რეგისტრაცია TutorMap-ზე'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="დახურვა"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[#585074] hover:bg-[#F1EAFF] hover:text-[#211A3A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Clear Demo Separation Notice */}
          <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#F1EAFF] text-[#4A1EAA] text-[12.5px] leading-relaxed">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              სადემონსტრაციო რეჟიმი: რეალურ მონაცემთა ბაზასთან კავშირი არ არის.
              მონაცემები ინახება მხოლოდ შენს ბრაუზერში (localStorage).
            </span>
          </div>

          {/* Login / Register Mode Switch */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5]">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2 rounded-lg text-[14px] font-semibold transition-colors cursor-pointer ${
                mode === 'login' ? 'bg-white text-[#211A3A] shadow-sm' : 'text-[#585074]'
              }`}
            >
              შესვლა
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`py-2 rounded-lg text-[14px] font-semibold transition-colors cursor-pointer ${
                mode === 'register' ? 'bg-white text-[#211A3A] shadow-sm' : 'text-[#585074]'
              }`}
            >
              რეგისტრაცია
            </button>
          </div>

          {/* Account Type Selector (shown in register mode) */}
          {mode === 'register' && (
            <div>
              <p className="text-[13px] font-semibold text-[#211A3A] mb-2">
                აირჩიე ანგარიშის ტიპი
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRole(UserRole.STUDENT)}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-[13px] font-semibold border transition-colors cursor-pointer ${
                    role === UserRole.STUDENT
                      ? 'bg-[#F1EAFF] border-[#7138E8] text-[#4A1EAA]'
                      : 'bg-white border-[#EAE4F5] text-[#585074]'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>აბიტურიენტი</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole(UserRole.TUTOR)}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-[13px] font-semibold border transition-colors cursor-pointer ${
                    role === UserRole.TUTOR
                      ? 'bg-[#F1EAFF] border-[#7138E8] text-[#4A1EAA]'
                      : 'bg-white border-[#EAE4F5] text-[#585074]'
                  }`}
                >
                  <UserRound className="w-4 h-4" />
                  <span>მასწავლებელი</span>
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
            {mode === 'register' && (
              <div>
                <label className="block text-[13px] font-semibold text-[#211A3A] mb-1">
                  სახელი და გვარი
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="მაგ. ნინო გოგოლაძე"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] text-[#211A3A] focus:outline-none focus:border-[#7138E8]"
                />
              </div>
            )}

            <div>
              <label className="block text-[13px] font-semibold text-[#211A3A] mb-1">
                ელ-ფოსტა
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.ge"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] text-[#211A3A] focus:outline-none focus:border-[#7138E8]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#211A3A] mb-1">
                პაროლი
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="მინიმუმ 6 სიმბოლო"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] text-[#211A3A] focus:outline-none focus:border-[#7138E8]"
              />
            </div>

            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-[13px] font-semibold text-[#211A3A] mb-1">
                    გაიმეორე პაროლი
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="გაიმეორე პაროლი"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] text-[#211A3A] focus:outline-none focus:border-[#7138E8]"
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-semibold text-[#211A3A] mb-1">
                    ტელეფონი (არასავალდებულო)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="599 00 00 00"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] text-[#211A3A] tabular-nums focus:outline-none focus:border-[#7138E8]"
                  />
                </div>

                {role === UserRole.TUTOR && (
                  <div className="pt-2 space-y-3 border-t border-[#F1ECF9]">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[13px] font-semibold text-[#211A3A] mb-1">
                          საგანი
                        </label>
                        <select
                          value={subject}
                          onChange={(e) => setSubject(e.target.value as Subject)}
                          className="w-full h-10 px-3 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[13px] font-medium text-[#211A3A]"
                        >
                          {ALL_SUBJECTS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[13px] font-semibold text-[#211A3A] mb-1">
                          ფასი (₾ / თვეში)
                        </label>
                        <select
                          value={monthlyPriceGel}
                          onChange={(e) => setMonthlyPriceGel(Number(e.target.value))}
                          className="w-full h-10 px-3 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[13px] tabular-nums text-[#211A3A]"
                        >
                          {[130, 150, 160, 180, 200].map((rate) => (
                            <option key={rate} value={rate}>
                              {rate} ₾ / თვეში
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[13px] font-semibold text-[#211A3A] mb-1">
                          ქალაქი
                        </label>
                        <select
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full h-10 px-3 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[13px] font-medium text-[#211A3A]"
                        >
                          <option value="თბილისი">თბილისი</option>
                          <option value="ბათუმი">ბათუმი</option>
                          <option value="ქუთაისი">ქუთაისი</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[13px] font-semibold text-[#211A3A] mb-1">
                          უბანი
                        </label>
                        <input
                          type="text"
                          value={district}
                          onChange={(e) => setDistrict(e.target.value)}
                          placeholder="მაგ. ვაკე"
                          className="w-full h-10 px-3 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[13px] text-[#211A3A]"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {error && (
              <p className="text-[13px] font-medium text-[#B42318] bg-[#FEF3F2] px-3.5 py-2.5 rounded-xl">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#7138E8] text-white text-[14px] font-semibold hover:bg-[#5D29CE] transition-colors cursor-pointer"
            >
              {mode === 'login' ? 'შესვლა' : 'ანგარიშის შექმნა (დემო)'}
            </button>
          </form>

          {/* Quick Demo Account Buttons */}
          {mode === 'login' && (
            <div className="pt-4 border-t border-[#F1ECF9] space-y-2.5">
              <p className="text-[12px] font-medium text-[#585074]">
                სწრაფი დემო შესვლა:
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => quickLogin(UserRole.STUDENT)}
                  className="py-2.5 px-3 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[13px] font-semibold text-[#211A3A] hover:border-[#7138E8] transition-colors cursor-pointer"
                >
                  აბიტურიენტი
                </button>
                <button
                  type="button"
                  onClick={() => quickLogin(UserRole.TUTOR)}
                  className="py-2.5 px-3 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[13px] font-semibold text-[#211A3A] hover:border-[#7138E8] transition-colors cursor-pointer"
                >
                  მასწავლებელი
                </button>
              </div>
              <p className="text-[11px] text-[#847BA0] tabular-nums">
                ტესტ-მონაცემები: student@tutormap.ge / demo123 · tutor@tutormap.ge / demo123
              </p>
            </div>
          )}

          {/* Guest Mode Button */}
          <button
            type="button"
            onClick={() => {
              onContinueAsGuest();
              onClose();
            }}
            className="w-full py-2.5 rounded-xl text-[13px] font-semibold text-[#585074] hover:bg-[#F9F7FD] hover:text-[#211A3A] transition-colors cursor-pointer"
          >
            სტუმრად გაგრძელება (რეგისტრაციის გარეშე)
          </button>
        </div>
      </div>
    </div>
  );
}
