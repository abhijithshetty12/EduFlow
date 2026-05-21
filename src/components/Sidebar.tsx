
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface SidebarProps {
  isDarkMode: boolean;
  activePage: 'dashboard' | 'documents' | 'payments' | 'courses' | 'hostel' | 'settings' | 'schemes' | 'compliance' | 'profile' | 'roadmap' | 'lms' | 'notifications';
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isDarkMode, activePage, isOpen, setIsOpen, onLogout }) => {
  const navigate = useNavigate();

  const menuItems = [
    { id: 'dashboard', icon: 'grid_view', label: 'Dashboard', path: '/dashboard' },
    { id: 'roadmap', icon: 'map', label: 'Roadmap', path: '/roadmap' },
    { id: 'documents', icon: 'description', label: 'Documents', path: '/documents' },
    { id: 'payments', icon: 'payments', label: 'Payments', path: '/payments' },
    { id: 'courses', icon: 'book', label: 'Courses', path: '/courses' },
    { id: 'hostel', icon: 'bed', label: 'Hostel', path: '/hostel' },
    { id: 'schemes', icon: 'auto_awesome', label: 'Schemes', path: '/schemes' },
    { id: 'lms', icon: 'school', label: 'LMS Status', path: '/lms' },
    { id: 'compliance', icon: 'verified_user', label: 'Compliance', path: '/compliance' },
    { id: 'profile', icon: 'analytics', label: 'Insights', path: '/profile' },
    { id: 'notifications', icon: 'notifications', label: 'Notifications', path: '/notifications' },
    { id: 'settings', icon: 'settings', label: 'Settings', path: '/settings' },
  ];

  return (
    <>
      <div 
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
      ></div>

      <aside 
        className={`fixed top-0 left-0 z-50 h-screen w-64 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex h-full flex-col">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => navigate('/')}>
              <div className="bg-primary/10 p-1.5 rounded-lg text-primary">
                <span className="material-symbols-outlined text-2xl">school</span>
              </div>
              <h1 className="font-display text-lg font-bold text-secondary dark:text-white tracking-tight">StudentCmd</h1>
            </div>
            
            <div className="flex flex-col">
              <p className="text-secondary dark:text-white text-xl font-bold tracking-tight">Alex Chen</p>
              <p className="text-gray-500 text-xs font-medium">Student ID: #882910</p>
            </div>
          </div>

          <nav className="flex-1 px-4 space-y-1 overflow-y-auto no-scrollbar">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (item.path !== '#') navigate(item.path);
                  setIsOpen(false);
                }}
                className={`flex h-10 w-full items-center gap-3 rounded-xl px-4 transition-all duration-200 ${
                  activePage === item.id 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-secondary dark:hover:text-white'
                }`}
              >
                <span className={`material-symbols-outlined text-[20px] ${activePage === item.id ? 'fill-current' : ''}`}>
                  {item.icon}
                </span>
                <span className="font-semibold text-xs">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="p-4 space-y-4">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-4 rounded-xl border border-primary/20">
              <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined text-primary text-[18px]">auto_awesome</span>
                <p className="font-bold text-[10px] text-primary">AI PRO</p>
              </div>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-2 leading-relaxed">AI-priority active.</p>
              <button className="w-full py-1.5 text-[9px] font-bold bg-primary text-white rounded-lg">Benefits</button>
            </div>

            <button 
              onClick={onLogout}
              className="flex h-10 w-full items-center gap-3 rounded-xl px-4 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
              <span className="font-semibold text-xs">Sign Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
