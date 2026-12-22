import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Gamepad2,
  RotateCcw,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { ALL_SUBJECTS, Subject } from '../types/tutor';

interface QuizQuestion {
  id: string;
  subject: Subject;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'geo-1',
    subject: Subject.GEORGIAN,
    question: 'ვინ არის პოემის „ვეფხისტყაოსანი“ ავტორი?',
    options: ['იაკობ ცურტაველი', 'შოთა რუსთაველი', 'გურამიშვილი', 'ნიკოლოზ ბარათაშვილი'],
    correctIndex: 1,
    explanation: '„ვეფხისტყაოსანი“ XII საუკუნეში შოთა რუსთაველმა დაწერა.',
  },
  {
    id: 'geo-2',
    subject: Subject.GEORGIAN,
    question: 'რომელი ფორმაა სწორი სალიტერატურო ქართულის მიხედვით?',
    options: ['ბევრი ბავშვები', 'ბევრი ბავშვი', 'ბევრნი ბავშვი', 'ყველა ბავშვები'],
    correctIndex: 1,
    explanation: 'რაოდენობის აღმნიშვნელ სიტყვებთან (ბევრი, რამდენიმე) არსებითი სახელი მხოლობითში დგას.',
  },
  {
    id: 'math-1',
    subject: Subject.MATH,
    question: 'თუ 3x − 5 = 16, რას უდრის x?',
    options: ['5', '6', '7', '8'],
    correctIndex: 2,
    explanation: '3x = 16 + 5 = 21, საიდანაც x = 21 ÷ 3 = 7.',
  },
  {
    id: 'math-2',
    subject: Subject.MATH,
    question: 'რას უდრის სამკუთხედის შიდა კუთხეების ჯამი?',
    options: ['90°', '180°', '270°', '360°'],
    correctIndex: 1,
    explanation: 'ევკლიდურ სიბრტყეზე ნებისმიერი სამკუთხედის შიდა კუთხეების ჯამი 180°-ია.',
  },
  {
    id: 'eng-1',
    subject: Subject.ENGLISH,
    question: 'Choose the correct form: „She ____ to Tbilisi yesterday.“',
    options: ['go', 'goes', 'went', 'gone'],
    correctIndex: 2,
    explanation: '„yesterday“ მიუთითებს წარსულ დროზე (Past Simple), ამიტომ სწორი ფორმაა went.',
  },
  {
    id: 'eng-2',
    subject: Subject.ENGLISH,
    question: 'რომელი სიტყვა არის „reliable“-ის სინონიმი?',
    options: ['Careless', 'Trustworthy', 'Temporary', 'Uncertain'],
    correctIndex: 1,
    explanation: 'reliable და trustworthy ორივე ნიშნავს „სანდოს“.',
  },
  {
    id: 'hist-1',
    subject: Subject.HISTORY,
    question: 'რომელ წელს გაიმართა დიდგორის ბრძოლა?',
    options: ['1089 წ.', '1121 წ.', '1184 წ.', '1226 წ.'],
    correctIndex: 1,
    explanation: 'დიდგორის ბრძოლა 1121 წლის 12 აგვისტოს დავით აღმაშენებლის გამარჯვებით დასრულდა.',
  },
  {
    id: 'hist-2',
    subject: Subject.HISTORY,
    question: 'ვინ დააარსა საქართველოს დედაქალაქი თბილისი გადმოცემის მიხედვით?',
    options: ['ფარნავაზ I', 'ვახტანგ გორგასალი', 'თამარ მეფე', 'ერეკლე II'],
    correctIndex: 1,
    explanation: 'ქართული წყაროების მიხედვით თბილისის დაარსება ვახტანგ გორგასლის სახელს უკავშირდება.',
  },
  {
    id: 'bio-1',
    subject: Subject.BIOLOGY,
    question: 'რომელი ორგანოიდია უჯრედის ძირითადი ენერგიის (ატფ) წყარო?',
    options: ['რიბოსომა', 'მიტოქონდრია', 'ლიზოსომა', 'ბირთვაკი'],
    correctIndex: 1,
    explanation: 'მიტოქონდრიაში მიმდინარეობს უჯრედული სუნთქვა და სინთეზდება ატფ.',
  },
  {
    id: 'bio-2',
    subject: Subject.BIOLOGY,
    question: 'რომელ პროცესში წარმოქმნიან მცენარეები გლუკოზასა და ჟანგბადს?',
    options: ['ფოტოსინთეზი', 'დიფუზია', 'ოსმოსი', 'მეიოზი'],
    correctIndex: 0,
    explanation: 'ფოტოსინთეზის დროს მზის ენერგიის ხარჯზე წარმოიქმნება გლუკოზა და თავისუფლდება ჟანგბადი.',
  },
];

