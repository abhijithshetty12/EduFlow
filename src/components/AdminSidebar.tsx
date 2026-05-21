import React from 'react';
import { useNavigate } from 'react-router-dom';

interface AdminSidebarProps {
  isDarkMode: boolean;
  activePage: string;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onLogout: () => void;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ isDarkMode, activePage, isOpen, setIsOpen, onLogout }) => {
  const navigate = useNavigate();

  const menuItems = [
    { id: 'admin-dashboard', icon: 'dashboard', label: 'Dashboard', path: '/admin/dashboard' },
    { id: 'admin-users', icon: 'group', label: 'User Management', path: '/admin/users' },
    { id: 'admin-applications', icon: 'assignment', label: 'Applications', path: '/admin/applications' },
    { id: 'admin-documents', icon: 'folder_open', label: 'Document Review', path: '/admin/documents' },
    { id: 'admin-payments', icon: 'account_balance', label: 'Payments', path: '/admin/payments' },
    { id: 'admin-courses', icon: 'menu_book', label: 'Course Management', path: '/admin/courses' },
    { id: 'admin-hostel', icon: 'apartment', label: 'Hostel Allocation', path: '/admin/hostel' },
    { id: 'admin-analytics', icon: 'analytics', label: 'Analytics', path: '/admin/analytics' },
    { id: 'admin-reports', icon: 'assessment', label: 'Reports', path: '/admin/reports' },
    { id: 'admin-notifications', icon: 'campaign', label: 'Notifications', path: '/admin/notifications' },
    { id: 'admin-settings', icon: 'tune', label: 'System Settings', path: '/admin/settings' },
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
            <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => navigate('/role-selection')}>
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-1.5 rounded-lg text-white">
                <span className="material-symbols-outlined text-2xl">admin_panel_settings</span>
              </div>
              <h1 className="font-display text-lg font-bold text-secondary dark:text-white tracking-tight">Admin Portal</h1>
            </div>
            
            <div className="flex flex-col">
              <p className="text-secondary dark:text-white text-xl font-bold tracking-tight">Admin User</p>
              <p className="text-gray-500 text-xs font-medium">System Administrator</p>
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
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg' 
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
            <div className="bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 p-4 rounded-xl border border-amber-200 dark:border-amber-800/50">
              <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined text-amber-600 dark:text-amber-500 text-[18px]">shield</span>
                <p className="font-bold text-[10px] text-amber-700 dark:text-amber-400">SECURE MODE</p>
              </div>
              <p className="text-[10px] text-amber-800 dark:text-amber-300 mb-2 leading-relaxed">All actions are logged and monitored.</p>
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

export default AdminSidebar;
