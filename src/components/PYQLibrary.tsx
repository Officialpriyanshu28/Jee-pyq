import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Filter, ChevronDown, Bookmark, Share2, 
  Lightbulb, CheckCircle2, XCircle, Info, Send, 
  Clock, Hash, ArrowRight, Zap, Target, BookOpen
} from 'lucide-react';
import { Question, QuestionType } from '../types';

export default function PYQLibrary({ user, onStartTest }: { user?: any, onStartTest?: (testId: string) => void }) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [testCount, setTestCount] = useState<number>(30);
  const [advancedFilters, setAdvancedFilters] = useState({
     avoidHistory: true,
     focusWeakTopics: false
  });
  const [filters, setFilters] = useState({
    subject: '',
    year: '',
    chapter: '',
    difficulty: ''
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchQuestions();
  }, [filters]);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams(filters);
      const res = await fetch(`/api/questions?${params.toString()}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setQuestions(data);
      } else {
        console.error("Failed to fetch questions:", data);
        setQuestions([]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateTest = async () => {
    setIsGenerating(true);
    try {
      let pastAttempts: any[] = [];
      if (user?.uid && (advancedFilters.avoidHistory || advancedFilters.focusWeakTopics)) {
         try {
           const { collection, query, where, getDocs } = await import('firebase/firestore');
           const { db } = await import('../lib/firebase');
           const attemptsSnap = await getDocs(query(collection(db, "attempts"), where("uid", "==", user?.uid)));
           pastAttempts = attemptsSnap.docs.map(d => d.data());
         } catch(e) {
           console.error("Failed to fetch past attempts", e);
         }
      }

      const payload = { 
         ...filters, 
         count: testCount,
         uid: user?.uid,
         avoidHistory: advancedFilters.avoidHistory,
         weakTopicsMode: advancedFilters.focusWeakTopics,
         pastAttempts
      };

      const res = await fetch('/api/tests/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      const testData = await res.json();
      if (testData.id && onStartTest) {
        onStartTest(testData.id);
      } else if (testData.error) {
        alert(testData.error);
      }
    } catch (error) {
      console.error(error);
      alert('Failed to generate test. Make sure you have questions for these filters.');
    } finally {
      setIsGenerating(false);
    }
  };

  const filteredQuestions = questions.filter(q => {
    const text = q.questionText || (q as any).text || '';
    const safeSearchQuery = (searchQuery || '').toLowerCase();
    const safeText = String(text).toLowerCase();
    const safeChapter = typeof q.chapter === 'string' ? q.chapter.toLowerCase() : '';
    
    return safeText.includes(safeSearchQuery) || safeChapter.includes(safeSearchQuery);
  });

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div>
          <div className="flex items-center gap-3 text-blue-600 font-black tracking-[0.2em] text-[10px] uppercase mb-4">
            <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center">
              <BookOpen size={12} />
            </div>
            JEE Question Engine
          </div>
          <h1 className="text-5xl font-display font-black tracking-tight text-[#0A0A0A] mb-3">PYQ Library</h1>
          <p className="text-gray-500 font-medium max-w-xl">Practice over 15,000 official NTA previous year questions with AI-guided solutions and performance tracking.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search concepts, chapters..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-14 pr-8 py-5 bg-white border border-gray-100 rounded-[24px] w-full lg:w-[450px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] focus:shadow-[0_20px_40px_rgb(0,0,0,0.06)] focus:border-blue-100 outline-none transition-all font-medium"
            />
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="flex flex-col gap-4 p-6 bg-white rounded-[32px] border border-gray-100 shadow-sm">
        <div className="flex flex-wrap gap-4 items-center">
          <FilterSelect 
            label="Subject" 
            value={filters.subject} 
            options={['physics', 'chemistry', 'maths']} 
            onChange={(v) => setFilters({...filters, subject: v})} 
          />
          <FilterSelect 
            label="Year" 
            value={filters.year} 
            options={['2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015']} 
            onChange={(v) => setFilters({...filters, year: v})} 
          />
          <FilterSelect 
            label="Difficulty" 
            value={filters.difficulty} 
            options={['easy', 'medium', 'hard']} 
            onChange={(v) => setFilters({...filters, difficulty: v})} 
          />
          <div className="flex flex-col gap-1.5 min-w-[70px]">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Questions</span>
            <input 
               type="number" min="1" max="100" value={testCount} onChange={e => setTestCount(Number(e.target.value))}
               className="bg-gray-50 border border-gray-100 p-2.5 rounded-xl font-bold text-sm outline-none focus:ring-2 focus:ring-blue-100 w-24"
            />
          </div>
          <div className="ml-auto flex items-center gap-4 border-l border-gray-100 pl-4">
            <button 
              onClick={() => setFilters({subject: '', year: '', chapter: '', difficulty: ''})}
              className="text-sm font-bold text-gray-400 hover:text-red-500 transition-colors"
            >
              Clear Filters
            </button>
            <button 
              onClick={handleGenerateTest}
              disabled={isGenerating}
              className="bg-[#0A0A0A] text-white px-6 py-2.5 rounded-xl font-black uppercase tracking-widest text-[10px] sm:text-xs flex items-center gap-2 hover:bg-blue-600 transition-all shadow-xl shadow-black/10 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? 'Generating...' : 'Take Smart Test'}
              <Target size={14} />
            </button>
          </div>
        </div>
        
        {/* Advanced Smart Features */}
        <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
           <label className="flex items-center gap-2 text-sm font-bold text-gray-600 cursor-pointer">
              <input 
                type="checkbox" 
                checked={advancedFilters.avoidHistory} 
                onChange={(e) => setAdvancedFilters({...advancedFilters, avoidHistory: e.target.checked})}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              Avoid Repeated Questions
           </label>
           <label className="flex items-center gap-2 text-sm font-bold text-amber-700 cursor-pointer bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100">
              <input 
                type="checkbox" 
                checked={advancedFilters.focusWeakTopics} 
                onChange={(e) => setAdvancedFilters({...advancedFilters, focusWeakTopics: e.target.checked})}
                className="w-4 h-4 rounded border-amber-300 text-amber-600 focus:ring-amber-500"
              />
              <Zap size={14} className="fill-current" />
              Focus on Weak Topics Mode
           </label>
        </div>
      </div>

      {/* Questions List */}
      <div className="grid grid-cols-1 gap-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="font-bold">Aggregating PYQs...</p>
          </div>
        ) : filteredQuestions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 bg-white rounded-[40px] border border-gray-100">
             <Info size={48} className="mb-4 opacity-20" />
             <p className="text-lg font-medium">No results found</p>
             <p className="text-sm">Try adjusting your filters or search query.</p>
          </div>
        ) : (
          filteredQuestions.map((q, idx) => (
            <QuestionCard key={q.id} question={q} index={idx} />
          ))
        )}
      </div>
    </div>
  );
}

function QuestionCard({ question, index }: any) {
  const [showSolution, setShowSolution] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="bg-white rounded-[48px] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-10 hover:shadow-[0_30px_60px_rgb(0,0,0,0.1)] transition-all group"
    >
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <span className="bg-blue-600 text-white px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-blue-200">
            {(question.examType || 'exam').replace('_', ' ')} {question.year}
          </span>
          <div className="h-4 w-[1px] bg-gray-200 mx-2" />
          <span className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em]">{question.subject} // {question.topic}</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-all">
            <Bookmark size={20} />
          </button>
          <button className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-all">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      <div className="space-y-10">
        <div>
          <p className="text-2xl font-medium leading-relaxed text-[#0A0A0A] font-display">{question.questionText || (question as any).text}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {question.options?.map((opt, i) => {
            const label = String.fromCharCode(65 + i);
            const isCorrect = label === question.correctAnswer && showSolution;
            const isWrong = label === selectedOption && label !== question.correctAnswer && showSolution;
            
            return (
              <button 
                key={i}
                disabled={showSolution}
                onClick={() => setSelectedOption(label)}
                className={`
                  p-6 rounded-[32px] text-left flex items-center gap-5 border-2 transition-all active:scale-[0.98]
                  ${selectedOption === label ? 'border-blue-500 bg-blue-50/50 shadow-lg shadow-blue-100' : 'border-gray-50 hover:border-blue-100'}
                  ${isCorrect ? 'border-green-500 bg-green-50 text-green-700' : ''}
                  ${isWrong ? 'border-red-500 bg-red-50 text-red-700' : ''}
                `}
              >
                <span className={`
                  w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg transition-all
                  ${selectedOption === label ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white text-gray-400 border border-gray-100 shadow-sm'}
                  ${isCorrect ? 'bg-green-600 text-white' : ''}
                  ${isWrong ? 'bg-red-600 text-white' : ''}
                `}>
                  {label}
                </span>
                <span className="flex-1 font-bold text-lg">{opt}</span>
                {isCorrect && <CheckCircle2 size={24} className="text-green-500" />}
                {isWrong && <XCircle size={24} className="text-red-500" />}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-10 border-t border-gray-100">
          <button 
            onClick={() => setShowSolution(!showSolution)}
            className="bg-[#0A0A0A] text-white px-10 py-5 rounded-[24px] font-black uppercase tracking-[0.1em] text-xs flex items-center gap-3 hover:bg-blue-600 transition-all shadow-xl shadow-black/10 active:scale-[0.98]"
          >
            {showSolution ? 'Hide Full Solution' : 'Check Detailed Answer'}
            <ArrowRight size={16} />
          </button>
          
          <button 
            onClick={() => setShowHint(!showHint)}
            className="bg-amber-50 text-amber-700 px-8 py-5 rounded-[24px] font-black uppercase tracking-[0.1em] text-xs flex items-center gap-3 hover:bg-amber-100 transition-all active:scale-[0.98]"
          >
            <Zap size={16} className="fill-current" /> AI Smart Hint
          </button>

          <div className="flex-1" />
          
          <div className="flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
             <div className="flex items-center gap-2"><Clock size={16} className="text-blue-500" /> {question.averageTime}s Avg</div>
             <div className="flex items-center gap-2"><Target size={16} className="text-blue-500" /> +{question.marks} // -{question.negativeMarks}</div>
          </div>
        </div>

        <AnimatePresence>
          {showHint && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100 text-amber-900">
                <h5 className="font-bold mb-2 flex items-center gap-2 text-sm"><Info size={16} /> Think about...</h5>
                <p className="text-sm leading-relaxed opacity-80">{question.concept}</p>
              </div>
            </motion.div>
          )}

          {showSolution && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="p-8 bg-blue-50/50 rounded-[32px] border border-blue-100">
                <h5 className="text-lg font-bold mb-4 flex items-center gap-2"><Send size={18} /> Step-by-Step Solution</h5>
                <div className="space-y-4">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">{question.solution}</p>
                  <div className="p-4 bg-white rounded-2xl border border-blue-100">
                    <p className="text-xs font-bold text-blue-600 uppercase mb-1">Expert Short-Trick</p>
                    <p className="text-sm font-medium text-gray-600">{question.shortTrick || 'No short trick available for this concept.'}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function FilterSelect({ label, value, options, onChange }: { label: string, value: string, options: string[], onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-1.5 min-w-[140px]">
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">{label}</span>
      <select 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-gray-50 border border-gray-100 p-2.5 rounded-xl font-bold text-sm outline-none focus:ring-2 focus:ring-blue-100 capitalize"
      >
        <option value="">All {label}s</option>
        {options.map(o => <option key={o} value={o}>{o.replace('_', ' ')}</option>)}
      </select>
    </div>
  );
}

function Library({ size }: { size: number }) {
  return <div className="text-blue-600"><BookOpen size={size} /></div>;
}
