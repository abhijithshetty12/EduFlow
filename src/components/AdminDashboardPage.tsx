import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';

interface AdminDashboardPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const stats = [
    { label: 'Total Students', value: '1,284', change: '+12%', icon: 'group', color: 'blue' },
    { label: 'Pending Applications', value: '47', change: '+5', icon: 'pending_actions', color: 'amber' },
    { label: 'Documents to Review', value: '156', change: '+23', icon: 'description', color: 'purple' },
    { label: 'Active Issues', value: '8', change: '-3', icon: 'warning', color: 'red' },
  ];

  const recentApplications = [
    { id: '1', name: 'Emma Wilson', program: 'Computer Science', status: 'pending', date: '2 hours ago', avatar: 'EW' },
    { id: '2', name: 'Michael Chen', program: 'Business Admin', status: 'approved', date: '5 hours ago', avatar: 'MC' },
    { id: '3', name: 'Sarah Johnson', program: 'Engineering', status: 'review', date: '1 day ago', avatar: 'SJ' },
    { id: '4', name: 'David Lee', program: 'Data Science', status: 'pending', date: '1 day ago', avatar: 'DL' },
  ];

  const pendingTasks = [
    { id: '1', title: 'Review visa documents for Emma Wilson', priority: 'high', dueDate: 'Today' },
    { id: '2', title: 'Approve hostel allocation for batch CS-2024', priority: 'medium', dueDate: 'Tomorrow' },
    { id: '3', title: 'Process payment refund for student #8821', priority: 'high', dueDate: 'Today' },
    { id: '4', title: 'Update course availability for Spring 2025', priority: 'low', dueDate: 'Next week' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'pending': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case 'review': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'medium': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case 'low': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <AdminSidebar 
        isDarkMode={isDarkMode} 
        activePage="admin-dashboard" 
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
              <h1 className="text-xl font-bold tracking-tight text-secondary dark:text-white">Admin Dashboard</h1>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Welcome back, Administrator</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex h-10 w-64 items-center rounded-xl bg-slate-100 dark:bg-slate-800 px-3 border border-transparent focus-within:border-indigo-500/30 transition-all">
              <span className="material-symbols-outlined text-slate-400">search</span>
              <input className="w-full bg-transparent border-none px-2 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-0" placeholder="Search students, applications..." type="text"/>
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

        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 sm:p-8 animate-in fade-in duration-500 slide-in-from-bottom-2">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-${stat.color}-100 dark:bg-${stat.color}-900/30`}>
                    <span className={`material-symbols-outlined text-${stat.color}-600 dark:text-${stat.color}-400 text-2xl`}>{stat.icon}</span>
                  </div>
                  <span className="text-xs font-semibold text-green-600 dark:text-green-400">{stat.change}</span>
                </div>
                <h3 className="text-2xl font-bold text-secondary dark:text-white mb-1">{stat.value}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Applications */}
            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-secondary dark:text-white">Recent Applications</h2>
                <button onClick={() => navigate('/admin/applications')} className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">View All</button>
              </div>

              <div className="space-y-4">
                {recentApplications.map((app) => (
                  <div key={app.id} className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-semibold text-sm">
                      {app.avatar}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-secondary dark:text-white">{app.name}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{app.program}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                      <span className="text-xs text-slate-400">{app.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Tasks */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-secondary dark:text-white">Pending Tasks</h2>
                <span className="px-2.5 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs font-bold">{pendingTasks.length}</span>
              </div>

              <div className="space-y-3">
                {pendingTasks.map((task) => (
                  <div key={task.id} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    <div className="flex items-start gap-3 mb-2">
                      <input type="checkbox" className="mt-1 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                      <p className="text-sm font-medium text-secondary dark:text-white flex-1">{task.title}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-7">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getPriorityColor(task.priority)}`}>
                        {task.priority.toUpperCase()}
                      </span>
                      <span className="text-xs text-slate-400">{task.dueDate}</span>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-sm hover:from-indigo-700 hover:to-purple-700 transition-all">
                View All Tasks
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-gray-100 dark:border-gray-700">
            <h2 className="text-lg font-bold text-secondary dark:text-white mb-6">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button onClick={() => navigate('/admin/users')} className="flex flex-col items-center gap-3 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
                <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-3xl">person_add</span>
                <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">Add Student</span>
              </button>
              <button onClick={() => navigate('/admin/documents')} className="flex flex-col items-center gap-3 p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
                <span className="material-symbols-outlined text-purple-600 dark:text-purple-400 text-3xl">task</span>
                <span className="text-sm font-semibold text-purple-700 dark:text-purple-300">Review Docs</span>
              </button>
              <button onClick={() => navigate('/admin/reports')} className="flex flex-col items-center gap-3 p-4 rounded-xl bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-3xl">assessment</span>
                <span className="text-sm font-semibold text-green-700 dark:text-green-300">Generate Report</span>
              </button>
              <button onClick={() => navigate('/admin/notifications')} className="flex flex-col items-center gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors">
                <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-3xl">send</span>
                <span className="text-sm font-semibold text-amber-700 dark:text-amber-300">Send Notice</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboardPage;
