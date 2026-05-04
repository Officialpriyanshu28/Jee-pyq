import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, ChevronRight, Timer, AlertCircle, 
  Send, Flag, BookOpen, User, CheckCircle2, 
  Maximize2, Minimize2 
} from 'lucide-react';
import { Question, UserProfile, QuestionType, Attempt, AttemptResponse } from '../types';

interface TestEngineProps {
  testId: string;
  user: UserProfile;
  onFinish: (attempt: Attempt) => void;
}

export default function TestEngine({ testId, user, onFinish }: TestEngineProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, AttemptResponse>>({});
  const [timeLeft, setTimeLeft] = useState(180 * 60); // 3 hours in seconds
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    // Initial fetch of questions for the test
    const loadQuestions = async () => {
      try {
        const res = await fetch(`/api/questions?testId=${testId}`);
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setQuestions(data);
        } else {
          setQuestions(generateMockQuestions());
        }
      } catch (err) {
        setQuestions(generateMockQuestions());
      } finally {
        setLoading(false);
      }
    };
    loadQuestions();
  }, [testId]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleOptionSelect = (qId: string, option: string) => {
    setResponses(prev => ({
      ...prev,
      [qId]: {
        ...prev[qId],
        questionId: qId,
        selectedAnswer: option,
        attemptId: 'temp',
        timeTaken: (prev[qId]?.timeTaken || 0) + 1, // Simple tracking
        isCorrect: false, // Will be calculated on submit
        markedForReview: prev[qId]?.markedForReview || false
      }
    }));
  };

  const toggleMarkForReview = (qId: string) => {
    setResponses(prev => ({
      ...prev,
      [qId]: {
        ...prev[qId],
        questionId: qId,
        markedForReview: !prev[qId]?.markedForReview
      }
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    // Logic to calculate score and submit
    let correct = 0;
    let wrong = 0;
    questions.forEach(q => {
      const resp = responses[q.id];
      if (resp?.selectedAnswer) {
        if (resp.selectedAnswer === q.correctAnswer) correct++;
        else wrong++;
      }
    });

    const attempt: Attempt & { answers?: Record<string, string>; questions?: any[] } = {
      attemptId: `att-${Date.now()}`,
      uid: user.uid,
      testId,
      score: (correct * 4) - (wrong * 1),
      accuracy: Math.round((correct / (correct + wrong || 1)) * 100),
      timeTaken: (180 * 60) - timeLeft,
      correctCount: correct,
      wrongCount: wrong,
      unattemptedCount: questions.length - (correct + wrong),
      createdAt: new Date().toISOString(),
      answers: Object.entries(responses).reduce((acc: any, [qid, resp]) => {
          if (resp?.selectedAnswer) acc[qid] = resp.selectedAnswer;
          return acc;
      }, {}),
      questions: questions.map(q => ({ id: q.id, chapter: q.chapter, correctAnswer: q.correctAnswer }))
    };

    onFinish(attempt);
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center bg-white"><div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div>;

  const currentQuestion = questions[currentIndex];

  return (
    <div className="h-screen flex flex-col bg-white overflow-hidden text-[#1A1A1A]">
      {/* Test Header */}
      <header className="h-20 border-b px-10 flex items-center justify-between bg-white shadow-sm z-10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
            <BookOpen size={20} />
          </div>
          <div>
            <h2 className="font-display font-black tracking-tight text-lg leading-tight uppercase tracking-[0.05em]">JEE Main Mock #1</h2>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">NTA Examination Protocol</p>
          </div>
        </div>
        
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Time Remaining</p>
              <p className={`font-mono font-black text-xl ${timeLeft < 600 ? 'text-red-500 animate-pulse' : 'text-[#0A0A0A]'}`}>{formatTime(timeLeft)}</p>
            </div>
             <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 ${timeLeft < 600 ? 'bg-red-50 border-red-200 text-red-500' : 'bg-gray-50 border-gray-100 text-gray-400'}`}>
               <Timer size={24} />
             </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={toggleFullscreen} className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 rounded-2xl transition-colors border border-gray-100 shadow-sm">
              {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
            </button>
            <button onClick={handleSubmit} className="bg-red-600 text-white px-8 py-3.5 rounded-[20px] font-black uppercase tracking-widest text-xs flex items-center gap-3 hover:bg-red-700 transition-all shadow-xl shadow-red-200 active:scale-95">
               Submit Final Test <Send size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Question Area */}
        <div className="flex-1 flex flex-col p-12 bg-[#FDFDFD] overflow-y-auto">
          <div className="max-w-4xl mx-auto w-full space-y-12">
            <div className="flex items-center justify-between">
              <span className="px-4 py-1.5 rounded-xl bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-[0.2em]">
                Section: {currentQuestion.subject}
              </span>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Question {currentIndex + 1} of {questions.length}</span>
            </div>

            <div className="space-y-10">
              <p className="text-3xl font-medium font-display leading-[1.6] text-[#0A0A0A]">{currentQuestion.questionText || (currentQuestion as any).text}</p>
              
              <div className="grid grid-cols-1 gap-5">
                {['A', 'B', 'C', 'D'].map((label, idx) => (
                  <button 
                    key={label}
                    onClick={() => handleOptionSelect(currentQuestion.id, label)}
                    className={`
                      p-8 rounded-[40px] text-left flex items-center gap-6 border-2 transition-all active:scale-[0.99]
                      ${responses[currentQuestion.id]?.selectedAnswer === label 
                        ? 'bg-white border-blue-600 shadow-2xl shadow-blue-100 text-blue-900 border-b-8' 
                        : 'bg-white border-gray-100 hover:border-blue-200'}
                    `}
                  >
                    <span className={`
                      w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl transition-all
                      ${responses[currentQuestion.id]?.selectedAnswer === label ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-gray-50 text-gray-400 border border-gray-100'}
                    `}>{label}</span>
                    <span className="font-bold text-xl">{currentQuestion.options?.[idx]}</span>
                  </button>
                ) )}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-16 border-t border-gray-100 mt-20">
              <button 
                onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="flex items-center gap-3 px-10 py-5 rounded-[24px] font-black uppercase tracking-widest text-xs text-gray-400 hover:text-[#0A0A0A] hover:bg-gray-50 transition-all disabled:opacity-30 active:scale-95"
              >
                <ChevronLeft size={20} /> Back
              </button>
              
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => toggleMarkForReview(currentQuestion.id)}
                  className={`px-10 py-5 rounded-[24px] font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-all active:scale-95 ${responses[currentQuestion.id]?.markedForReview ? 'bg-amber-100 text-amber-700 shadow-lg shadow-amber-100' : 'bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-600'}`}
                >
                  <Flag size={20} /> {responses[currentQuestion.id]?.markedForReview ? 'Marked for Review' : 'Mark for Review'}
                </button>
                <button 
                  onClick={() => setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))}
                  className="bg-[#0A0A0A] text-white px-12 py-5 rounded-[24px] font-black uppercase tracking-widest text-xs flex items-center gap-3 hover:bg-blue-600 transition-all shadow-2xl shadow-black/10 active:scale-95"
                >
                  Save & Next <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Palette Sidebar */}
        <div className={`w-[400px] bg-white border-l border-gray-100 flex flex-col transition-all duration-500 ${isSidebarOpen ? '' : 'w-0 opacity-0 overflow-hidden'}`}>
          <div className="p-10 space-y-12 flex-1 overflow-y-auto">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-[32px]">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center overflow-hidden">
                {user.photoURL ? <img src={user.photoURL} alt="p" className="w-full h-full object-cover" /> : <User className="text-blue-600" size={24} />}
              </div>
              <div className="min-w-0">
                <p className="font-black text-[#0A0A0A] text-sm leading-tight truncate">{user.displayName}</p>
                <p className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">{user.uid.slice(0, 12)}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <PaletteStat color="bg-green-500" label="Answered" count={Object.values(responses).filter((r: any) => r.selectedAnswer).length} />
               <PaletteStat color="bg-amber-500" label="For Review" count={Object.values(responses).filter((r: any) => r.markedForReview).length} />
               <PaletteStat color="bg-gray-200" label="Visited" count={Object.keys(responses).length} />
               <PaletteStat color="bg-blue-600" label="Total" count={questions.length} />
            </div>

            <div className="space-y-6">
               <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-400 pl-2">Question Palette</h4>
               <div className="grid grid-cols-5 gap-3">
                 {questions.map((q, i) => {
                   let statusClass = 'bg-white text-gray-400 border-gray-100 hover:border-blue-200 hover:text-blue-600';
                   if (currentIndex === i) statusClass = 'bg-blue-600 text-white border-blue-600 shadow-xl shadow-blue-100 ring-8 ring-blue-50';
                   else if (responses[q.id]?.markedForReview) statusClass = 'bg-amber-500 text-white border-amber-500 shadow-lg shadow-amber-100';
                   else if (responses[q.id]?.selectedAnswer) statusClass = 'bg-green-500 text-white border-green-500 shadow-lg shadow-green-100';
                   
                   return (
                     <motion.button 
                      key={q.id}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setCurrentIndex(i)}
                      className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center font-black text-sm transition-all ${statusClass}`}
                     >
                       {i + 1}
                     </motion.button>
                   );
                 })}
               </div>
            </div>
          </div>
          
          <div className="p-10 border-t border-gray-50 bg-white">
            <div className="space-y-6">
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                <span>Coverage %</span>
                <span className="text-blue-600">{Math.round((Object.keys(responses).length / questions.length) * 100)}%</span>
              </div>
              <div className="h-3 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(Object.keys(responses).length / questions.length) * 100}%` }}
                  className="h-full bg-blue-600 transition-all duration-1000" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PaletteStat({ color, label, count }: { color: string, label: string, count: number }) {
  return (
     <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-[24px] border border-gray-100">
       <div className={`w-10 h-10 ${color} rounded-xl shadow-lg flex items-center justify-center text-white font-black text-sm shadow-sm`}>{count}</div>
       <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest leading-tight">{label}</p>
     </div>
  )
}


function LegendItem({ color, label, count }: { color: string, label: string, count: number }) {
  return (
     <div className="text-center">
       <div className={`w-8 h-8 ${color} rounded-lg flex items-center justify-center text-white font-bold mx-auto mb-1 text-xs`}>{count}</div>
       <p className="text-[9px] font-bold text-gray-400 uppercase leading-tight">{label}</p>
     </div>
  )
}

function generateMockQuestions(): Question[] {
  return [
    {
      id: 'q1',
      subject: 'physics',
      examType: 'jee_main',
      year: 2024,
      chapter: 'Electrostatics',
      topic: 'Coulomb Law',
      difficulty: 'medium',
      questionType: QuestionType.SINGLE_CORRECT,
      questionText: 'Two identical small conducting spheres having unequal positive charges q1 and q2 are separated by a distance r. If they are now made to touch each other and then separated by the same distance, the force between them will be:',
      options: ['Greater than before', 'Less than before', 'Equal to before', 'Zero'],
      correctAnswer: 'A',
      solution: 'When touched, the total charge divides equally. According to Cauchy-Schwarz (q1+q2)^2 / 4 >= q1*q2.',
      marks: 4,
      negativeMarks: 1,
      tags: ['electrostatics', 'charges'],
      isPYQ: true,
      createdAt: new Date().toISOString()
    },
    {
      id: 'q2',
      subject: 'chemistry',
      examType: 'jee_main',
      year: 2024,
      chapter: 'Periodic Table',
      topic: 'Atomic Radius',
      difficulty: 'easy',
      questionType: QuestionType.SINGLE_CORRECT,
      questionText: 'The correct order of atomic radii of the following elements is:',
      options: ['Li > Be > B > C', 'C > B > Be > Li', 'Li < Be < B < C', 'Be < Li < B < C'],
      correctAnswer: 'A',
      solution: 'Atomic radius decreases across a period due to increase in effective nuclear charge.',
      marks: 4,
      negativeMarks: 1,
      tags: ['periodic-table', 'trends'],
      isPYQ: true,
      createdAt: new Date().toISOString()
    }
  ];
}