const HIGH_SCORE_KEY = 'tutormap_quiz_high_score_v1';

function readHighScore(): number {
  try {
    const val = Number(localStorage.getItem(HIGH_SCORE_KEY) || '0');
    return Number.isFinite(val) ? val : 0;
  } catch {
    return 0;
  }
}

function saveHighScore(score: number): void {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, String(score));
  } catch {
    // Ignore storage errors
  }
}

interface QuizGameModalProps {
  onClose: () => void;
  onFindTutors: (subject: Subject | 'all') => void;
}

export function QuizGameModal({ onClose, onFindTutors }: QuizGameModalProps) {
  const [selectedSubject, setSelectedSubject] = useState<Subject | 'all'>('all');
  const [stage, setStage] = useState<'intro' | 'playing' | 'result'>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [missedSubjects, setMissedSubjects] = useState<Subject[]>([]);
  const [highScore, setHighScore] = useState<number>(() => readHighScore());

  const deck = useMemo(() => {
    if (selectedSubject === 'all') {
      // Pick 1 question from each of the 5 subjects for a balanced 5-question round
      return ALL_SUBJECTS.map((subj) =>
        QUIZ_QUESTIONS.find((q) => q.subject === subj)
      ).filter((q): q is QuizQuestion => Boolean(q));
    }
    return QUIZ_QUESTIONS.filter((q) => q.subject === selectedSubject);
  }, [selectedSubject]);

  const activeQuestion = deck[currentIndex];
  const answered = selectedOption !== null;

  const startRound = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setMissedSubjects([]);
    setStage('playing');
  };

  const handleChoose = (optionIndex: number) => {
    if (answered || !activeQuestion) return;
    setSelectedOption(optionIndex);
    if (optionIndex === activeQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    } else {
      setMissedSubjects((prev) => [...prev, activeQuestion.subject]);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < deck.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      return;
    }

    if (score > highScore) {
      setHighScore(score);
      saveHighScore(score);
    }
    setStage('result');
  };

  const recommendedSubject: Subject | 'all' =
    selectedSubject !== 'all'
      ? selectedSubject
      : missedSubjects.length > 0
      ? missedSubjects[0]
      : 'all';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#211A3A]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-game-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-white border border-[#EAE4F5] shadow-2xl overflow-hidden animate-fade-up max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#EAE4F5] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#F1EAFF] text-[#7138E8] flex items-center justify-center shrink-0">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div>
              <h2 id="quiz-game-title" className="text-[18px] font-bold text-[#211A3A]">
                აბიტურიენტის მინი-ქვიზი
              </h2>
              <p className="text-[12px] text-[#585074] tabular-nums">
                საუკეთესო შედეგი: {highScore} ქულა
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="დახურვა"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[#585074] hover:bg-[#F1EAFF] hover:text-[#211A3A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {stage === 'intro' && (
            <div className="space-y-6">
              <div>
                <p className="text-[15px] leading-relaxed text-[#585074]">
                  შეამოწმე ცოდნა ეროვნული გამოცდების საგნებში. აირჩიე ყველა საგანი
                  (5 შეკითხვა) ან კონკრეტული საგანი სწრაფი ვარჯიშისთვის.
                </p>
              </div>

              <div>
                <p className="text-[13px] font-semibold text-[#211A3A] mb-2.5">
                  აირჩიე რეჟიმი
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedSubject('all')}
                    className={`px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer ${
                      selectedSubject === 'all'
                        ? 'bg-[#211A3A] text-white'
                        : 'bg-[#F9F7FD] text-[#585074] border border-[#EAE4F5] hover:border-[#C9B3FA]'
                    }`}
                  >
                    ყველა საგანი (5)
                  </button>
                  {ALL_SUBJECTS.map((subj) => (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => setSelectedSubject(subj)}
                      className={`px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer ${
                        selectedSubject === subj
                          ? 'bg-[#7138E8] text-white'
                          : 'bg-[#F9F7FD] text-[#585074] border border-[#EAE4F5] hover:border-[#C9B3FA]'
                      }`}
                    >
                      {subj}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={startRound}
                className="w-full py-3.5 rounded-xl bg-[#7138E8] text-white text-[15px] font-semibold hover:bg-[#5D29CE] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>თამაშის დაწყება</span>
              </button>
            </div>
          )}

          {stage === 'playing' && activeQuestion && (
            <div className="space-y-5">
              {/* Progress */}
              <div>
                <div className="flex items-center justify-between text-[13px] mb-2">
                  <span className="font-semibold text-[#7138E8]">
                    {activeQuestion.subject}
                  </span>
                  <span className="text-[#585074] tabular-nums">
                    შეკითხვა {currentIndex + 1} / {deck.length} · ქულა: {score}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#F1EAFF] overflow-hidden">
                  <div
                    className="h-full bg-[#7138E8] transition-all duration-300"
                    style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }}
                  />
                </div>
              </div>

              <h3 className="text-[19px] sm:text-[21px] font-bold text-[#211A3A] leading-snug">
                {activeQuestion.question}
              </h3>

              <div className="space-y-2.5">
                {activeQuestion.options.map((option, idx) => {
                  const isCorrect = idx === activeQuestion.correctIndex;
                  const isPicked = idx === selectedOption;

                  let classes =
                    'bg-[#F9F7FD] border-[#EAE4F5] text-[#211A3A] hover:border-[#7138E8] hover:bg-[#F1EAFF]';
                  if (answered) {
                    if (isCorrect) {
                      classes = 'bg-[#ECFDF3] border-[#12B76A] text-[#067647]';
                    } else if (isPicked && !isCorrect) {
                      classes = 'bg-[#FEF3F2] border-[#F04438] text-[#B42318]';
                    } else {
                      classes = 'bg-[#F9F7FD] border-[#EAE4F5] text-[#847BA0] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={answered}
                      onClick={() => handleChoose(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-[15px] font-medium transition-colors flex items-center justify-between gap-3 ${classes} ${
                        answered ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span>{option}</span>
                      {answered && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-[#12B76A] shrink-0" />
                      )}
                      {answered && isPicked && !isCorrect && (
                        <XCircle className="w-5 h-5 text-[#F04438] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="p-4 rounded-2xl bg-[#F1EAFF] text-[14px] text-[#211A3A] leading-relaxed">
                  {activeQuestion.explanation}
                </div>
              )}

              {answered && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full py-3.5 rounded-xl bg-[#7138E8] text-white text-[15px] font-semibold hover:bg-[#5D29CE] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>
                    {currentIndex + 1 < deck.length ? 'შემდეგი შეკითხვა' : 'შედეგის ნახვა'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

          {stage === 'result' && (
            <div className="text-center space-y-5 py-2">
              <div className="w-16 h-16 rounded-2xl bg-[#F1EAFF] text-[#7138E8] flex items-center justify-center mx-auto">
                <Trophy className="w-8 h-8" />
              </div>

              <div>
                <p className="text-[13px] font-semibold text-[#7138E8]">
                  რაუნდი დასრულდა
                </p>
                <h3 className="text-[28px] font-bold text-[#211A3A] tabular-nums mt-1">
                  {score} / {deck.length} სწორი პასუხი
                </h3>
                <p className="text-[14px] text-[#585074] mt-2 max-w-sm mx-auto leading-relaxed">
                  {score === deck.length
                    ? 'შესანიშნავი შედეგია! მზად ხარ უმაღლესი ქულებისთვის.'
                    : recommendedSubject !== 'all'
                    ? `კარგი მცდელობაა! შეგიძლია გაიუმჯობესო შედეგი საგანში: ${recommendedSubject}.`
                    : 'კარგი მცდელობაა! ივარჯიშე რეგულარულად და ნახე რეპეტიტორები.'}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={startRound}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#F1EAFF] text-[#4A1EAA] text-[14px] font-semibold hover:bg-[#E4D5FF] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>თავიდან თამაში</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onFindTutors(recommendedSubject);
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#7138E8] text-white text-[14px] font-semibold hover:bg-[#5D29CE] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>
                    {recommendedSubject !== 'all'
                      ? `${recommendedSubject} — რეპეტიტორები`
                      : 'რეპეტიტორის მოძებნა'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
