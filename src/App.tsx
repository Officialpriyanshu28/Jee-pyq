import { useState, useEffect } from 'react';
import { auth, signInWithGoogle } from './lib/firebase';
import { UserProfile, SubscriptionTier, UserRole } from './types';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from './lib/firebase';
import Dashboard from './components/Dashboard';
import TestEngine from './components/TestEngine';
import LandingPage from './components/LandingPage';
import PYQLibrary from './components/PYQLibrary';
import MistakeTracker from './components/MistakeTracker';
import AnalyticsPage from './components/AnalyticsPage';
import AdminPanel from './components/AdminPanel';
import Leaderboard from './components/Leaderboard';
import AICoach from './components/AICoach';

import { LogOut, GraduationCap, LayoutDashboard, Database, User, Library, Zap, BarChart3, Shield, Trophy, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'dashboard' | 'test' | 'landing' | 'pyq' | 'mistake' | 'analytics' | 'admin' | 'leaderboard' | 'ai-coach'>('landing');
  const [activeTestId, setActiveTestId] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          setUser(userDoc.data() as UserProfile);
          setView('dashboard');
        } else {
          // Create new user profile
          const newUser: UserProfile = {
            uid: firebaseUser.uid,
            displayName: firebaseUser.displayName || 'IITian Aspirant',
            email: firebaseUser.email || '',
            photoURL: firebaseUser.photoURL || undefined,
            role: UserRole.STUDENT,
            plan: SubscriptionTier.FREE,
            targetYear: 2026,
            classLevel: '12th',
            examTarget: 'JEE Main',
            xp: 0,
            level: 1,
            streak: 0,
            stats: {
              overallAccuracy: 0,
              totalTestsTaken: 0,
              averageSpeed: 0,
              subjectPerformance: { physics: 0, chemistry: 0, maths: 0 },
              topicPerformance: {}
            },
            weakTopics: [],
            strongTopics: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          await setDoc(doc(db, 'users', firebaseUser.uid), newUser);
          setUser(newUser);
          setView('dashboard');
        }
      } else {
        setUser(null);
        setView('landing');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    auth.signOut();
  };

  const startTest = (testId: string) => {
    setActiveTestId(testId);
    setView('test');
  };

  const navigateTo = (newView: any) => {
     setView(newView);
     setIsMobileMenuOpen(false);
  }

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-white">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-primary"
        >
          <GraduationCap size={48} />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-dark font-sans">
      <AnimatePresence mode="wait">
        {view === 'landing' ? (
          <LandingPage key="landing" onLogin={handleLogin} />
        ) : (
          <div className="flex h-screen overflow-hidden relative">
            
            {/* Mobile Header */}
            {view !== 'test' && (
              <div className="lg:hidden absolute top-0 left-0 right-0 h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 z-20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-md shadow-primary/20">
                    <GraduationCap size={24} />
                  </div>
                  <span className="font-display font-black text-lg tracking-tight text-dark">IIT-MINDSET</span>
                </div>
                <button 
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="w-12 h-12 bg-gray-50 flex items-center justify-center rounded-2xl active:scale-95 transition-transform"
                >
                  {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            )}

            {/* Sidebar / Drawer */}
            {view !== 'test' && (
              <motion.aside 
                initial={false}
                animate={{ 
                  x: isMobileMenuOpen ? 0 : window.innerWidth < 1024 ? -320 : 0, 
                  opacity: 1 
                }}
                className={cn(
                  "fixed lg:relative z-30 w-[300px] bg-white border-r border-gray-100 flex flex-col h-full shadow-2xl lg:shadow-none transition-transform duration-300",
                  "lg:translate-x-0"
                )}
              >
                <div className="hidden lg:flex p-8 pb-10 items-center gap-4">
                  <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                    <GraduationCap size={28} />
                  </div>
                  <div>
                    <span className="font-display font-black text-xl tracking-tight text-dark block leading-none">IIT-MINDSET</span>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mt-1 block">Alpha v1.0</span>
                  </div>
                </div>

                <nav className="flex-1 px-4 py-8 lg:py-0 space-y-1.5 flex flex-col overflow-y-auto">
                  <SidebarItem 
                    icon={<LayoutDashboard size={20} />} 
                    label="Dashboard" 
                    active={view === 'dashboard'} 
                    onClick={() => navigateTo('dashboard')}
                  />
                  <SidebarItem 
                    icon={<Zap size={20} />} 
                    label="AI Coach" 
                    active={view === 'ai-coach'} 
                    onClick={() => navigateTo('ai-coach')}
                    beta
                  />
                  <SidebarItem 
                    icon={<Library size={20} />} 
                    label="PYQ Library" 
                    active={view === 'pyq'} 
                    onClick={() => navigateTo('pyq')}
                  />
                  <SidebarItem 
                    icon={<Trophy size={20} />} 
                    label="Leaderboard" 
                    active={view === 'leaderboard'} 
                    onClick={() => navigateTo('leaderboard')}
                  />
                  <SidebarItem 
                    icon={<Database size={20} />} 
                    label="Mistake Tracker" 
                    active={view === 'mistake'} 
                    onClick={() => navigateTo('mistake')}
                  />
                  <SidebarItem 
                    icon={<BarChart3 size={20} />} 
                    label="Analytics" 
                    active={view === 'analytics'} 
                    onClick={() => navigateTo('analytics')}
                  />
                  <div className="pt-6 pb-2 px-6">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Account Management</p>
                  </div>
                  {user?.role === 'admin' && (
                    <SidebarItem 
                      icon={<Shield size={20} />} 
                      label="Admin Panel" 
                      active={view === 'admin'} 
                      onClick={() => navigateTo('admin')}
                    />
                  )}
                  <SidebarItem 
                    icon={<User size={20} />} 
                    label="Profile & Plans" 
                    active={false} 
                  />
                </nav>

                <div className="p-6 border-t border-gray-50 bg-white">
                  <div className="bg-gray-50 rounded-[28px] p-4 group cursor-pointer hover:bg-red-50 transition-all border border-gray-100" onClick={handleLogout}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-white border border-gray-100 overflow-hidden shadow-sm flex items-center justify-center">
                        {user?.photoURL ? <img src={user.photoURL} alt="profile" className="w-full h-full object-cover" /> : <User size={20} className="text-gray-400" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-dark truncate leading-tight mb-0.5">{user?.displayName}</p>
                        <p className="text-[10px] font-black text-primary uppercase tracking-widest truncate">{user?.plan} PLAN</p>
                      </div>
                      <LogOut size={18} className="text-gray-400 group-hover:text-red-500 transition-colors" />
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}

            {/* Mobile Overlay */}
            {isMobileMenuOpen && (
               <div 
                 onClick={() => setIsMobileMenuOpen(false)}
                 className="fixed inset-0 bg-dark/20 backdrop-blur-sm z-20 lg:hidden"
               />
            )}

            {/* Main Content */}
            <main className={cn(
              "flex-1 overflow-y-auto bg-light transition-all",
              view !== 'test' ? "mt-20 lg:mt-0" : ""
            )}>
              {view === 'dashboard' && user && (
                <Dashboard 
                  user={user} 
                  onStartTest={startTest} 
                  onViewAnalytics={() => navigateTo('analytics')}
                />
              )}
              {view === 'ai-coach' && (
                <AICoach />
              )}
              {view === 'pyq' && (
                <PYQLibrary user={user} onStartTest={startTest} />
              )}
              {view === 'mistake' && user && (
                <MistakeTracker user={user} />
              )}
              {view === 'analytics' && user && (
                <AnalyticsPage user={user} />
              )}
              {view === 'leaderboard' && user && (
                <Leaderboard />
              )}
              {view === 'admin' && user?.role === 'admin' && (
                <AdminPanel />
              )}
              {view === 'test' && activeTestId && user && (
                <TestEngine 
                  testId={activeTestId} 
                  user={user} 
                  onFinish={async (attempt) => {
                    try {
                      await setDoc(doc(db, 'attempts', attempt.attemptId), attempt);
                    } catch (e) {
                      console.error("Failed to save attempt", e);
                    }
                    navigateTo('dashboard');
                  }} 
                />
              )}
            </main>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SidebarItem({ icon, label, active, onClick, beta }: { icon: any, label: string, active: boolean, onClick?: () => void, beta?: boolean }) {
  return (
    <motion.div 
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "flex items-center gap-4 px-6 py-4 rounded-[20px] cursor-pointer transition-all duration-300 group relative my-0.5",
        active 
          ? "bg-primary text-white shadow-xl shadow-primary/20" 
          : "text-gray-500 hover:bg-gray-50 hover:text-dark"
      )}
    >
      <span className={cn("transition-colors", active ? "text-white" : "group-hover:text-primary")}>{icon}</span>
      <span className="font-bold text-sm tracking-tight">{label}</span>
      {beta && (
        <span className={cn(
          "absolute right-4 text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-lg",
          active ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
        )}>
          Beta
        </span>
      )}
      {active && (
        <motion.div 
          layoutId="active-pill"
          className="absolute left-1.5 w-1.5 h-6 bg-white rounded-full opacity-50"
        />
      )}
    </motion.div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
