
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';

interface RoadmapPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const RoadmapPage: React.FC<RoadmapPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <Sidebar isDarkMode={isDarkMode} activePage="roadmap" isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} onLogout={onLogout} />

      <main className="flex-1 flex flex-col lg:ml-64 relative pb-20 transition-all duration-300">
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-secondary dark:text-white"><span className="material-symbols-outlined">menu</span></button>
            <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-sm">
              <span className="material-symbols-outlined text-[26px]">map</span>
            </div>
            <div>
              <h1 className="text-xl font-bold leading-tight tracking-tight text-secondary dark:text-white font-display">Onboarding Roadmap</h1>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Alex Morgan • Fall 2024</p>
            </div>
          </div>
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"><span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span></button>
        </header>

        <div className="flex-1 flex flex-col gap-8 p-6 max-w-4xl mx-auto w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
          {/* Progress Overview */}
          <section className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-soft border border-slate-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold text-secondary dark:text-white">Overall Progress</h2>
              <span className="text-primary font-black text-2xl">85%</span>
            </div>
            <div className="relative h-4 w-full rounded-full bg-slate-100 dark:bg-gray-900 overflow-hidden shadow-inner">
              <div className="absolute left-0 top-0 h-full rounded-full bg-primary shadow-glow transition-all duration-1000" style={{ width: '85%' }}></div>
            </div>
            <p className="mt-5 text-sm font-medium text-slate-500 dark:text-slate-400">
              You're crushing it! Just <span className="text-primary font-bold">2 steps</span> left until full compliance.
            </p>
          </section>

          {/* AI Milestones Banner */}
          <section className="bg-primary rounded-3xl p-8 shadow-xl shadow-primary/20 text-white relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <span className="material-symbols-outlined text-[160px]">auto_awesome</span>
            </div>
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">AI Predictive Insights</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight leading-tight">2 Days Ahead</h3>
              <p className="text-sm font-medium opacity-90 leading-relaxed max-w-md">
                Based on your velocity, you'll reach the <span className="font-extrabold text-primary-alt">Orientation</span> stage 48 hours earlier than average.
              </p>
              <div className="pt-2">
                <span className="px-4 py-1.5 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-widest border border-white/20">Next: Financial Finalization</span>
              </div>
            </div>
          </section>

          {/* Timeline Scroll */}
          <section className="space-y-6">
            <div className="flex justify-between items-end px-1">
              <h2 className="text-lg font-bold text-secondary dark:text-white">Lifecycle Journey</h2>
              <button className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">Full Timeline</button>
            </div>
            <div className="flex overflow-x-auto no-scrollbar gap-6 pb-6 -mx-2 px-2">
              <RoadmapStage title="Admission" status="done" />
              <RoadmapStage title="Financial Aid" status="done" />
              <RoadmapStage title="Orientation" status="active" />
              <RoadmapStage title="Compliance" status="locked" />
            </div>
          </section>

          {/* Active Tasks */}
          <section className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-soft border border-slate-100 dark:border-gray-700">
            <div className="p-6 border-b border-slate-50 dark:border-gray-700 bg-slate-50/30 dark:bg-gray-900/50 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">info</span>
                <h3 className="text-base font-bold text-secondary dark:text-white">Active Tasks</h3>
              </div>
              <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">In Progress</span>
            </div>
            <div className="divide-y divide-slate-50 dark:divide-gray-700">
              <RoadmapTask title="Upload ID Card Photo" sub="Due Tomorrow • High-res required" urgent onClick={() => navigate('/documents')} />
              <RoadmapTask title="Sign Housing Contract" sub="Due Sept 15 • Confirmation required" />
              <RoadmapTask title="Advising Session" sub="Completed on Aug 28" completed />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

const RoadmapStage: React.FC<{ title: string; status: 'done' | 'active' | 'locked' }> = ({ title, status }) => (
  <div className={`flex-shrink-0 flex flex-col items-center gap-4 w-32 ${status === 'locked' ? 'opacity-40 grayscale' : ''}`}>
    <div className={`relative flex size-16 items-center justify-center rounded-full transition-all duration-500 ${
      status === 'done' ? 'bg-emerald-50 text-emerald-600 border-2 border-emerald-500' :
      status === 'active' ? 'bg-primary/10 text-primary border-4 border-primary ring-4 ring-primary/10' :
      'bg-slate-100 dark:bg-gray-700 text-slate-400 border-2 border-transparent'
    }`}>
      <span className="material-symbols-outlined font-bold text-[28px]">{status === 'done' ? 'check' : status === 'active' ? 'near_me' : 'lock'}</span>
      {status === 'done' && <div className="absolute -right-1 top-0 size-5 bg-emerald-500 rounded-full border-2 border-white dark:border-gray-800"></div>}
    </div>
    <div className="text-center">
      <p className={`text-xs font-bold ${status === 'active' ? 'text-primary' : 'text-secondary dark:text-white'}`}>{title}</p>
      <p className={`text-[9px] font-bold uppercase tracking-widest mt-1 ${status === 'done' ? 'text-emerald-600' : 'text-slate-400'}`}>{status}</p>
    </div>
  </div>
);

const RoadmapTask: React.FC<{ title: string; sub: string; urgent?: boolean; completed?: boolean; onClick?: () => void }> = ({ title, sub, urgent, completed, onClick }) => (
  <div className={`p-6 flex gap-5 transition-colors ${onClick ? 'cursor-pointer hover:bg-slate-50 dark:hover:bg-gray-700/50' : ''}`} onClick={onClick}>
    <div className={`mt-1 size-6 rounded-lg border-2 flex items-center justify-center shrink-0 ${completed ? 'bg-emerald-500 border-emerald-500' : 'bg-white dark:bg-gray-900 border-slate-200 dark:border-gray-600'}`}>
      {completed && <span className="material-symbols-outlined text-white text-[16px] font-bold">check</span>}
    </div>
    <div className="flex-1">
      <div className="flex items-start justify-between gap-4">
        <h4 className={`text-sm font-bold leading-tight ${completed ? 'text-slate-400 line-through' : 'text-secondary dark:text-white'}`}>{title}</h4>
        {urgent && <span className="bg-red-50 text-red-600 text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest whitespace-nowrap">Due Tomorrow</span>}
      </div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">{sub}</p>
    </div>
    {!completed && <span className="material-symbols-outlined text-slate-300 self-center">chevron_right</span>}
  </div>
);

export default RoadmapPage;
