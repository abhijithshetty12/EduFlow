
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';

interface DashboardPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <Sidebar 
        isDarkMode={isDarkMode} 
        activePage="dashboard" 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onLogout={onLogout} 
      />
      
      <main className="flex-1 flex flex-col lg:ml-64 transition-all duration-300 pb-20 lg:pb-0">
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-4 py-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden text-secondary dark:text-white p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold tracking-tight text-secondary dark:text-white">Welcome, Alex!</h1>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Computer Science • Fall 2024</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex h-10 w-64 items-center rounded-xl bg-slate-100 dark:bg-slate-800 px-3 border border-transparent focus-within:border-primary/30 transition-all">
              <span className="material-symbols-outlined text-slate-400">search</span>
              <input className="w-full bg-transparent border-none px-2 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-0" placeholder="Search tasks..." type="text"/>
            </div>
            <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full border-2 border-white bg-red-500 dark:border-slate-900"></span>
            </button>
            <button onClick={toggleTheme} className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-8 animate-in fade-in duration-500 slide-in-from-bottom-2">
          {/* Urgent Action Card */}
          <section className="relative overflow-hidden rounded-xl border-2 border-red-500 bg-white dark:bg-gray-800 p-5 shadow-soft group hover:scale-[1.01] transition-transform">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-red-50 dark:bg-red-900/20 group-hover:scale-110 transition-transform"></div>
            <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/30">
                  <span className="material-symbols-outlined text-2xl">priority_high</span>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-secondary dark:text-white">Submit Visa Docs</h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Your application is on hold until documents are verified.</p>
                </div>
              </div>
              <button onClick={() => navigate('/documents')} className="w-full shrink-0 rounded-lg bg-red-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-red-500 transition-all sm:w-auto">
                Upload Now
              </button>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="flex flex-col gap-6 lg:col-span-2">
              {/* Tracker */}
              <div className="rounded-xl bg-white dark:bg-gray-800 p-6 shadow-soft border border-gray-100 dark:border-gray-700">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-bold text-secondary dark:text-white">Onboarding Health</h3>
                  <button onClick={() => navigate('/documents')} className="text-xs font-bold text-primary hover:underline">View Details</button>
                </div>
                <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
                  <div className="relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-slate-50 dark:bg-slate-700">
                    <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
                      <circle className="text-slate-200 dark:text-slate-600" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                      <circle className="text-primary" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="62.8" strokeLinecap="round" strokeWidth="8"></circle>
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-2xl font-bold text-secondary dark:text-white">75%</span>
                      <span className="text-[10px] uppercase text-slate-400">Good</span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-4">
                    <p className="text-sm font-medium text-secondary dark:text-white">Current Stage: <span className="text-primary">Visa Processing</span></p>
                    <div className="relative flex items-center justify-between pt-2">
                      <div className="absolute top-1/2 left-0 h-1 w-full -translate-y-1/2 rounded bg-slate-100 dark:bg-slate-700"></div>
                      <div className="absolute top-1/2 left-0 h-1 w-1/2 -translate-y-1/2 rounded bg-primary"></div>
                      <StatusCircle active label="Admission" completed />
                      <StatusCircle active label="Visa" />
                      <StatusCircle label="Compliance" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Tasks */}
              <div className="flex flex-col gap-4">
                <h3 className="font-bold text-secondary dark:text-white">Priority Pulse</h3>
                <TaskCard 
                  icon="payments" 
                  title="Pay Tuition Deposit" 
                  timeLeft="23h 59m left" 
                  category="Finance" 
                  color="orange" 
                  onClick={() => navigate('/payments')}
                />
                <TaskCard 
                  icon="apartment" 
                  title="Select Dormitory" 
                  dueDate="Due in 2 days" 
                  category="Housing" 
                  color="indigo" 
                  onClick={() => navigate('/hostel')}
                />
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {/* AI Insights */}
              <div className="overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 to-blue-50/50 dark:from-primary/20 dark:to-gray-800 border border-primary/20 p-5">
                <div className="mb-3 flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
                  <span className="text-xs font-bold uppercase tracking-wider">AI Insights</span>
                </div>
                <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
                  "Completing your <span className="font-bold text-primary">fee payment</span> today will unlock early access to course registration."
                </p>
              </div>

              {/* Deadlines */}
              <div className="rounded-xl bg-white dark:bg-gray-800 p-6 shadow-soft border border-gray-100 dark:border-gray-700">
                <h3 className="mb-4 font-bold text-secondary dark:text-white">Upcoming Deadlines</h3>
                <div className="flex flex-col gap-4">
                  <DeadlineItem date="OCT 12" title="Orientation Day 1" />
                  <DeadlineItem date="OCT 15" title="Registration" active />
                  <DeadlineItem date="OCT 20" title="Housing Allocation" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 w-full items-center justify-around border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-gray-900 px-4 sm:hidden">
        <MobileTab icon="grid_view" label="Home" active onClick={() => navigate('/dashboard')} />
        <MobileTab icon="description" label="Docs" onClick={() => navigate('/documents')} />
        <div className="relative -top-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-glow">
          <span className="material-symbols-outlined text-3xl">add</span>
        </div>
        <MobileTab icon="payments" label="Pay" onClick={() => navigate('/payments')} />
        <MobileTab icon="book" label="Courses" onClick={() => navigate('/courses')} />
      </nav>
    </div>
  );
};

