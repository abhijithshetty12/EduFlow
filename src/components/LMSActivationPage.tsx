
import React, { useState } from 'react';
import Sidebar from './Sidebar';

interface LMSActivationPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const LMSActivationPage: React.FC<LMSActivationPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <Sidebar isDarkMode={isDarkMode} activePage="lms" isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} onLogout={onLogout} />

      <main className="flex-1 flex flex-col lg:ml-64 relative pb-20 transition-all duration-300">
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-secondary dark:text-white"><span className="material-symbols-outlined">menu</span></button>
            <h1 className="text-xl font-bold tracking-tight text-secondary dark:text-white font-display">LMS Activation</h1>
          </div>
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"><span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span></button>
        </header>

        <div className="flex-1 flex flex-col items-center justify-start p-6 max-w-xl mx-auto w-full space-y-10 pt-12 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="w-full bg-white dark:bg-gray-800 rounded-2xl shadow-soft border border-slate-100 dark:border-gray-700 p-8 space-y-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-emerald-500"></div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-bold text-[10px] tracking-widest uppercase border border-emerald-100 dark:border-emerald-800">
                <span className="material-symbols-outlined text-[18px] fill-current">check_circle</span>
                Activated
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tight text-secondary dark:text-white">Access Granted</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-[280px] mx-auto">
                  Your student account is active and synced with the university LMS.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Login Credentials</h3>
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Synced
                </div>
              </div>
              <CredentialItem label="Username" value="std_4829432" icon="content_copy" />
              <CredentialItem 
                label="Initial Password" 
                value={showPassword ? "Univ_2024_xP" : "••••••••••••"} 
                icon={showPassword ? "visibility_off" : "visibility"} 
                onIconClick={() => setShowPassword(!showPassword)}
              />
            </div>

            <div className="space-y-5 pt-2">
              <button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-2xl shadow-glow transition-all active:scale-[0.98] flex items-center justify-center gap-3">
                <span>Go to LMS Dashboard</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
              <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest">
                Last session sync: Today at 09:42 AM
              </p>
            </div>
          </div>

          <div className="w-full space-y-4">
            <h3 className="text-[10px] font-bold px-1 text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">Troubleshooting</h3>
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-slate-100 dark:border-gray-700 divide-y divide-slate-50 dark:divide-gray-700 overflow-hidden shadow-soft">
              <TroubleItem label="Having trouble logging in?" />
              <TroubleItem label="Reset your initial password" />
              <TroubleItem label="View system requirements" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const CredentialItem: React.FC<{ label: string; value: string; icon: string; onIconClick?: () => void }> = ({ label, value, icon, onIconClick }) => (
  <div className="group flex items-center justify-between bg-slate-50 dark:bg-gray-900/50 p-5 rounded-2xl border border-slate-100 dark:border-gray-700 hover:border-primary/20 transition-all">
    <div className="flex flex-col">
      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mb-1">{label}</span>
      <span className="font-bold text-secondary dark:text-white tracking-tight">{value}</span>
    </div>
    <button onClick={onIconClick} className="size-11 flex items-center justify-center rounded-xl text-slate-400 hover:text-primary hover:bg-white dark:hover:bg-gray-800 transition-all shadow-sm">
      <span className="material-symbols-outlined text-[20px]">{icon}</span>
    </button>
  </div>
);

const TroubleItem: React.FC<{ label: string }> = ({ label }) => (
  <button className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 dark:hover:bg-gray-700/50 transition-colors group">
    <span className="text-sm font-bold text-secondary dark:text-white group-hover:text-primary">{label}</span>
    <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
  </button>
);

export default LMSActivationPage;
