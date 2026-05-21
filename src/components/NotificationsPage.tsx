
import React, { useState } from 'react';
import Sidebar from './Sidebar';

interface NotificationsPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const NotificationsPage: React.FC<NotificationsPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [selectedNotification, setSelectedNotification] = useState<any>(null);

  const notifications = [
    { id: 1, title: 'Fee Deadline Approaching', sub: '24 students haven\'t completed deposit.', type: 'Urgent', time: '2m ago', icon: 'error', color: 'red' },
    { id: 2, title: 'Document Verification Failed', sub: 'The High School Transcript is illegible.', type: 'Urgent', time: '1h ago', icon: 'warning', color: 'red' },
    { id: 3, title: 'New Course Added', sub: 'Advanced Onboarding Logic is now live.', type: 'System', time: '4h ago', icon: 'info', color: 'blue' },
    { id: 4, title: 'AI Analysis Available', sub: '15% increase in document rejections.', type: 'AI Insights', time: 'Yesterday', icon: 'auto_awesome', color: 'blue' },
  ];

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <Sidebar isDarkMode={isDarkMode} activePage="notifications" isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} onLogout={onLogout} />

      <main className="flex-1 flex flex-col lg:ml-64 relative pb-20 transition-all duration-300">
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-6 pt-10 pb-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-secondary dark:text-white"><span className="material-symbols-outlined">menu</span></button>
              <div className="size-11 rounded-2xl bg-cover bg-center border-2 border-white shadow-sm" style={{backgroundImage: 'url(https://picsum.photos/seed/admin/100/100)'}}></div>
              <div>
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Admin Portal</p>
                <h1 className="text-2xl font-black tracking-tight text-secondary dark:text-white">Notifications</h1>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={toggleTheme} className="p-2.5 rounded-2xl bg-white dark:bg-gray-800 shadow-soft border border-slate-100 dark:border-gray-700 transition-all active:scale-95"><span className="material-symbols-outlined text-[20px]">{isDarkMode ? 'light_mode' : 'dark_mode'}</span></button>
            </div>
          </div>

          <div className="relative mb-6">
            <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input className="w-full h-14 pl-14 pr-6 bg-white dark:bg-gray-800 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary shadow-soft" placeholder="Search across alerts and messages..." type="text"/>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {['All', 'Urgent', 'System', 'AI Insights'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${activeTab === tab ? 'bg-primary text-white shadow-glow' : 'bg-white dark:bg-gray-800 text-slate-500'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </header>

        <div className="p-6 space-y-6 max-w-3xl mx-auto w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Recent Alerts</h2>
            <button className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">Mark all read</button>
          </div>

          <div className="space-y-4">
            {notifications.filter(n => activeTab === 'All' || n.type === activeTab).map(n => (
              <div 
                key={n.id}
                onClick={() => setSelectedNotification(n)}
                className={`bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-soft border-l-4 transition-all active:scale-[0.98] cursor-pointer group ${n.color === 'red' ? 'border-red-500' : 'border-primary'}`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <span className={`material-symbols-outlined text-lg ${n.color === 'red' ? 'text-red-500' : 'text-primary'}`}>{n.icon}</span>
                    <h3 className="font-bold text-secondary dark:text-white leading-tight">{n.title}</h3>
                  </div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 dark:bg-gray-900 px-2 py-1 rounded-lg">{n.time}</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-1">{n.sub}</p>
                <div className="flex items-center justify-between mt-5">
                  <button className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase tracking-widest group-hover:underline">View Details <span className="material-symbols-outlined text-[14px]">chevron_right</span></button>
                  <div className="size-2 rounded-full bg-primary shadow-glow"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed View Drawer */}
        {selectedNotification && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="w-full max-w-xl bg-white dark:bg-gray-900 rounded-t-[2.5rem] shadow-2xl flex flex-col max-h-[85vh] animate-in slide-in-from-bottom-full duration-500 ease-out">
              <div className="flex justify-center py-4"><div className="w-12 h-1.5 bg-slate-200 dark:bg-gray-700 rounded-full"></div></div>
              <div className="px-8 pb-6 border-b border-slate-50 dark:border-gray-800">
                <div className="flex justify-between items-center mb-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${selectedNotification.color === 'red' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>{selectedNotification.type}</span>
                  <button onClick={() => setSelectedNotification(null)} className="p-2 text-slate-400 hover:bg-slate-50 dark:hover:bg-gray-800 rounded-full"><span className="material-symbols-outlined">close</span></button>
                </div>
                <h3 className="text-2xl font-black text-secondary dark:text-white leading-tight">{selectedNotification.title}</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Sent {selectedNotification.time}</p>
              </div>
              <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar">
                <section>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3">Issue Description</h4>
                  <p className="text-secondary dark:text-white leading-relaxed text-sm">{selectedNotification.sub} Please take immediate action to ensure your onboarding remains on schedule.</p>
                </section>
                <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10 flex items-center justify-between transition-colors hover:bg-primary/10 cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="size-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><span className="material-symbols-outlined">folder_shared</span></div>
                    <div><p className="text-sm font-bold text-primary">Related Action</p><p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Go to Student Portal</p></div>
                  </div>
                  <span className="material-symbols-outlined text-primary">chevron_right</span>
                </div>
              </div>
              <div className="p-8 border-t border-slate-50 dark:border-gray-800 bg-white dark:bg-gray-900">
                <button className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-glow active:scale-95 transition-all">Resolve Now</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default NotificationsPage;