const StatusCircle: React.FC<{ label: string; completed?: boolean; active?: boolean }> = ({ label, completed, active }) => (
  <div className="relative z-10 flex flex-col items-center gap-2">
    <div className={`flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-white dark:ring-gray-800 ${
      completed ? 'bg-primary text-white' : active ? 'bg-primary text-white shadow-glow' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
    }`}>
      {completed && <span className="material-symbols-outlined text-[14px]">check</span>}
    </div>
    <span className={`text-[10px] font-bold ${active || completed ? 'text-secondary dark:text-white' : 'text-slate-400'}`}>{label}</span>
  </div>
);

const TaskCard: React.FC<{ icon: string; title: string; timeLeft?: string; dueDate?: string; category: string; color: string; onClick?: () => void }> = ({ 
  icon, title, timeLeft, dueDate, category, color, onClick 
}) => {
  const colors: any = {
    orange: 'bg-orange-100 text-orange-600',
    indigo: 'bg-indigo-100 text-indigo-600',
    green: 'bg-green-100 text-green-600',
  };
  return (
    <div onClick={onClick} className="flex items-center justify-between rounded-xl bg-white dark:bg-gray-800 p-4 border border-transparent hover:border-primary/20 hover:shadow-soft transition-all cursor-pointer">
      <div className="flex items-center gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors[color]}`}>
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-sm text-secondary dark:text-white">{title}</span>
          <span className="text-[10px] text-slate-500 font-medium">{timeLeft || dueDate} • {category}</span>
        </div>
      </div>
      <span className="material-symbols-outlined text-slate-300">chevron_right</span>
    </div>
  );
};

const DeadlineItem: React.FC<{ date: string; title: string; active?: boolean }> = ({ date, title, active }) => (
  <div className={`flex gap-3 border-l-2 pl-3 ${active ? 'border-primary' : 'border-slate-200 dark:border-slate-700'}`}>
    <div className="flex flex-col">
      <span className={`text-[10px] font-bold ${active ? 'text-primary' : 'text-slate-400'}`}>{date}</span>
      <span className="text-sm font-bold text-secondary dark:text-white leading-none mt-1">{title}</span>
    </div>
  </div>
);

const MobileTab: React.FC<{ icon: string; label: string; active?: boolean; onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center gap-1 ${active ? 'text-primary' : 'text-slate-400'}`}>
    <span className="material-symbols-outlined text-2xl">{icon}</span>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default DashboardPage;
