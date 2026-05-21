
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';

interface SettingsPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
  onBack: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ isDarkMode, toggleTheme, onLogout, onBack }) => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <Sidebar 
        isDarkMode={isDarkMode} 
        activePage="settings" 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onLogout={onLogout} 
      />

      <main className="flex-1 flex flex-col lg:ml-64 relative pb-20 transition-all duration-300">
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-gray-800 rounded-full transition-all"><span className="material-symbols-outlined">arrow_back</span></button>
            <h1 className="text-2xl font-bold tracking-tight text-secondary dark:text-white">Settings</h1>
          </div>
          <button className="text-primary font-bold text-sm px-6 py-2 rounded-full border-2 border-primary/20 hover:bg-primary/5 transition-all">Save Changes</button>
        </header>

        <div className="max-w-3xl mx-auto px-6 py-12 space-y-10 w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
          <section className="flex flex-col items-center text-center gap-5">
            <div className="relative group cursor-pointer">
              <div className="size-28 rounded-full border-4 border-white dark:border-gray-800 overflow-hidden shadow-2xl"><img src="https://picsum.photos/seed/alex/200/200" alt="Alex" /></div>
              <button className="absolute bottom-0 right-0 bg-primary text-white p-2.5 rounded-full border-2 border-white dark:border-gray-800 shadow-lg transform transition-transform group-hover:scale-110"><span className="material-symbols-outlined text-[18px]">photo_camera</span></button>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-secondary dark:text-white">Alex Johnson</h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">alex.j@university.edu • Computer Science</p>
            </div>
          </section>

          <div className="space-y-10">
            <SettingsGroup title="Notifications">
              <SettingsToggle icon="mail" title="Email Notifications" sub="Course updates & grades" checked={true} color="blue" />
              <SettingsToggle icon="sms" title="SMS Alerts" sub="Deadline reminders" checked={false} color="green" />
              <SettingsToggle icon="notifications_active" title="In-app Badges" sub="Real-time activity" checked={true} color="orange" />
            </SettingsGroup>

            <SettingsGroup title="Preferences">
              <div className="p-5 flex items-center justify-between border-b border-slate-50 dark:border-gray-700/50">
                <div className="flex items-center gap-4">
                  <div className="size-11 rounded-xl bg-slate-50 dark:bg-gray-900/50 flex items-center justify-center text-slate-500"><span className="material-symbols-outlined">language</span></div>
                  <p className="font-bold text-sm text-secondary dark:text-white">Language</p>
                </div>
                <select className="bg-slate-50 dark:bg-gray-900/50 border-none rounded-xl py-2 pl-4 pr-10 text-xs font-bold text-slate-500 focus:ring-1 focus:ring-primary">
                  <option>English (US)</option>
                  <option>Spanish</option>
                  <option>French</option>
                </select>
              </div>
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="size-11 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600"><span className="material-symbols-outlined">dark_mode</span></div>
                  <p className="font-bold text-sm text-secondary dark:text-white">Dark Mode</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={isDarkMode} onChange={toggleTheme} className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </SettingsGroup>

            <SettingsGroup title="Privacy & Security">
              <SettingsLink icon="shield_person" title="Privacy Settings" color="purple" />
              <SettingsLink icon="lock" title="Two-Factor Auth" badge="Active" color="red" />
            </SettingsGroup>
          </div>

          <div className="pt-10 flex flex-col gap-6 items-center">
            <button className="w-full py-4 bg-white dark:bg-gray-800 text-red-600 font-bold rounded-2xl flex items-center justify-center gap-3 border border-red-50 dark:border-red-900/20 shadow-soft hover:bg-red-50 transition-all active:scale-[0.98]">
              <span className="material-symbols-outlined">delete_forever</span>
              Deactivate Account
            </button>
            <div className="opacity-40 text-center space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-widest">Student Portal</p>
              <p className="text-[9px] font-medium text-slate-500">Version 2.4.1 (Build 108)</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const SettingsGroup: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="space-y-4">
    <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] px-1">{title}</h3>
    <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-soft border border-slate-50 dark:border-gray-700 flex flex-col divide-y divide-slate-50 dark:divide-gray-700/50">
      {children}
    </div>
  </div>
);

const SettingsToggle: React.FC<{ icon: string; title: string; sub: string; checked: boolean; color: string }> = ({ icon, title, sub, checked, color }) => {
  const colors: any = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    orange: 'bg-orange-50 text-orange-600'
  };
  return (
    <div className="flex items-center justify-between p-5">
      <div className="flex items-center gap-4">
        <div className={`size-11 rounded-xl flex items-center justify-center ${colors[color]}`}><span className="material-symbols-outlined text-[22px]">{icon}</span></div>
        <div><p className="font-bold text-sm text-secondary dark:text-white leading-tight">{title}</p><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{sub}</p></div>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" checked={checked} readOnly className="sr-only peer" />
        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
      </label>
    </div>
  );
};

const SettingsLink: React.FC<{ icon: string; title: string; badge?: string; color: string }> = ({ icon, title, badge, color }) => {
  const colors: any = {
    purple: 'bg-purple-50 text-purple-600',
    red: 'bg-red-50 text-red-600'
  };
  return (
    <div className="flex items-center justify-between p-5 hover:bg-slate-50 dark:hover:bg-gray-900/50 cursor-pointer transition-colors">
      <div className="flex items-center gap-4">
        <div className={`size-11 rounded-xl flex items-center justify-center ${colors[color]}`}><span className="material-symbols-outlined text-[22px]">{icon}</span></div>
        <span className="font-bold text-sm text-secondary dark:text-white">{title}</span>
      </div>
      <div className="flex items-center gap-3">
        {badge && <span className="text-[9px] font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full uppercase tracking-widest">{badge}</span>}
        <span className="material-symbols-outlined text-slate-300">chevron_right</span>
      </div>
    </div>
  );
};

export default SettingsPage;
