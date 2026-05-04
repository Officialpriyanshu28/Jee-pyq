import { motion } from 'motion/react';
import { UserProfile, Attempt } from '../types';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { TrendingUp, Target, Clock, Zap, BookOpen, AlertCircle } from 'lucide-react';

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6'];

export default function AnalyticsPage({ user }: { user: UserProfile }) {
  // Mock data for charts
  const performanceData = [
    { day: 'Mon', score: 65, accuracy: 70 },
    { day: 'Tue', score: 72, accuracy: 75 },
    { day: 'Wed', score: 68, accuracy: 72 },
    { day: 'Thu', score: 85, accuracy: 88 },
    { day: 'Fri', score: 78, accuracy: 82 },
    { day: 'Sat', score: 92, accuracy: 94 },
    { day: 'Sun', score: 88, accuracy: 90 },
  ];

  const subjectData = [
    { name: 'Physics', value: user.stats.subjectPerformance.physics },
    { name: 'Chemistry', value: user.stats.subjectPerformance.chemistry },
    { name: 'Maths', value: user.stats.subjectPerformance.maths },
  ];

  const timeData = [
    { name: 'Easy', time: 45 },
    { name: 'Medium', time: 120 },
    { name: 'Hard', time: 240 },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-5xl font-display font-black tracking-tight text-[#0A0A0A]">Performance Insights</h1>
          <p className="text-gray-500 font-medium leading-relaxed">Deep-dive into your cognitive patterns and real-time preparation metrics.</p>
        </div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 bg-green-50 text-green-700 px-6 py-3 rounded-2xl font-black uppercase tracking-widest text-xs border border-green-100 shadow-lg shadow-green-100"
        >
          <TrendingUp size={20} />
          <span>+12% VELOCITY vs Last Week</span>
        </motion.div>
      </header>

      {/* Grid for Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard 
          icon={<Target className="text-blue-600" />} 
          label="Overall Accuracy" 
          value={`${user.stats.overallAccuracy}%`} 
          subValue="Target: 95%"
        />
        <SummaryCard 
          icon={<Clock className="text-amber-600" />} 
          label="Avg Time / Ques" 
          value="1.8m" 
          subValue="-10s from avg"
        />
        <SummaryCard 
          icon={<Zap className="text-purple-600" />} 
          label="XP Earned" 
          value={user.xp.toLocaleString()} 
          subValue="Level 14"
        />
        <SummaryCard 
          icon={<BookOpen className="text-green-600" />} 
          label="Tests Taken" 
          value={user.stats.totalTestsTaken.toString()} 
          subValue="4 this month"
        />
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm"
        >
          <h3 className="text-xl font-bold mb-8">Score & Accuracy Trend</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="score" stroke="#3b82f6" fillOpacity={1} fill="url(#colorScore)" strokeWidth={3} />
                <Area type="monotone" dataKey="accuracy" stroke="#10b981" fill="transparent" strokeWidth={3} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm"
        >
          <h3 className="text-xl font-bold mb-8">Subject Distribution</h3>
          <div className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={subjectData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {subjectData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-4">
              {subjectData.map((s, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-sm font-bold secondary-text">{s.name}</span>
                  <span className="text-sm font-black">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#1A1A1A] text-white p-8 rounded-[40px] relative overflow-hidden">
           <h3 className="text-2xl font-bold mb-2">Time Efficiency Analysis</h3>
           <p className="text-gray-400 mb-8">Average time spent per difficulty level (seconds).</p>
           <div className="h-[200px]">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={timeData}>
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                 <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                 <Bar dataKey="time" fill="#3b82f6" radius={[8, 8, 0, 0]} />
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>

        <div className="bg-red-50 p-8 rounded-[40px] border border-red-100">
          <h3 className="text-xl font-bold text-red-900 mb-6 flex items-center gap-2">
            <AlertCircle size={24} className="text-red-500" /> Improvement Areas
          </h3>
          <div className="space-y-4">
            <ImprovementItem topic="Rotational Dynamics" issue="Time Management" score={42} />
            <ImprovementItem topic="Chemical Bonding" issue="Conceptual Gaps" score={58} />
            <ImprovementItem topic="Calculus" issue="Calculation Errors" score={61} />
          </div>
          <button className="w-full mt-8 bg-red-600 text-white py-4 rounded-2xl font-bold hover:bg-red-700 transition-colors">
            Start Targeted Practice
          </button>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ icon, label, value, subValue }: { icon: any, label: string, value: string, subValue: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all"
    >
      <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 text-2xl shadow-sm">
        {icon}
      </div>
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">{label}</p>
      <p className="text-4xl font-display font-black text-[#0A0A0A] mb-2">{value}</p>
      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{subValue}</p>
    </motion.div>
  );
}

function ImprovementItem({ topic, issue, score }: { topic: string, issue: string, score: number }) {
  return (
    <div className="bg-white/50 p-4 rounded-2xl">
      <div className="flex justify-between items-center mb-2">
        <span className="font-bold text-red-900 text-sm">{topic}</span>
        <span className="text-[10px] font-black text-red-500 uppercase">{score}%</span>
      </div>
      <p className="text-xs text-red-700 opacity-70 mb-3">{issue}</p>
      <div className="h-1.5 w-full bg-red-100 rounded-full overflow-hidden">
        <div className="h-full bg-red-500 rounded-full" style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}
