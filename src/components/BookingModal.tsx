import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, X } from 'lucide-react';
import {
  BookingRequest,
  DemoUser,
  TeachingFormat,
  Tutor,
} from '../types/tutor';

interface BookingModalProps {
  tutor: Tutor;
  user: DemoUser | null;
  initialDay?: string;
  initialTime?: string;
  onClose: () => void;
  onSubmitBooking: (booking: BookingRequest) => void;
}

export function BookingModal({
  tutor,
  user,
  initialDay,
  initialTime,
  onClose,
  onSubmitBooking,
}: BookingModalProps) {
  const defaultDay = initialDay || tutor.availableSlots[0]?.day || 'ორშაბათი';
  const defaultTimes =
    tutor.availableSlots.find((s) => s.day === defaultDay)?.times || ['17:00'];
  const defaultTime =
    initialTime && defaultTimes.includes(initialTime) ? initialTime : defaultTimes[0];

  const [selectedDay, setSelectedDay] = useState(defaultDay);
  const [selectedTime, setSelectedTime] = useState(defaultTime);
  const [format, setFormat] = useState<TeachingFormat.IN_PERSON | TeachingFormat.ONLINE>(
    tutor.format === TeachingFormat.ONLINE ? TeachingFormat.ONLINE : TeachingFormat.IN_PERSON
  );
  const [studentName, setStudentName] = useState(user?.name || '');
  const [studentPhone, setStudentPhone] = useState(user?.phone || '');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const dayTimes = tutor.availableSlots.find((s) => s.day === selectedDay)?.times || ['17:00'];

  const handleDayChange = (day: string) => {
    setSelectedDay(day);
    const times = tutor.availableSlots.find((s) => s.day === day)?.times || ['17:00'];
    setSelectedTime(times[0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentName.trim().length < 2) {
      setError('გთხოვ, მიუთითე შენი სახელი.');
      return;
    }
    const cleanPhone = studentPhone.replace(/\s+/g, '');
    if (cleanPhone.length < 7) {
      setError('გთხოვ, მიუთითე სწორი ტელეფონის ნომერი (ნიმუში: 599 00 00 00).');
      return;
    }

    setError('');
    const request: BookingRequest = {
      id: `bk-${Date.now()}`,
      tutorId: tutor.id,
      tutorName: tutor.name,
      tutorSubject: tutor.subject,
      studentName: studentName.trim(),
      studentPhone: studentPhone.trim(),
      preferredDay: selectedDay,
      preferredTime: selectedTime,
      format,
      monthlyPriceGel: tutor.monthlyPriceGel,
      note: note.trim(),
      createdAt: new Date().toLocaleDateString('ka-GE'),
      status: 'მოთხოვნა გაგზავნილია',
    };

    onSubmitBooking(request);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#211A3A]/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-white border border-[#EAE4F5] shadow-2xl overflow-hidden animate-fade-up max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#EAE4F5] flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold text-[#7138E8] mb-0.5">
              სადემონსტრაციო ჯავშანი
            </p>
            <h2 id="booking-title" className="text-[20px] font-bold text-[#211A3A]">
              გაკვეთილის მოთხოვნა — {tutor.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ფანჯრის დახურვა"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[#585074] hover:bg-[#F1EAFF] hover:text-[#211A3A] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#F1EAFF] text-[#7138E8] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-[20px] font-bold text-[#211A3A] mb-2">
              მოთხოვნა შენახულია!
            </h3>
            <p className="text-[14px] text-[#585074] leading-relaxed max-w-sm mx-auto">
              შენი გაკვეთილის მოთხოვნა ({selectedDay}, {selectedTime}) შენახულია
              ბრაუზერში დემო რეჟიმში და შეგიძლია იხილო „რჩეულები“ გვერდზე.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-6 py-3 rounded-xl bg-[#7138E8] text-white text-[14px] font-semibold hover:bg-[#5D29CE] transition-colors cursor-pointer"
            >
              დახურვა
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Format choice */}
            {tutor.format === TeachingFormat.HYBRID && (
              <div>
                <p className="text-[13px] font-semibold text-[#211A3A] mb-2">
                  სწავლების ფორმატი
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFormat(TeachingFormat.IN_PERSON)}
                    className={`py-2.5 px-3 rounded-xl text-[14px] font-semibold border transition-colors cursor-pointer ${
                      format === TeachingFormat.IN_PERSON
                        ? 'bg-[#F1EAFF] border-[#7138E8] text-[#4A1EAA]'
                        : 'bg-white border-[#EAE4F5] text-[#585074]'
                    }`}
                  >
                    ფიზიკური ({tutor.district})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormat(TeachingFormat.ONLINE)}
                    className={`py-2.5 px-3 rounded-xl text-[14px] font-semibold border transition-colors cursor-pointer ${
                      format === TeachingFormat.ONLINE
                        ? 'bg-[#F1EAFF] border-[#7138E8] text-[#4A1EAA]'
                        : 'bg-white border-[#EAE4F5] text-[#585074]'
                    }`}
                  >
                    ონლაინ
                  </button>
                </div>
              </div>
            )}

            {/* Day and Time selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-1.5 text-[13px] font-semibold text-[#211A3A] mb-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#7138E8]" />
                  დღე
                </label>
                <select
                  value={selectedDay}
                  onChange={(e) => handleDayChange(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] font-medium text-[#211A3A] focus:outline-none focus:border-[#7138E8]"
                >
                  {tutor.availableSlots.map((slot) => (
                    <option key={slot.day} value={slot.day}>
                      {slot.day}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="flex items-center gap-1.5 text-[13px] font-semibold text-[#211A3A] mb-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#7138E8]" />
                  საათი
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] font-medium text-[#211A3A] focus:outline-none focus:border-[#7138E8] tabular-nums"
                >
                  {dayTimes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-semibold text-[#211A3A] mb-1.5">
                  სახელი და გვარი
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="მაგ. ანა კვარაცხელია"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] text-[#211A3A] focus:outline-none focus:border-[#7138E8]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-[#211A3A] mb-1.5">
                  ტელეფონი (დემო)
                </label>
                <input
                  type="tel"
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  placeholder="599 00 00 00"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] text-[#211A3A] tabular-nums focus:outline-none focus:border-[#7138E8]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#211A3A] mb-1.5">
                კომენტარი (არასავალდებულო)
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="მაგ. ვემზადები 2027 წლის ეროვნული გამოცდისთვის..."
                className="w-full p-3.5 rounded-xl bg-[#F9F7FD] border border-[#EAE4F5] text-[14px] text-[#211A3A] focus:outline-none focus:border-[#7138E8] resize-none"
              />
            </div>

            {error && (
              <p className="text-[13px] font-medium text-[#B42318] bg-[#FEF3F2] px-3.5 py-2.5 rounded-xl">
                {error}
              </p>
            )}

            <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#F1ECF9]">
              <div className="tabular-nums">
                <p className="text-[12px] text-[#585074]">თვიური ტარიფი</p>
                <p className="text-[18px] font-bold text-[#211A3A]">
                  {tutor.monthlyPriceGel} ₾ / თვეში
                </p>
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#7138E8] text-white text-[14px] font-semibold hover:bg-[#5D29CE] transition-colors cursor-pointer whitespace-nowrap"
              >
                მოთხოვნის გაგზავნა
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
