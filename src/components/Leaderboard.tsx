import { motion } from 'motion/react';
import { Trophy, Crown, TrendingUp, User, Medal } from 'lucide-react';
import { cn } from '../lib/utils';

const MOCK_LEADERBOARD = [
  { id: '1', name: 'Ishita Sharma', score: 292, rank: 1, avatar: null, change: 'up' },
  { id: '2', name: 'Rahul Verma', score: 288, rank: 2, avatar: null, change: 'same' },
  { id: '3', name: 'Priyanshu Y.', score: 285, rank: 3, avatar: null, change: 'down' },
  { id: '4', name: 'Sanya Gupta', score: 278, rank: 4, avatar: null, change: 'up' },
  { id: '5', name: 'Amit K.', score: 274, rank: 5, avatar: null, change: 'up' },
  { id: '6', name: 'Karan Singh', score: 270, rank: 6, avatar: null, change: 'down' },
  { id: '7', name: 'Ananya R.', score: 268, rank: 7, avatar: null, change: 'same' },
];

export default function Leaderboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <div className="flex items-center gap-3 text-primary font-black tracking-[0.2em] text-[10px] uppercase mb-4">
            <div className="w-6 h-6 rounded-lg bg-indigo-50 flex items-center justify-center">
              <Trophy size={12} />
            </div>
            Elite Performance League
          </div>
          <h1 className="text-5xl font-display font-black tracking-tight text-dark mb-3">Leaderboard</h1>
          <p className="text-gray-500 font-medium max-w-xl">Competing with 42,000+ active JEE aspirants. Updated every 15 minutes based on test performance.</p>
        </div>
        
        <div className="flex bg-white p-2 rounded-[24px] border border-gray-100 shadow-sm">
          <button className="px-6 py-2.5 rounded-xl bg-primary text-white font-bold text-xs uppercase tracking-widest transition-all">National</button>
          <button className="px-6 py-2.5 rounded-xl text-gray-400 font-bold text-xs uppercase tracking-widest hover:text-dark transition-all">State</button>
          <button className="px-6 py-2.5 rounded-xl text-gray-400 font-bold text-xs uppercase tracking-widest hover:text-dark transition-all">Batch</button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {MOCK_LEADERBOARD.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              key={item.id}
              className={cn(
                "group relative bg-white p-6 rounded-[32px] border border-gray-100 flex items-center gap-6 transition-all hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:-translate-y-1",
                index < 3 ? "border-amber-100 bg-amber-50/10" : ""
              )}
            >
              <div className="w-12 h-12 flex items-center justify-center font-display font-black text-2xl text-gray-300 group-hover:text-primary transition-colors">
                {index === 0 && <Crown className="text-amber-500" size={32} />}
                {index === 1 && <Medal className="text-gray-400" size={28} />}
                {index === 2 && <Medal className="text-amber-700/50" size={28} />}
                {index > 2 && index + 1}
              </div>

              <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 overflow-hidden flex items-center justify-center shadow-sm">
                <User className="text-gray-300" size={24} />
              </div>

              <div className="flex-1">
                <h4 className="font-bold text-lg text-dark group-hover:text-primary transition-colors">{item.name}</h4>
                <div className="flex items-center gap-4 mt-1">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Score: {item.score}/300</span>
                  <div className="h-1 w-1 rounded-full bg-gray-200" />
                  <span className={cn(
                    "text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md",
                    item.change === 'up' ? "bg-green-100 text-green-600" : 
                    item.change === 'down' ? "bg-red-100 text-red-600" : "bg-gray-100 text-gray-400"
                  )}>
                    {item.change === 'up' ? '▲ Climbed' : item.change === 'down' ? '▼ Dropped' : '• Steady'}
                  </span>
                </div>
              </div>

              <div className="text-right pr-4">
                <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Percentile</p>
                <p className="text-2xl font-display font-black text-dark">{(99.9 - (index * 0.05)).toFixed(2)}%</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-8">
           <div className="bg-dark text-white p-10 rounded-[48px] relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
               <Trophy size={140} />
             </div>
             <div className="relative z-10">
                <h3 className="text-3xl font-display font-black mb-6 leading-tight">Your Local Rank</h3>
                <div className="flex items-center gap-6 mb-10">
                  <div className="w-20 h-20 rounded-3xl bg-white/10 flex items-center justify-center border border-white/10 shadow-2xl">
                     <span className="text-4xl font-display font-black text-primary">#42</span>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-1">State Rank (UP)</p>
                    <p className="text-xl font-bold">Top 0.8%</p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  Get into the <span className="text-white font-bold">Top 100 National</span> to unlock the <span className="text-amber-500 font-bold">IIT-B Founders Circle</span>.
                </p>
                <button className="w-full bg-primary py-4 rounded-[24px] font-black uppercase tracking-widest text-xs hover:bg-secondary transition-all active:scale-95 shadow-xl shadow-primary/20">
                  Daily Challenge (+50 XP)
                </button>
             </div>
           </div>

           <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm">
              <h3 className="text-xl font-display font-black text-dark mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
                  <TrendingUp className="text-orange-500" size={20} />
                </div>
                Rank Predictor
              </h3>
              <p className="text-sm text-gray-500 font-medium leading-relaxed mb-6 italic">
                "Based on your recent precision and average time, your AIR is projected between <span className="text-primary font-bold">4,200 - 5,100</span>."
              </p>
              <div className="space-y-4">
                 <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>Probability of IIT-B</span>
                    <span className="text-primary">12%</span>
                 </div>
                 <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                    <div className="h-full bg-primary rounded-full" style={{ width: '12%' }} />
                 </div>
              </div>
              <button className="w-full mt-8 bg-gray-50 text-dark py-4 rounded-[24px] font-black uppercase tracking-widest text-xs hover:bg-blue-50 hover:text-primary transition-all active:scale-95 border border-gray-100">
                Unlock Detail Analysis
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
