import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Upload, Plus, Trash2, Save, FileJson, AlertCircle, CheckCircle, Edit, X } from 'lucide-react';
import { Question, QuestionType, TestMetadata, TestType } from '../types';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<'add' | 'bulk' | 'manage' | 'tests'>('tests');
  const [jsonInput, setJsonInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const handleBulkUpload = async () => {
    try {
      setIsUploading(true);
      const questions = JSON.parse(jsonInput);
      const response = await fetch('/api/questions/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questions })
      });
      const data = await response.json();
      if (data.success) {
        setStatus({ type: 'success', message: `Successfully uploaded ${data.count} questions.` });
        setJsonInput('');
      } else {
        throw new Error(data.error);
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Invalid JSON or server error.' });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header>
        <div className="flex items-center gap-3 text-blue-600 font-bold tracking-widest text-xs uppercase mb-2">
          <ShieldAlert size={16} /> Restricted Admin Panel
        </div>
        <h1 className="text-4xl font-black tracking-tight text-[#1A1A1A]">Question Engine</h1>
        <p className="text-gray-500">Manage the global JEE PYQ database and Tests.</p>
      </header>

      <div className="flex gap-4 p-2 bg-gray-100 rounded-2xl w-fit">
        <TabButton active={activeTab === 'tests'} onClick={() => setActiveTab('tests')} label="Manage Tests" icon={<Save size={18} />} />
        <TabButton active={activeTab === 'add'} onClick={() => setActiveTab('add')} label="Add Manual" icon={<Plus size={18} />} />
        <TabButton active={activeTab === 'bulk'} onClick={() => setActiveTab('bulk')} label="Bulk Upload" icon={<FileJson size={18} />} />
        <TabButton active={activeTab === 'manage'} onClick={() => setActiveTab('manage')} label="Manage All" icon={<Trash2 size={18} />} />
      </div>

      <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm min-h-[500px]">
        {activeTab === 'tests' && <TestManagement />}

        {activeTab === 'bulk' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Paste JSON Array</h3>
              <p className="text-xs text-gray-400">Ensure each object follows the Question interface.</p>
            </div>
            
            <textarea 
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder='[ { "subject": "physics", "chapter": "Unit & Dimensions", ... } ]'
              className="w-full h-[400px] p-6 bg-gray-50 rounded-[32px] font-mono text-sm border-2 border-dashed border-gray-200 focus:border-blue-500 transition-colors focus:outline-none"
            />

            {status && (
              <div className={`p-4 rounded-2xl flex items-center gap-3 font-bold text-sm ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                {status.message}
              </div>
            )}

            <button 
              onClick={handleBulkUpload}
              disabled={isUploading || !jsonInput}
              className="w-full bg-[#1A1A1A] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-all disabled:opacity-50"
            >
              <Upload size={20} />
              {isUploading ? 'Processing...' : 'Deploy to Production'}
            </button>
          </div>
        )}

        {activeTab === 'add' && (
           <div className="flex flex-center flex-col items-center justify-center h-[400px] text-gray-400">
             <Plus size={48} className="mb-4 opacity-20" />
             <p className="text-lg font-medium">Manual form initialization...</p>
             <p className="text-sm">This module is currently read-only in preview.</p>
           </div>
        )}

        {activeTab === 'manage' && (
           <div className="flex flex-center flex-col items-center justify-center h-[400px] text-gray-400">
             <Trash2 size={48} className="mb-4 opacity-20" />
             <p className="text-lg font-medium">Coming Soon</p>
             <p className="text-sm">Filtering and search for 15,000+ questions.</p>
           </div>
        )}
      </div>
    </div>
  );
}

function TestManagement() {
  const [tests, setTests] = useState<TestMetadata[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Partial<TestMetadata>>({
    title: '',
    type: TestType.FULL,
    duration: 180,
    totalQuestions: 90,
    difficulty: 'medium',
    subject: '',
    questionIds: [],
  });

  const fetchTests = async () => {
    try {
      const res = await fetch('/api/tests');
      if (res.ok) {
        const data = await res.json();
        setTests(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const method = isEditing ? 'PUT' : 'POST';
      const url = isEditing ? `/api/tests/${isEditing}` : '/api/tests';
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        setIsEditing(null);
        setFormData({ title: '', type: TestType.FULL, duration: 180, totalQuestions: 90, difficulty: 'medium', subject: '', questionIds: [] });
        fetchTests();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (test: TestMetadata) => {
    setIsEditing(test.id);
    setFormData(test);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this test?')) return;
    try {
      const res = await fetch(`/api/tests/${id}`, { method: 'DELETE' });
      if (res.ok) fetchTests();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading tests...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-1 border-r border-gray-100 pr-8">
        <h3 className="text-xl font-bold mb-6">{isEditing ? 'Edit Test' : 'Create New Test'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Title</label>
            <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:border-blue-500 focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Test Type</label>
            <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as TestType})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:border-blue-500 focus:outline-none">
              <option value="full_syllabus">Full Syllabus</option>
              <option value="chapter_wise">Chapter Wise</option>
              <option value="topic">Topic</option>
              <option value="pyq">PYQ</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Duration (min)</label>
              <input type="number" required value={formData.duration} onChange={e => setFormData({...formData, duration: Number(e.target.value)})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:border-blue-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Total Qs</label>
              <input type="number" required value={formData.totalQuestions} onChange={e => setFormData({...formData, totalQuestions: Number(e.target.value)})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:border-blue-500 focus:outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Difficulty</label>
            <select value={formData.difficulty} onChange={e => setFormData({...formData, difficulty: e.target.value as any})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:border-blue-500 focus:outline-none">
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Question IDs (comma-separated)</label>
            <textarea value={formData.questionIds?.join(', ')} onChange={e => setFormData({...formData, questionIds: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:border-blue-500 focus:outline-none h-24" placeholder="q1, q2, q3..." />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="flex-1 bg-blue-600 text-white rounded-xl py-3 font-bold hover:bg-blue-700 transition flex items-center justify-center gap-2">
              <Save size={16} /> {isEditing ? 'Update Test' : 'Create Test'}
            </button>
            {isEditing && (
              <button type="button" onClick={() => { setIsEditing(null); setFormData({ title: '', type: TestType.FULL, duration: 180, totalQuestions: 90, difficulty: 'medium', subject: '', questionIds: [] }); }} className="px-4 bg-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-300 transition">
                <X size={16} />
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="md:col-span-2 space-y-4">
        <h3 className="text-xl font-bold mb-6">Existing Tests</h3>
        {tests.length === 0 ? (
          <div className="text-center text-gray-500 py-8 border-2 border-dashed border-gray-200 rounded-2xl">
            No tests found. Create one.
          </div>
        ) : (
          <div className="space-y-3">
            {tests.map(test => (
              <div key={test.id} className="bg-gray-50 border border-gray-200 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-[#1A1A1A]">{test.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                    <span className="capitalize">{(test.type || 'test').replace('_', ' ')}</span>
                    <span>•</span>
                    <span>{test.duration} min</span>
                    <span>•</span>
                    <span className="capitalize">{test.difficulty}</span>
                    <span>•</span>
                    <span>{test.questionIds?.length || 0} Qs Linked</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => handleEdit(test)} className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition">
                    <Edit size={16} />
                  </button>
                  <button onClick={() => handleDelete(test.id)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TabButton({ active, label, onClick, icon }: { active: boolean, label: string, onClick: () => void, icon: any }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${active ? 'bg-white text-[#1A1A1A] shadow-sm' : 'text-gray-500 hover:text-blue-600'}`}
    >
      {icon}
      {label}
    </button>
  );
}

function ShieldAlert({ size }: { size: number }) {
  return <div className="text-blue-600"><AlertCircle size={size} /></div>;
}
