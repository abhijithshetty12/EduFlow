
import React, { useState } from 'react';
import Sidebar from './Sidebar';

interface ProfileInsightsPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const ProfileInsightsPage: React.FC<ProfileInsightsPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <Sidebar 
        isDarkMode={isDarkMode} 
        activePage="profile" 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onLogout={onLogout} 
      />

      <main className="flex-1 flex flex-col lg:ml-64 relative pb-20 transition-all duration-300">
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-secondary dark:text-white"><span className="material-symbols-outlined">menu</span></button>
            <h1 className="text-2xl font-bold tracking-tight text-secondary dark:text-white">Profile & Insights</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"><span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span></button>
            <div className="size-10 rounded-full border border-slate-200 overflow-hidden"><img src="https://picsum.photos/seed/alex/100/100" alt="Alex" /></div>
          </div>
        </header>

        <div className="p-6 space-y-8 max-w-6xl mx-auto w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Student Info */}
            <section className="lg:col-span-7 bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-soft border border-slate-100 dark:border-gray-700">
              <div className="p-8 flex flex-col sm:flex-row items-center gap-8 border-b border-slate-50 dark:border-gray-700">
                <div className="relative group cursor-pointer shrink-0">
                  <div className="size-24 rounded-full border-4 border-slate-50 dark:border-gray-700 overflow-hidden shadow-lg"><img src="https://picsum.photos/seed/alex/100/100" alt="Alex" /></div>
                  <div className="absolute bottom-0 right-0 size-8 bg-primary text-white rounded-full flex items-center justify-center border-2 border-white dark:border-gray-800 shadow-md transition-transform group-hover:scale-110"><span className="material-symbols-outlined text-sm">photo_camera</span></div>
                </div>
                <div className="text-center sm:text-left flex-1">
                  <h3 className="text-2xl font-bold text-secondary dark:text-white">ADM-2024-882</h3>
                  <p className="text-sm font-medium text-slate-500 mt-1 uppercase tracking-widest">B.Sc. Computer Science • Undergrad</p>
                  <button className="mt-5 px-6 py-2 bg-primary text-white text-[10px] font-bold rounded-full shadow-glow hover:bg-primary-dark transition-all uppercase tracking-widest">Edit Profile</button>
                </div>
              </div>
              <div className="p-8 grid grid-cols-2 gap-y-8 gap-x-10">
                <InfoBox label="Full Name" value="Alex Chen" />
                <InfoBox label="Major" value="Computer Science" />
                <InfoBox label="Email" value="alex.c@university.edu" />
                <InfoBox label="Intake Year" value="Fall 2024" />
              </div>
            </section>

            {/* Health Score */}
            <section className="lg:col-span-5 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-soft border border-slate-100 dark:border-gray-700 flex flex-col">
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Onboarding Health</h2>
                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full uppercase tracking-widest">Improving</span>
              </div>
              <div className="flex-1 flex items-center gap-10">
                <div className="relative size-32 flex items-center justify-center rounded-full shrink-0 shadow-lg">
                  <svg className="size-full -rotate-90" viewBox="0 0 100 100">
                    <circle className="text-slate-100 dark:text-gray-700" cx="50" cy="50" fill="transparent" r="44" stroke="currentColor" strokeWidth="8"></circle>
                    <circle className="text-primary" cx="50" cy="50" fill="transparent" r="44" stroke="currentColor" strokeDasharray="276.46" strokeDashoffset="49.76" strokeLinecap="round" strokeWidth="8"></circle>
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-secondary dark:text-white">82%</span>
                    <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Score</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400 leading-relaxed">Your status is <span className="text-primary font-bold">Excellent</span>. You are in the top 10% of your cohort.</p>
                  <button className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest hover:underline">View Breakdown <span className="material-symbols-outlined text-[16px]">arrow_forward</span></button>
                </div>
              </div>
            </section>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <section className="lg:col-span-8 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-soft border border-slate-100 dark:border-gray-700">
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-2"><span className="material-symbols-outlined text-base">psychology</span> Digital Twin Analytics</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-50 dark:bg-gray-900/50 p-6 rounded-2xl border border-slate-100 dark:border-gray-700">
                  <p className="text-[9px] font-bold text-slate-500 mb-4 tracking-widest uppercase">Delay Risk Prediction</p>
                  <div className="flex items-end gap-3 mb-4">
                    <span className="text-4xl font-bold text-emerald-500 leading-none">15%</span>
                    <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mb-1">Low Risk</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: '15%' }}></div>
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-gray-900/50 p-6 rounded-2xl border border-slate-100 dark:border-gray-700 flex flex-col justify-center">
                  <p className="text-[9px] font-bold text-slate-500 mb-4 tracking-widest uppercase">Predicted Finish</p>
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-primary text-[32px]">event_upcoming</span>
                    <span className="text-lg font-bold text-secondary dark:text-white leading-tight">Sept 12, 2024</span>
                  </div>
                  <p className="text-[9px] text-slate-400 mt-3 italic font-medium">Based on current task velocity</p>
                </div>
              </div>
              <div className="mt-10 pt-10 border-t border-slate-50 dark:border-gray-700">
                <div className="flex items-center justify-between mb-8">
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Completion Velocity</p>
                  <span className="text-[9px] font-bold text-slate-400 bg-slate-50 dark:bg-gray-900/50 px-3 py-1 rounded-full uppercase tracking-widest">Last 7 Days</span>
                </div>
                <div className="w-full h-32 flex items-end justify-between px-2 gap-3">
                  {[50, 30, 70, 50, 85, 60, 100].map((h, i) => (
                    <div key={i} className={`flex-1 rounded-t-lg transition-all duration-1000 delay-${i * 100} ${i === 6 ? 'bg-primary shadow-glow' : 'bg-primary/20'}`} style={{ height: `${h}%` }}></div>
                  ))}
                </div>
              </div>
            </section>

            <div className="lg:col-span-4 flex flex-col gap-8">
              <section className="bg-primary/5 dark:bg-primary/10 rounded-2xl p-8 border-2 border-primary/20 relative overflow-hidden shrink-0 shadow-soft">
                <div className="absolute -right-6 -top-6 text-primary/10 opacity-20"><span className="material-symbols-outlined text-[120px]">auto_awesome</span></div>
                <div className="relative z-10 flex flex-col gap-5">
                  <div className="size-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30"><span className="material-symbols-outlined text-white text-[24px]">magic_button</span></div>
                  <div>
                    <h3 className="font-bold text-primary text-lg mb-2">AI Recommendation</h3>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed">Complete <span className="font-extrabold text-secondary dark:text-white underline underline-offset-4 decoration-primary">hostel payment</span> to increase score by <span className="font-bold text-primary">8%</span>.</p>
                  </div>
                </div>
              </section>

              <section className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-soft border border-slate-100 dark:border-gray-700 flex-1">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Activity</h2>
                  <button className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">See All</button>
                </div>
                <div className="space-y-8">
                  <ActivityItem icon="task_alt" title="Verification Complete" time="2h ago" color="green" />
                  <ActivityItem icon="upload_file" title="Receipt Uploaded" time="Yesterday" color="blue" />
                  <ActivityItem icon="description" title="Enrollment Terms" time="Aug 20" color="gray" />
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const InfoBox: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div>
    <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">{label}</label>
    <p className="text-sm font-bold text-secondary dark:text-white">{value}</p>
  </div>
);

const ActivityItem: React.FC<{ icon: string; title: string; time: string; color: string }> = ({ icon, title, time, color }) => (
  <div className="flex items-start gap-4">
    <div className={`size-10 rounded-xl flex items-center justify-center shrink-0 ${color === 'green' ? 'bg-green-50 text-green-600' : color === 'blue' ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-400'}`}><span className="material-symbols-outlined text-[22px]">{icon}</span></div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-bold text-secondary dark:text-white truncate leading-tight">{title}</p>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{time}</p>
    </div>
  </div>
);

export default ProfileInsightsPage;
