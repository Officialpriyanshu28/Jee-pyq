import { motion } from 'motion/react';
import { UserProfile, TestMetadata, TestType } from '../types';
import { 
  TrendingUp, 
  Clock, 
  Target, 
  CheckCircle2, 
  Zap, 
  ArrowRight, 
  BarChart3, 
  Award,
  BookOpen,
  Calendar
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const dummyMockTests: TestMetadata[] = [
  {
    id: 'test-1',
    title: 'Full Syllabus Mock Test #1',
    description: 'NTA Exam Pattern - Physics, Chemistry, Maths',
    type: TestType.FULL,
    duration: 180,
    totalQuestions: 75,
    totalMarks: 300,
    difficulty: 'hard',
    sections: [
      { name: 'Physics', numQuestions: 25 },
      { name: 'Chemistry', numQuestions: 25 },
      { name: 'Maths', numQuestions: 25 }
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 'test-2',
    title: 'Advanced Mechanics & Oscillation',
    description: 'Physics Chapter-wise specializing in Mechanics',
    type: TestType.CHAPTER,
    subject: 'Physics',
    duration: 60,
    totalQuestions: 25,
    totalMarks: 100,
    difficulty: 'medium',
    sections: [{ name: 'Physics', numQuestions: 25 }],
    createdAt: new Date().toISOString()
  },
  {
    id: 'test-3',
    title: 'Organic Chemistry: Reagents & Names',
    description: 'Chemistry Topic test focusing on Organic Reactions',
    type: TestType.TOPIC,
    subject: 'Chemistry',
    duration: 45,
    totalQuestions: 20,
    totalMarks: 80,
    difficulty: 'easy',
    sections: [{ name: 'Chemistry', numQuestions: 20 }],
    createdAt: new Date().toISOString()
  }
];

const mockPerformanceData = [
  { date: 'Apr 25', score: 180 },
  { date: 'Apr 27', score: 210 },
  { date: 'Apr 29', score: 195 },
  { date: 'May 01', score: 245 },
  { date: 'May 03', score: 260 },
  { date: 'May 04', score: 285 },
];

const subjectData = [
  { subject: 'Physics', proficiency: 65, color: '#3B82F6' },
  { subject: 'Chemistry', proficiency: 88, color: '#10B981' },
  { subject: 'Maths', proficiency: 72, color: '#F59E0B' },
];

export default function Dashboard({ user, onStartTest, onViewAnalytics }: { 
  user: UserProfile, 
  onStartTest: (id: string) => void,
  onViewAnalytics: () => void 
}) {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-black tracking-tight mb-2 text-[#0A0A0A]">
            Welcome back, <span className="text-blue-600">{user.displayName.split(' ')[0]}!</span>
          </h1>
          <p className="text-gray-500 font-medium">Your rank prediction is currently in the <span className="text-[#0A0A0A] font-bold">top 1.2%</span>. Keep the momentum.</p>
        </div>
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-4 bg-white px-8 py-4 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
        >
           <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center">
             <Zap className="text-amber-500 fill-current" size={24} />
           </div>
           <div>
             <p className="text-[10px] uppercase font-black tracking-[0.2em] text-amber-600/60 mb-0.5">Continuous Streak</p>
             <p className="text-xl font-display font-bold leading-none text-[#0A0A0A]">{user.streak} Days</p>
           </div>
        </motion.div>
      </div>

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard icon={<Target className="text-blue-600" />} label="Overall Accuracy" value={`${user.stats.overallAccuracy || 78}%`} trend="+4.2%" />
        <StatsCard icon={<TrendingUp className="text-green-600" />} label="Tests Completed" value={user.stats.totalTestsTaken || 24} />
        <StatsCard icon={<Clock className="text-purple-600" />} label="Average Speed" value="2.4m/q" trend="-15s" success />
        <StatsCard icon={<Award className="text-amber-600" />} label="XP Points" value={user.xp} subValue={`Level ${user.level}`} />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Analytics Section */}
        <div className="lg:col-span-2 space-y-8">
          {/* Performance Chart */}
          <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold">Performance Trend</h3>
                <p className="text-sm text-gray-500">Predicted JEE Main score progression</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-1.5 rounded-full text-xs font-bold bg-blue-50 text-blue-600">Jee Main</button>
                <button className="px-4 py-1.5 rounded-full text-xs font-bold text-gray-400 hover:bg-gray-50">Advance</button>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockPerformanceData}>
                  <defs>
                    <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} dy={10} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#scoreGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Test Sections */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Recommended Tests</h3>
              <button className="text-blue-600 text-sm font-bold flex items-center gap-1">View Full Library <ArrowRight size={16} /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dummyMockTests.map(test => (
                <TestCard key={test.id} test={test} onStart={() => onStartTest(test.id)} />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Insights */}
        <div className="space-y-8">
           {/* Live Velocity Feed */}
           <div className="bg-dark text-white p-10 rounded-[48px] relative overflow-hidden group">
            <div className="absolute -top-4 -right-4 p-8 opacity-[0.03] group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
              <Zap size={100} />
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-display font-black mb-6 flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                Live Network
              </h3>
              <div className="space-y-6">
                {[
                  { name: 'Kunal P.', action: 'solved 12 Questions', time: '2m' },
                  { name: 'Aman S.', action: 'completed Mock #4', time: '5m' },
                  { name: 'Riya J.', action: 'unlocked Gold Badge', time: '8m' },
                ].map((feed, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[10px] font-black border border-white/5">
                      {feed.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate leading-none mb-1.5">
                        <span className="text-blue-400">{feed.name}</span> <span className="opacity-70">{feed.action}</span>
                      </p>
                      <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.15em]">{feed.time} ago</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-10 bg-white/5 hover:bg-white/10 text-white py-4 rounded-[24px] font-black uppercase tracking-widest text-[10px] transition-all border border-white/5 active:scale-95">
                Join Discovery Group
              </button>
            </div>
          </div>

          {/* AI Insights Card */}
          <div 
            onClick={onViewAnalytics}
            className="bg-white border border-gray-100 p-8 rounded-[40px] overflow-hidden relative cursor-pointer group shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <Zap size={120} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                  <Zap size={16} />
                </div>
                <span className="font-bold tracking-tight">AI MENTOR INSIGHT</span>
              </div>
              <h4 className="text-2xl font-bold mb-4 leading-tight">Physics Accuracy is the key for 99.9%ile</h4>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                You are currently losing <span className="text-red-400">12 marks</span> per test on calculation errors in Modern Physics. Target the "Numerical Practice" module to fix this in 3 days.
              </p>
              <button className="w-full bg-white text-[#1A1A1A] py-3 rounded-2xl font-bold group-hover:bg-blue-50 transition-colors">View Analytics Report</button>
            </div>
          </div>

          {/* Subject Mastery */}
          <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold mb-6">Subject Mastery</h3>
            <div className="space-y-6">
              {subjectData.map(s => (
                <div key={s.subject} className="space-y-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span>{s.subject}</span>
                    <span className="text-gray-400">{s.proficiency}%</span>
                  </div>
                  <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${s.proficiency}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: s.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Logs */}
          <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold mb-6">Next Milestones</h3>
            <div className="space-y-4">
              <MilestoneItem icon={<BookOpen size={16} />} title="Revise Organic" desc="Complete Hydrocarbons module" status="pending" />
              <MilestoneItem icon={<Calendar size={16} />} title="All India Mock" desc="Scheduled for Sunday, May 10" status="active" />
              <MilestoneItem icon={<CheckCircle2 size={16} />} title="Maths Mastery" desc="Reach 80% accuracy in Calc" status="pending" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatsCard({ icon, label, value, trend, subValue, success }: { icon: any, label: string, value: string | number, trend?: string, subValue?: string, success?: boolean }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] transition-all"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-2xl">{icon}</div>
        {trend && (
          <span className={`text-[10px] uppercase font-black px-3 py-1 rounded-full ${success ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">{label}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-display font-black text-[#0A0A0A]">{value}</span>
          {subValue && <span className="text-sm font-bold text-gray-400">{subValue}</span>}
        </div>
      </div>
    </motion.div>
  );
}

function TestCard({ test, onStart }: any) {
  return (
    <motion.div 
      whileHover={{ scale: 1.01 }}
      className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all group relative overflow-hidden"
    >
      <div className="absolute -top-4 -right-4 p-8 opacity-[0.03] group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
        <BookOpen size={120} />
      </div>
      <div className="mb-6 relative z-10">
        <span className="px-4 py-1.5 rounded-xl bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-[0.15em] mb-3 inline-block">
          {(test.type || 'test').replace('_', ' ')}
        </span>
        <h4 className="text-xl font-display font-bold text-[#0A0A0A] line-clamp-1">{test.title}</h4>
      </div>
      <div className="flex items-center gap-6 text-xs text-gray-400 font-bold uppercase tracking-widest mb-8 relative z-10">
        <span className="flex items-center gap-2"><Clock size={14} className="text-blue-500" /> {test.duration} MIN</span>
        <span className="flex items-center gap-2"><Target size={14} className="text-blue-500" /> {test.totalQuestions} QUES</span>
      </div>
      <button 
        onClick={onStart}
        className="w-full bg-[#1A1A1A] text-white py-4 rounded-[24px] font-bold flex items-center justify-center gap-3 group-hover:bg-blue-600 transition-all relative z-10 shadow-lg shadow-black/5 active:scale-[0.98]"
      >
        Attempt Test <ArrowRight size={18} />
      </button>
    </motion.div>
  );
}

function MilestoneItem({ icon, title, desc, status }: { icon: any, title: string, desc: string, status: 'active' | 'pending' | 'completed' }) {
  return (
    <div className="flex gap-4 items-start">
      <div className={`mt-1 w-8 h-8 rounded-lg flex items-center justify-center ${status === 'active' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}`}>
        {icon}
      </div>
      <div>
        <h5 className="text-sm font-bold">{title}</h5>
        <p className="text-xs text-gray-500">{desc}</p>
      </div>
    </div>
  );
}
