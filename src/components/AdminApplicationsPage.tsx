import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';

interface AdminApplicationsPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

interface Application {
  id: string;
  name: string;
  program: string;
  submitted: string;
  status: 'pending' | 'review' | 'approved' | 'rejected';
  documents: number;
  completeness: number;
}

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

const AdminApplicationsPage: React.FC<AdminApplicationsPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [toasts, setToasts] = useState<Toast[]>([]);

  const applications: Application[] = [
    { id: '1024', name: 'Emma Wilson', program: 'Computer Science', submitted: '2024-02-18', status: 'pending', documents: 8, completeness: 90 },
    { id: '1025', name: 'Michael Chen', program: 'Business Admin', submitted: '2024-02-17', status: 'review', documents: 10, completeness: 100 },
    { id: '1026', name: 'Sarah Johnson', program: 'Engineering', submitted: '2024-02-16', status: 'approved', documents: 12, completeness: 100 },
    { id: '1027', name: 'David Lee', program: 'Data Science', submitted: '2024-02-15', status: 'rejected', documents: 6, completeness: 60 },
    { id: '1028', name: 'Lisa Zhang', program: 'Computer Science', submitted: '2024-02-14', status: 'pending', documents: 7, completeness: 85 },
    { id: '1029', name: 'James Rodriguez', program: 'Business Admin', submitted: '2024-02-13', status: 'review', documents: 9, completeness: 95 },
  ];

  // Toast management functions
  const addToast = (message: string, type: Toast['type'] = 'info', duration: number = 4000) => {
    const id = Date.now().toString();
    const newToast: Toast = { id, message, type, duration };
    
    setToasts(prev => [...prev, newToast]);

    // Auto-dismiss toast
    setTimeout(() => {
      removeToast(id);
    }, duration);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const getToastStyles = (type: Toast['type']) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200';
      case 'error':
        return 'bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200';
      case 'warning':
        return 'bg-amber-50 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200';
      case 'info':
      default:
        return 'bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200';
    }
  };

  const getToastIcon = (type: Toast['type']) => {
    switch (type) {
      case 'success':
        return 'check_circle';
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      case 'info':
      default:
        return 'info';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'pending': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case 'review': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'rejected': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return 'check_circle';
      case 'pending': return 'pending_actions';
      case 'review': return 'rate_review';
      case 'rejected': return 'cancel';
      default: return 'help';
    }
  };

  const filteredApplications = applications.filter(app => {
    const matchesFilter = selectedFilter === 'all' || app.status === selectedFilter;
    const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         app.program.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.id.includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  const getStatusCounts = () => {
    return {
      total: applications.length,
      pending: applications.filter(app => app.status === 'pending').length,
      approved: applications.filter(app => app.status === 'approved').length,
      rejected: applications.filter(app => app.status === 'rejected').length,
      review: applications.filter(app => app.status === 'review').length,
    };
  };

  const statusCounts = getStatusCounts();

  const handleReviewApplication = (applicationId: string) => {
    // Navigate to application review page
    navigate(`/admin/applications/${applicationId}`);
  };

  const handleQuickAction = (applicationId: string, action: 'approve' | 'reject') => {
    // In a real app, this would make an API call
    console.log(`${action} application ${applicationId}`);
    
    const actionText = action === 'approve' ? 'approved' : 'rejected';
    const toastType = action === 'approve' ? 'success' : 'error';
    
    addToast(
      `Application #${applicationId} has been ${actionText} successfully`,
      toastType,
      3000
    );
  };

  const handleBulkAction = (action: string) => {
    console.log(`Bulk action: ${action}`);
    
    const selectedCount = filteredApplications.filter(app => app.status === 'pending').length;
    const actionText = action === 'approve' ? 'approved' : 'rejected';
    const toastType = action === 'approve' ? 'success' : 'warning';
    
    addToast(
      `Bulk ${action} initiated for ${selectedCount} applications`,
      toastType,
      4000
    );
  };

  const handleExportData = () => {
    console.log('Exporting application data...');
    addToast(
      'Application data export started. You will receive an email when ready.',
      'info',
      5000
    );
  };

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <AdminSidebar 
        isDarkMode={isDarkMode} 
        activePage="admin-applications" 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onLogout={onLogout} 
      />
      
      {/* Toast Container - Mobile-optimized positioning */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 sm:left-auto sm:right-4 sm:translate-x-0 z-[100] flex flex-col gap-2 w-[calc(100%-2rem)] sm:w-96 max-w-md pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`${getToastStyles(toast.type)} border rounded-xl p-3 sm:p-4 shadow-lg backdrop-blur-sm pointer-events-auto transform transition-all duration-300 ease-out animate-in slide-in-from-top-2 fade-in`}
          >
            <div className="flex items-start gap-2 sm:gap-3">
              <span className={`material-symbols-outlined text-lg sm:text-xl flex-shrink-0 mt-0.5 ${
                toast.type === 'success' ? 'text-green-600 dark:text-green-400' :
                toast.type === 'error' ? 'text-red-600 dark:text-red-400' :
                toast.type === 'warning' ? 'text-amber-600 dark:text-amber-400' :
                'text-blue-600 dark:text-blue-400'
              }`}>
                {getToastIcon(toast.type)}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-medium leading-relaxed break-words">
                  {toast.message}
                </p>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="flex-shrink-0 p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                aria-label="Dismiss notification"
              >
                <span className="material-symbols-outlined text-sm sm:text-base opacity-60 hover:opacity-100">
                  close
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <main className="flex-1 flex flex-col lg:ml-64 transition-all duration-300 pb-20 lg:pb-0">
        {/* Mobile-optimized header */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-3 py-3 sm:px-4 sm:py-4 md:px-8 md:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden text-secondary dark:text-white p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Open sidebar"
            >
              <span className="material-symbols-outlined text-xl sm:text-2xl">menu</span>
            </button>
            <div className="flex flex-col min-w-0">
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-secondary dark:text-white truncate">Application Reviews</h1>
              <p className="text-[10px] sm:text-xs font-medium text-slate-500 dark:text-slate-400 hidden sm:block">Review and manage student applications</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <button 
              onClick={handleExportData}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              <span className="hidden md:inline">Export</span>
            </button>
            <button 
              onClick={toggleTheme} 
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="Toggle theme"
            >
              <span className="material-symbols-outlined text-[18px] sm:text-[20px]">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 sm:gap-6 p-3 sm:p-4 md:p-8">
          {/* Mobile-optimized stats grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-3 sm:p-4 md:p-5 shadow-soft border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Total</span>
                <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-lg sm:text-xl">assignment</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-secondary dark:text-white">{statusCounts.total}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-3 sm:p-4 md:p-5 shadow-soft border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Pending</span>
                <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-lg sm:text-xl">pending_actions</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-secondary dark:text-white">{statusCounts.pending}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-3 sm:p-4 md:p-5 shadow-soft border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Approved</span>
                <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-lg sm:text-xl">check_circle</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-secondary dark:text-white">{statusCounts.approved}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-3 sm:p-4 md:p-5 shadow-soft border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Rejected</span>
                <span className="material-symbols-outlined text-red-600 dark:text-red-400 text-lg sm:text-xl">cancel</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-secondary dark:text-white">{statusCounts.rejected}</p>
            </div>
          </div>

          {/* Mobile-optimized filters and search */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-3 sm:p-4 md:p-6 shadow-soft border border-gray-100 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:items-center sm:justify-between">
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 flex-1">
                <div className="relative flex-1 sm:max-w-xs">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-[18px]">search</span>
                  <input
                    type="text"
                    placeholder="Search applications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 sm:py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {['all', 'pending', 'review', 'approved', 'rejected'].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setSelectedFilter(filter)}
                      className={`px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                        selectedFilter === filter
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {filter.charAt(0).toUpperCase() + filter.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleBulkAction('approve')}
                  className="px-3 py-1.5 sm:py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  Bulk Approve
                </button>
                <button
                  onClick={() => handleBulkAction('reject')}
                  className="px-3 py-1.5 sm:py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  Bulk Reject
                </button>
              </div>
            </div>
          </div>

          {/* Mobile-optimized applications list */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-soft border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-bold text-secondary dark:text-white">
                  Recent Applications ({filteredApplications.length})
                </h2>
                <button
                  onClick={handleExportData}
                  className="sm:hidden flex items-center gap-1 px-2 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">download</span>
                  Export
                </button>
              </div>
            </div>

            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredApplications.length === 0 ? (
                <div className="p-8 text-center">
                  <span className="material-symbols-outlined text-4xl text-gray-400 dark:text-gray-600 mb-2">search_off</span>
                  <p className="text-gray-500 dark:text-gray-400">No applications found matching your criteria.</p>
                </div>
              ) : (
                filteredApplications.map((app) => (
                  <div key={app.id} className="p-4 sm:p-6 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-3 sm:gap-4">
                      {/* Mobile-optimized user info */}
                      <div className="flex items-center gap-3 sm:gap-4 flex-1">
                        <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-semibold text-sm sm:text-base flex-shrink-0">
                          {app.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm sm:text-base text-secondary dark:text-white truncate">{app.name}</h3>
                          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 truncate">{app.program}</p>
                        </div>
                      </div>

                      {/* Mobile-optimized application details */}
                      <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-start sm:items-center gap-2 sm:gap-3 lg:gap-4">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <span className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400">ID:</span>
                          <span className="font-mono text-xs sm:text-sm font-semibold text-secondary dark:text-white">#{app.id}</span>
                        </div>
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <span className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400">Submitted:</span>
                          <span className="text-xs sm:text-sm text-secondary dark:text-white">{app.submitted}</span>
                        </div>
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <span className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400">Progress:</span>
                          <div className="flex items-center gap-1">
                            <div className="w-16 sm:w-20 h-1.5 sm:h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-indigo-600 to-purple-600" style={{ width: `${app.completeness}%` }}></div>
                            </div>
                            <span className="text-[10px] sm:text-xs font-semibold text-slate-600 dark:text-slate-400">{app.completeness}%</span>
                          </div>
                        </div>
                        
                        {/* Status and actions */}
                        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                          <span className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold flex items-center gap-1 ${getStatusColor(app.status)}`}>
                            <span className="material-symbols-outlined text-[12px] sm:text-[14px]">{getStatusIcon(app.status)}</span>
                            {app.status}
                          </span>
                          
                          {/* Action buttons */}
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            {app.status === 'pending' && (
                              <>
                                <button 
                                  onClick={() => handleQuickAction(app.id, 'approve')}
                                  className="p-1.5 sm:p-2 rounded-lg bg-green-600 hover:bg-green-700 text-white transition-colors"
                                  title="Quick approve"
                                >
                                  <span className="material-symbols-outlined text-[14px] sm:text-[16px]">check</span>
                                </button>
                                <button 
                                  onClick={() => handleQuickAction(app.id, 'reject')}
                                  className="p-1.5 sm:p-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition-colors"
                                  title="Quick reject"
                                >
                                  <span className="material-symbols-outlined text-[14px] sm:text-[16px]">close</span>
                                </button>
                              </>
                            )}
                            <button 
                              onClick={() => handleReviewApplication(app.id)}
                              className="px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                            >
                              Review
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminApplicationsPage;