import { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, Send, User, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { getAICoachFeedback } from '../services/aiService';

export default function AICoach() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([
    {
      role: 'ai',
      content: "Hi there! I'm your AI Coach. I've analyzed your recent test performance. You seem to be struggling with **Electrostatics** (only 40% accuracy). Would you like some customized PYQs to improve this topic?"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setLoading(true);

    const feedback = await getAICoachFeedback(userMsg);
    setMessages(prev => [...prev, { role: 'ai', content: feedback }]);
    setLoading(false);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 h-screen flex flex-col pt-12">
      <header className="flex-shrink-0 flex items-center justify-between bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <Zap size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-display font-black text-dark tracking-tight">AI Mentor</h1>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Online & Analyzing
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100">
           <Sparkles size={16} className="text-amber-500" />
           <span className="text-xs font-bold text-gray-500">Gemini 3 Flash Preview</span>
        </div>
      </header>

      <div className="flex-1 bg-white rounded-[40px] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col overflow-hidden relative">
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {messages.map((msg, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={i} 
              className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-2xl flex flex-shrink-0 items-center justify-center shadow-sm ${msg.role === 'user' ? 'bg-gray-100 text-gray-600' : 'bg-gradient-to-br from-indigo-500 to-blue-600 text-white'}`}>
                {msg.role === 'user' ? <User size={20} /> : <Zap size={20} />}
              </div>
              <div className={`p-5 rounded-[28px] max-w-[80%] ${msg.role === 'user' ? 'bg-gray-50 border border-gray-100 text-dark rounded-tr-sm' : 'bg-blue-50/50 border border-blue-100 text-blue-900 rounded-tl-sm'}`}>
                <div className="prose prose-sm prose-blue max-w-none">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
          {loading && (
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white flex items-center justify-center shadow-sm">
                <Zap size={20} />
              </div>
              <div className="p-5 rounded-[28px] bg-blue-50/50 border border-blue-100 w-24 flex items-center justify-center gap-1.5 rounded-tl-sm">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-white border-t border-gray-50">
          <div className="relative flex items-center">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Ask for topic plans, doubt clearance, or PYQ sets..."
              className="w-full bg-gray-50 border border-gray-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 rounded-[28px] px-8 py-5 text-dark font-medium transition-all outline-none pr-16"
            />
            <button 
              onClick={sendMessage}
              disabled={!input.trim() || loading}
              className="absolute right-3 w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-50 disabled:shadow-none active:scale-95"
            >
              <Send size={18} />
            </button>
          </div>
          <p className="text-center text-[10px] font-black uppercase tracking-widest text-gray-400 mt-4">AI can make mistakes. Verify critical concepts.</p>
        </div>
      </div>
    </div>
  );
}
