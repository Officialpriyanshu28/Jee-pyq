import { motion } from 'motion/react';
import { GraduationCap, Zap, TrendingUp, Target, BookOpen, ChevronRight, PlayCircle, Star, Users, Award } from 'lucide-react';

export default function LandingPage({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="bg-white overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <GraduationCap size={24} />
            </div>
            <span className="font-bold text-2xl tracking-tighter">IIT-MINDSET</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-gray-500 hover:text-blue-600">Features</a>
            <a href="#pricing" className="text-sm font-medium text-gray-500 hover:text-blue-600">Pricing</a>
            <a href="#testimonials" className="text-sm font-medium text-gray-500 hover:text-blue-600">Success Stories</a>
            <button 
              onClick={onLogin}
              className="bg-[#1A1A1A] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-gray-800 transition-all flex items-center gap-2"
            >
              Sign In <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-widest uppercase mb-8"
          >
            <Zap size={14} className="fill-current" /> AI-Powered JEE Preparation Platform
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-7xl md:text-9xl font-display font-black tracking-tighter text-[#0A0A0A] mb-8 leading-[0.85]"
          >
            Don't Just Study.<br />
            <span className="text-blue-600 font-serif-italic italic">Dominate</span> Your Rank.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-500 max-w-2xl mb-12 font-medium"
          >
            The only SaaS platform designed by IITians to provide hyper-personalized AI mentoring, real-time mistake analysis, and adaptive rank expansion.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <button 
              onClick={onLogin}
              className="w-full sm:w-auto bg-blue-600 text-white px-12 py-6 rounded-3xl text-lg font-black uppercase tracking-widest hover:bg-blue-700 hover:scale-105 transition-all shadow-2xl shadow-blue-200 flex items-center justify-center gap-4 active:scale-95"
            >
              Start Free Trial <ChevronRight size={24} />
            </button>
            <button className="w-full sm:w-auto bg-white text-[#0A0A0A] border-[3px] border-gray-100 px-12 py-6 rounded-3xl text-lg font-black uppercase tracking-widest hover:bg-gray-50 transition-all flex items-center justify-center gap-4 active:scale-95">
              <PlayCircle size={24} /> Watch Demo
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-20 w-full max-w-5xl rounded-3xl overflow-hidden border border-gray-200 shadow-2xl relative"
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-purple-600/10 pointer-events-none" />
             <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=2000" alt="Dashboard Preview" className="w-full h-auto opacity-90" />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          <StatItem value="15k+" label="Active Aspirants" />
          <StatItem value="94%" label="Accuracy Improvement" />
          <StatItem value="2M+" label="Questions Solved" />
          <StatItem value="4.9/5" label="Student Rating" />
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Engineered for Success</h2>
              <p className="text-xl text-gray-500">Traditional test series tell you your score. We tell you why you got it and how to double it.</p>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-50"><ChevronRight size={20} className="rotate-180" /></div>
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center cursor-pointer hover:bg-blue-700 shadow-lg shadow-blue-200"><ChevronRight size={20} /></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="text-amber-500" />} 
              title="AI Mentor Coach" 
              description="Personalized feedback after every test. Detected patterns in your calculation mistakes and conceptual gaps."
            />
            <FeatureCard 
              icon={<TrendingUp className="text-green-500" />} 
              title="Predictive Rank Engine" 
              description="Know your estimated JEE rank in real-time based on your current performance and difficulty trend."
            />
            <FeatureCard 
              icon={<Target className="text-red-500" />} 
              title="Precision Targeter" 
              description="AI identifies the 20% of topics giving you 80% of your mistakes. Target exactly where you're weak."
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-6 bg-[#0A0A0A] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-900/30 text-blue-400 text-xs font-black tracking-widest uppercase mb-8 border border-blue-800"
          >
            <Star size={14} className="fill-current" /> Guaranteed Rank Improvement
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-display font-black tracking-tighter mb-6">Invest in Your AIR.</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-20 font-medium">Choose a plan that fits your exact preparation needs. We don't sell courses, we sell results.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
            {/* Free */}
            <div className="bg-[#141414] border border-gray-800 p-10 rounded-[48px] hover:border-gray-700 transition-all">
              <h3 className="text-xl font-bold uppercase tracking-widest text-gray-400 mb-2">Free Trial</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-display font-black">₹0</span>
                <span className="text-gray-500 font-bold uppercase text-xs">/ forever</span>
              </div>
              <ul className="space-y-4 mb-10 text-gray-400 font-medium">
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-gray-600" /> Basic PYQs Access</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-gray-600" /> 1 Full Mock per month</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-gray-600" /> Standard Analytics</li>
              </ul>
              <button onClick={onLogin} className="w-full py-5 rounded-3xl border-2 border-gray-800 font-black uppercase tracking-widest text-xs hover:bg-gray-800 transition-colors">Start Free</button>
            </div>

            {/* Pro - Highlight */}
            <div className="bg-gradient-to-b from-blue-600 to-indigo-700 border border-blue-500 p-10 rounded-[48px] relative shadow-[0_0_80px_rgba(37,99,235,0.2)] md:-translate-y-8">
              <div className="absolute top-0 right-10 -translate-y-1/2 bg-amber-500 text-[#0A0A0A] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-amber-500/20">Most Popular</div>
              <h3 className="text-xl font-bold uppercase tracking-widest text-blue-200 mb-2">Pro Aspirant</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-display font-black text-white">₹499</span>
                <span className="text-blue-200 font-bold uppercase text-xs">/ mo</span>
              </div>
              <ul className="space-y-4 mb-10 text-white/90 font-medium">
                <li className="flex items-center gap-3"><Award size={18} className="text-amber-400" /> Everything in Free</li>
                <li className="flex items-center gap-3"><Award size={18} className="text-amber-400" /> Unlimited Full Mocks</li>
                <li className="flex items-center gap-3"><Award size={18} className="text-amber-400" /> AI Error Tracking</li>
                <li className="flex items-center gap-3"><Award size={18} className="text-amber-400" /> Predictive Rank Engine</li>
              </ul>
              <button className="w-full py-5 bg-white text-blue-600 rounded-3xl font-black uppercase tracking-widest text-xs hover:bg-blue-50 transition-colors shadow-xl shadow-white/10 flex items-center justify-center gap-2 active:scale-95">Upgrade to Pro <Zap size={16} className="fill-current" /></button>
            </div>

            {/* Elite */}
            <div className="bg-[#141414] border border-gray-800 p-10 rounded-[48px] hover:border-gray-700 transition-all">
              <h3 className="text-xl font-bold uppercase tracking-widest text-amber-500 mb-2">IIT-B Elite</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-display font-black text-white">₹999</span>
                <span className="text-gray-500 font-bold uppercase text-xs">/ mo</span>
              </div>
              <ul className="space-y-4 mb-10 text-gray-400 font-medium">
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-amber-500" /> Everything in Pro</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-amber-500" /> Direct 1-on-1 Mentor Chat</li>
                <li className="flex items-center gap-3"><ChevronRight size={16} className="text-amber-500" /> Custom Daily Assignments</li>
              </ul>
              <button className="w-full py-5 rounded-3xl border-2 border-gray-800 text-white font-black uppercase tracking-widest text-xs hover:bg-gray-800 transition-colors">Join Elite Group</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-20">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <GraduationCap size={32} />
              <span className="font-bold text-2xl tracking-tighter">IIT-MINDSET</span>
            </div>
            <p className="text-gray-400">Join the elite 1% of JEE aspirants using data science to maximize their potential.</p>
          </div>
          {/* Add more footer columns as needed */}
        </div>
        <div className="max-w-7xl mx-auto pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-500">
           <p>© 2026 IIT-MINDSET. Built with precision for future IITians.</p>
           <div className="flex gap-8">
             <a href="#" className="hover:text-white">Privacy Policy</a>
             <a href="#" className="hover:text-white">Terms of Service</a>
           </div>
        </div>
      </footer>
    </div>
  );
}

function StatItem({ value, label }: { value: string, label: string }) {
  return (
    <div className="text-center">
      <h3 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-2">{value}</h3>
      <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest">{label}</p>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="bg-white p-12 rounded-[56px] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_40px_80px_rgb(0,0,0,0.08)] hover:-translate-y-3 transition-all group">
      <div className="w-20 h-20 rounded-[28px] bg-gray-50 flex items-center justify-center mb-10 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-xl group-hover:shadow-blue-200">
        <div className="scale-125">{icon}</div>
      </div>
      <h3 className="text-3xl font-display font-black text-[#0A0A0A] mb-5 tracking-tight">{title}</h3>
      <p className="text-gray-500 font-medium leading-relaxed italic pr-4">"{description}"</p>
    </div>
  );
}
