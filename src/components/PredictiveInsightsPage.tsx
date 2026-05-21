
import React, { useState } from 'react';
import Sidebar from './Sidebar';

interface PredictiveInsightsPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const PredictiveInsightsPage: React.FC<PredictiveInsightsPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <Sidebar isDarkMode={isDarkMode} activePage="profile" isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} onLogout={onLogout} />

      <main className="flex-1 flex flex-col lg:ml-64 relative pb-20 transition-all duration-300">
        <header className="sticky top-0 z-30 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-6 h-20 flex items-center justify-between border-b border-slate-100 dark:border-gray-800">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-secondary dark:text-white"><span className="material-symbols-outlined">menu</span></button>
            <div className="size-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shadow-inner"><span className="material-symbols-outlined">psychology</span></div>
            <div>
              <h1 className="text-xl font-black leading-tight tracking-tight text-secondary dark:text-white">Predictive Analysis</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Digital Twin Profile v2.4</p>
            </div>
          </div>
          <button onClick={toggleTheme} className="p-2.5 rounded-2xl bg-white dark:bg-gray-800 shadow-soft border border-slate-100 dark:border-gray-700 transition-all active:scale-95"><span className="material-symbols-outlined text-[20px]">{isDarkMode ? 'light_mode' : 'dark_mode'}</span></button>
        </header>

        <div className="p-6 space-y-8 max-w-4xl mx-auto w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-soft border border-slate-50 dark:border-gray-700 flex items-center gap-6">
            <div className="relative shrink-0">
              <div className="size-16 rounded-2xl bg-cover bg-center ring-4 ring-primary/10" style={{backgroundImage: 'url(https://picsum.photos/seed/alex/100/100)'}}></div>
              <div className="absolute -bottom-1 -right-1 bg-green-500 size-4 rounded-full border-4 border-white dark:border-gray-800 shadow-sm"></div>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="text-lg font-black text-secondary dark:text-white tracking-tight">Alex Johnson</p>
                <span className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-[9px] font-bold px-3 py-1 rounded-xl uppercase tracking-widest">On Track</span>
              </div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">ID: 20240891 • Fall 2024 Intake</p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-slate-50 dark:border-gray-700 p-8 shadow-soft">
            <div className="flex items-center justify-between mb-10">
              <div><h3 className="text-lg font-black text-secondary dark:text-white tracking-tight">Onboarding Journey</h3><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Aggregate velocity metrics</p></div>
              <div className="text-right">
                <p className="text-3xl font-black text-primary tracking-tighter">72%</p>
                <p className="text-emerald-600 text-[10px] font-bold flex items-center justify-end gap-1 mt-1 uppercase tracking-widest"><span className="material-symbols-outlined text-[14px]">trending_up</span> +12% Ahead</p>
              </div>
            </div>
            <div className="relative h-48 w-full mb-8">
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 150">
                <path d="M0,110 Q80,105 160,95 T320,80 T400,75" fill="none" stroke="#cbd5e1" strokeDasharray="6,6" strokeWidth="2" opacity="0.3"></path>
                <path d="M0,130 Q80,120 160,90 T320,40 T400,25" fill="none" stroke="#2463eb" strokeLinecap="round" strokeWidth="4" className="drop-shadow-glow"></path>
                <circle cx="320" cy="40" fill="#2463eb" r="6" stroke="white" strokeWidth="3"></circle>
              </svg>
              <div className="flex justify-between mt-5 px-1 text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                <span>Week 1</span><span>Week 2</span><span>Week 3</span><span className="text-primary">Current</span>
              </div>
            </div>
            <div className="flex gap-6 pt-6 border-t border-slate-50 dark:border-gray-700">
              <div className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-primary shadow-glow"></span><span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Your Velocity</span></div>
              <div className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-slate-200 dark:bg-gray-600"></span><span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Cohort Average</span></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-3xl border border-slate-50 dark:border-gray-700 p-8 shadow-soft">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-8">Forecasted Completion</h3>
              <div className="flex items-center gap-8">
                <div className="relative size-24 flex items-center justify-center shrink-0">
                  <svg className="size-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" fill="transparent" r="42" stroke="currentColor" strokeWidth="8" className="text-slate-100 dark:text-gray-900"></circle>
                    <circle cx="50" cy="50" fill="transparent" r="42" stroke="#2463eb" strokeDasharray="263.8" strokeDashoffset="39.57" strokeLinecap="round" strokeWidth="10" className="drop-shadow-glow"></circle>
                  </svg>
                  <div className="absolute flex flex-col items-center"><span className="text-2xl font-black text-secondary dark:text-white">85%</span></div>
                </div>
                <div className="flex-1 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold tracking-widest uppercase">
                    <span className="material-symbols-outlined text-[16px]">verified</span> Low Risk
                  </div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed">Probability of meeting Aug 15th registration: <span className="text-secondary dark:text-white font-bold">Very High</span>.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-primary rounded-3xl p-8 shadow-xl shadow-primary/20 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-700"><span className="material-symbols-outlined text-[100px]">bolt</span></div>
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2.5 rounded-2xl backdrop-blur-md"><span className="material-symbols-outlined text-[20px]">lightbulb</span></div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em]">Optimization</p>
                  </div>
                  <p className="text-sm font-medium leading-relaxed opacity-90">Pay tuition deposit now to reach 95% engagement score and unlock priority course selection.</p>
                </div>
                <button className="mt-8 bg-white text-primary font-black py-4 rounded-2xl shadow-lg active:scale-95 transition-all text-sm">Take Action Now</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PredictiveInsightsPage;
