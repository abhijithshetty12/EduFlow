
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';

interface CompliancePageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
  onComplete: () => void;
}

const CompliancePage: React.FC<CompliancePageProps> = ({ isDarkMode, toggleTheme, onLogout, onComplete }) => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <Sidebar 
        isDarkMode={isDarkMode} 
        activePage="compliance" 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onLogout={onLogout} 
      />

      <main className="flex-1 flex flex-col lg:ml-64 relative pb-20 transition-all duration-300">
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-6 py-6 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-secondary dark:text-white"><span className="material-symbols-outlined">menu</span></button>
              <h1 className="text-2xl font-bold tracking-tight text-secondary dark:text-white">Compliance Center</h1>
            </div>
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"><span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span></button>
          </div>

          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Progress</p>
              <p className="text-sm font-bold text-primary">75% Complete</p>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-gray-800 overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: '75%' }}></div>
            </div>
            <p className="text-xs text-slate-500 italic font-medium">Almost there! Complete your final task to finish onboarding.</p>
          </div>
        </header>

        <div className="p-6 md:grid md:grid-cols-12 gap-8 max-w-6xl mx-auto w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
          <section className="flex flex-col gap-5 md:col-span-8">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold text-secondary dark:text-white">Mandatory Requirements</h2>
              <span className="text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-gray-800 px-2 py-1 rounded-lg uppercase">4 Tasks Total</span>
            </div>
            
            <ComplianceItem icon="gavel" title="Anti-Ragging Affidavit" sub="Legally binding conduct declaration" status="Verified" color="green" />
            <ComplianceItem icon="badge" title="ID Verification" sub="Submission of government issued ID" status="Verified" color="green" />
            
            <div className="bg-white dark:bg-gray-800 rounded-2xl border-2 border-primary/30 shadow-glow p-6 flex flex-col gap-6">
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary"><span className="material-symbols-outlined">medical_services</span></div>
                  <div>
                    <h3 className="font-bold text-secondary dark:text-white leading-tight">Medical Records</h3>
                    <p className="text-xs text-slate-500 mt-1 font-medium">Upload vaccination & fitness certificates</p>
                  </div>
                </div>
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase">Pending</span>
              </div>
              <button onClick={onComplete} className="w-full py-3.5 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-sm shadow-glow transition-all active:scale-[0.98]">Complete Now</button>
            </div>

            <ComplianceItem icon="description" title="Code of Conduct" sub="Accept campus rules & digital policies" status="Locked" color="gray" />
          </section>

          <section className="flex flex-col gap-6 md:col-span-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft border border-slate-100 dark:border-gray-700 p-6 sticky top-48">
              <div className="flex items-center gap-3 mb-8">
                <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><span className="material-symbols-outlined">analytics</span></div>
                <h2 className="text-lg font-bold text-secondary dark:text-white">Status Summary</h2>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-8">
                <SummaryStat label="Total" value="4" />
                <SummaryStat label="Done" value="3" color="green" />
                <SummaryStat label="Left" value="1" color="blue" />
              </div>
              <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/30 rounded-2xl">
                <span className="material-symbols-outlined text-amber-600">warning</span>
                <div>
                  <p className="text-sm font-bold text-amber-800 dark:text-amber-400 leading-tight">Deadline Approaching</p>
                  <p className="text-[10px] font-bold text-amber-700/70 dark:text-amber-500/70 uppercase tracking-widest mt-1">Aug 25, 2024</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

const ComplianceItem: React.FC<{ icon: string; title: string; sub: string; status: string; color: string }> = ({ icon, title, sub, status, color }) => (
  <div className={`bg-white dark:bg-gray-800 rounded-2xl border border-slate-100 dark:border-gray-700 p-6 flex items-start justify-between ${color === 'gray' ? 'opacity-60' : ''}`}>
    <div className="flex gap-4">
      <div className={`size-12 rounded-xl flex items-center justify-center ${color === 'green' ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-400'}`}><span className="material-symbols-outlined">{icon}</span></div>
      <div>
        <h3 className="font-bold text-secondary dark:text-white leading-tight">{title}</h3>
        <p className="text-xs text-slate-500 mt-1 font-medium">{sub}</p>
      </div>
    </div>
    <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1 ${color === 'green' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
      {status === 'Verified' && <span className="material-symbols-outlined text-[14px]">check_circle</span>}
      {status === 'Locked' && <span className="material-symbols-outlined text-[14px]">lock</span>}
      {status}
    </span>
  </div>
);

const SummaryStat: React.FC<{ label: string; value: string; color?: string }> = ({ label, value, color }) => (
  <div className={`flex flex-col items-center justify-center p-4 rounded-xl ${color === 'green' ? 'bg-green-50 dark:bg-green-900/10 text-green-600' : color === 'blue' ? 'bg-blue-50 dark:bg-blue-900/10 text-blue-600' : 'bg-slate-50 dark:bg-gray-900/50 text-slate-500'}`}>
    <span className="text-2xl font-bold">{value}</span>
    <span className="text-[9px] font-bold uppercase tracking-widest mt-1 opacity-70">{label}</span>
  </div>
);

export default CompliancePage;
