import { motion } from 'motion/react';
import { UserProfile, Attempt, MistakeCategory } from '../types';
import { Database, AlertTriangle, ChevronRight, Zap, RefreshCw, BarChart, ArrowRight } from 'lucide-react';

const mockWrongQuestions = [
  {
    id: 'q1',
    content: 'A particle is moving in a circle of radius R with constant speed v. The magnitude of change in velocity when it describes an angle 60° is:',
    correctAnswer: 'v',
    userAnswer: 'v/2',
    category: MistakeCategory.CALCULATION,
    subject: 'physics',
    topic: 'Circular Motion'
  }
];

export default function MistakeTracker({ user }: { user: UserProfile }) {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      <header className="space-y-6">
        <div className="flex items-center gap-3 text-red-600 font-black tracking-[0.2em] text-[10px] uppercase">
          <div className="w-6 h-6 rounded-lg bg-red-50 flex items-center justify-center">
            <Database size={12} />
          </div>
          Digital Error Book
        </div>
        <h1 className="text-5xl font-display font-black tracking-tight text-[#0A0A0A]">Your Mistake Atlas</h1>
        <p className="text-gray-500 font-medium max-w-2xl leading-relaxed">Don't hide from your errors—dominate them. AI has categorized your weak patterns for targeted recovery and spaced repetition memory enhancement.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2 underline decoration-red-200 decoration-4">Recent Stumbles</h3>
            <button className="text-sm font-bold text-gray-400 hover:text-red-500 flex items-center gap-2">
              <RefreshCw size={14} /> Reset Spaced Repetition
            </button>
          </div>

          <div className="space-y-6">
            {mockWrongQuestions.map((q, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-100 p-10 rounded-[48px] hover:shadow-[0_40px_80px_rgb(0,0,0,0.1)] transition-all border-l-[12px] border-l-red-500 shadow-[0_8px_30px_rgb(0,0,0,0.02)] group"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="px-4 py-1.5 rounded-xl bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-[0.2em]">{(q.category || 'mistake').replace('_', ' ')}</span>
                  <div className="flex items-center gap-2 text-[10px] text-gray-400 font-black uppercase tracking-[0.2em]">
                    <span className="text-red-500/40">#STUMBLE</span>
                    <span className="h-4 w-[1px] bg-gray-100" />
                    <span>{q.subject} // {q.topic}</span>
                  </div>
                </div>
                <p className="text-2xl font-display font-medium mb-10 leading-relaxed text-[#0A0A0A]">{q.content}</p>
                <div className="flex flex-col sm:flex-row items-stretch justify-between gap-6 p-2 bg-gray-50 rounded-[32px]">
                  <div className="flex-1 flex items-center gap-5 p-6 bg-white rounded-[28px] border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center font-black">✔</div>
                    <div>
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-0.5">Correct Answer</span>
                      <span className="font-bold text-lg text-green-600">{q.correctAnswer}</span>
                    </div>
                  </div>
                  <div className="flex-1 flex items-center gap-5 p-6 bg-white rounded-[28px] border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-black">✘</div>
                    <div>
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-0.5">Your Response</span>
                      <span className="font-bold text-lg text-red-600">{q.userAnswer}</span>
                    </div>
                  </div>
                  <div className="flex items-center p-2">
                    <button className="h-full bg-[#0A0A0A] text-white px-10 py-6 rounded-[24px] font-black uppercase tracking-[0.1em] text-xs flex items-center gap-3 hover:bg-blue-600 transition-all shadow-xl shadow-black/10 active:scale-[0.98]">
                      Re-Attempt <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-[#1A1A1A] text-white p-8 rounded-[40px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-105 transition-transform">
              <BarChart size={100} />
            </div>
            <div className="relative z-10">
               <h3 className="text-2xl font-bold mb-4">Spaced Repetition Protocol</h3>
               <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                 Our AI will re-introduce these questions in 1, 3, and 7 days. Consistency is the only path to the top 1%.
               </p>
               <div className="space-y-3">
                 <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
                   <span>Retention Index</span>
                   <span className="text-red-400">42%</span>
                 </div>
                 <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                   <div className="h-full bg-red-500 rounded-full w-[42%]" />
                 </div>
               </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
             <h3 className="font-bold mb-6 flex items-center gap-2"><Zap size={18} className="text-amber-500 fill-current" /> AI Recovery Plan</h3>
             <p className="text-sm text-gray-500 leading-relaxed mb-6">
                You have made <span className="text-red-500 font-bold">14 calculation errors</span> recently. Spend 20 minutes daily on basic mental math and unit conversions.
             </p>
             <button className="w-full bg-blue-50 text-blue-600 py-3 rounded-2xl font-bold hover:bg-blue-100 transition-colors">
               Start Math Precision Drill
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
