
import React from 'react';

interface OnboardingCompletionPageProps {
  isDarkMode: boolean;
  onDone: () => void;
}

const OnboardingCompletionPage: React.FC<OnboardingCompletionPageProps> = ({ isDarkMode, onDone }) => {
  return (
    <div className={`min-h-screen w-full flex items-center justify-center p-6 transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <div className="relative w-full max-w-md bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in fade-in duration-500">
        <div className="flex items-center p-8 pb-4">
          <span className="material-symbols-outlined text-primary text-4xl font-bold">check_circle</span>
          <h2 className="text-lg font-bold text-secondary dark:text-white flex-1 text-center pr-8">Onboarding Complete</h2>
        </div>

        <div className="p-4">
          <div className="relative bg-primary/10 dark:bg-primary/5 rounded-[2rem] min-h-[280px] overflow-hidden flex flex-col items-center justify-center text-center p-8 border-2 border-primary/20">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #0df26c 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
            <div className="relative z-10">
              <div className="size-24 rounded-full bg-primary text-white flex items-center justify-center mx-auto mb-8 shadow-glow"><span className="material-symbols-outlined text-[56px]">celebration</span></div>
              <h1 className="text-3xl font-black text-secondary dark:text-white leading-tight mb-3">Fully Onboarded!</h1>
              <p className="text-sm font-bold text-primary/70 uppercase tracking-widest">Alex Chen, Welcome to Campus</p>
            </div>
          </div>
        </div>

        <div className="px-8 py-10 space-y-4 flex-1">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4">Final Summary</h3>
          <SummaryCard icon="person" title="Personal Profile" sub="Verified via Bio-link" />
          <SummaryCard icon="description" title="Academic Documents" sub="3 files verified" />
          <SummaryCard icon="school" title="Program Selected" sub="Computer Science B.Sc." />
          <SummaryCard icon="payments" title="Enrollment Fees" sub="Payment receipt confirmed" />

          <div className="mt-8 p-6 rounded-3xl bg-secondary dark:bg-gray-900 text-white flex items-center justify-between shadow-xl">
            <div><h4 className="font-bold text-sm">Official Certificate</h4><p className="text-[10px] text-white/50 font-bold uppercase tracking-widest mt-1">Status Confirmation</p></div>
            <button className="bg-white/10 hover:bg-white/20 p-3 rounded-2xl transition-all active:scale-95"><span className="material-symbols-outlined">download</span></button>
          </div>
        </div>

        <div className="p-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-t border-slate-50 dark:border-gray-700 flex flex-col gap-4">
          <button onClick={onDone} className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-glow flex items-center justify-center gap-3 active:scale-95 transition-all">Proceed to Dashboard <span className="material-symbols-outlined font-bold">arrow_forward</span></button>
          <button className="w-full py-4 bg-slate-50 dark:bg-gray-900 text-secondary dark:text-white font-bold rounded-2xl text-xs uppercase tracking-widest hover:bg-slate-100 transition-all">Share Achievement</button>
        </div>
      </div>
    </div>
  );
};

const SummaryCard: React.FC<{ icon: string; title: string; sub: string }> = ({ icon, title, sub }) => (
  <div className="flex items-center gap-5 p-5 bg-slate-50/50 dark:bg-gray-900/50 rounded-2xl border border-slate-50 dark:border-gray-700">
    <div className="size-10 rounded-full bg-primary/20 text-primary flex items-center justify-center"><span className="material-symbols-outlined text-[20px]">{icon}</span></div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-bold text-secondary dark:text-white truncate">{title}</p>
      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">{sub}</p>
    </div>
    <span className="material-symbols-outlined text-primary font-bold">check</span>
  </div>
);

export default OnboardingCompletionPage;
