
import React, { useState } from 'react';
import Sidebar from './Sidebar';

interface DocumentsPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const DocumentsPage: React.FC<DocumentsPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <Sidebar 
        isDarkMode={isDarkMode} 
        activePage="documents" 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onLogout={onLogout} 
      />

      <main className="flex-1 flex flex-col lg:ml-64 relative pb-24 lg:pb-0 transition-all duration-300">
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-4 py-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden text-secondary dark:text-white p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold tracking-tight text-secondary dark:text-white">Document Verification</h1>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Manage and track your onboarding documentation</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
          </div>
        </header>

        <div className="p-4 lg:p-8 flex flex-col gap-6 max-w-7xl mx-auto w-full animate-in fade-in duration-500 slide-in-from-bottom-2">
          {/* Progress Section */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-end">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Onboarding Progress</span>
              <span className="text-sm font-bold text-secondary dark:text-white">Stage 2 of 7</span>
            </div>
            <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[28%] rounded-full transition-all duration-700"></div>
            </div>
            <p className="text-xs text-primary font-bold mt-1 uppercase tracking-wide">Next: Financial Aid Review</p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            <div className="xl:col-span-7 flex flex-col gap-6">
              {/* Upload Card */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-soft border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                  <h2 className="text-lg font-bold text-secondary dark:text-white">Upload Documents</h2>
                  <button className="text-primary text-sm font-bold hover:underline">History</button>
                </div>
                <div className="p-8">
                  <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl bg-gray-50 dark:bg-gray-900/50 p-10 flex flex-col items-center justify-center text-center gap-4 transition-all hover:border-primary group cursor-pointer">
                    <div className="size-16 rounded-full bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-[32px]">cloud_upload</span>
                    </div>
                    <div>
                      <p className="font-bold text-lg text-secondary dark:text-white">Drag & drop or browse</p>
                      <p className="text-gray-500 text-sm mt-1">Supports PDF, JPG, PNG up to 10MB</p>
                    </div>
                    <button className="mt-2 bg-primary hover:bg-primary-dark text-white font-bold py-2.5 px-8 rounded-xl transition-all shadow-glow">
                      Browse Files
                    </button>
                  </div>
                </div>
              </div>

              {/* AI Analysis Panel */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-soft border border-gray-100 dark:border-gray-700 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full pointer-events-none"></div>
                <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center relative z-10">
                  <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined">temp_preferences_custom</span>
                    <h2 className="text-lg font-bold">AI Analysis</h2>
                  </div>
                  <span className="bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-glow uppercase">
                    <span className="material-symbols-outlined text-[14px]">verified</span> Verified
                  </span>
                </div>
                <div className="p-8 relative z-10">
                  <div className="flex flex-col sm:flex-row gap-8">
                    <div className="flex-1 bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center text-center gap-2">
                      <div className="relative size-24">
                        <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                          <path className="text-gray-200 dark:text-gray-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                          <path className="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="98, 100" strokeLinecap="round" strokeWidth="3"></path>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center flex-col">
                          <span className="text-2xl font-bold text-secondary dark:text-white">98%</span>
                          <span className="text-[10px] text-gray-500 font-bold uppercase">Accuracy</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex-[2] flex flex-col gap-3 justify-center">
                      <ValidationCheck label="Identity Match" status="verified" />
                      <ValidationCheck label="Date Valid" status="verified" />
                      <ValidationCheck label="Official Seal Detected" status="verified" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Checklist Column */}
            <div className="xl:col-span-5 flex flex-col h-full">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-soft border border-gray-100 dark:border-gray-700 flex flex-col h-full overflow-hidden">
                <div className="p-5 border-b border-gray-100 dark:border-gray-700">
                  <h2 className="text-lg font-bold text-secondary dark:text-white">Required Checklist</h2>
                  <div className="mt-4">
                    <div className="flex justify-between text-[10px] mb-1 font-bold uppercase tracking-widest text-slate-500">
                      <span>Completion</span>
                      <span>40%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-primary-alt w-[40%] rounded-full"></div>
                    </div>
                  </div>
                </div>
                <div className="flex-1 p-2 overflow-y-auto no-scrollbar">
                  <ul className="flex flex-col gap-1">
                    <ChecklistItem icon="badge" title="Government ID" status="verified" date="Today" />
                    <ChecklistItem icon="school" title="Admission Letter" status="reviewing" />
                    <ChecklistItem icon="description" title="High School Transcript" status="pending" />
                    <ChecklistItem icon="vaccines" title="Vaccination Record" status="pending" />
                    <ChecklistItem icon="face" title="Passport Photo" status="pending" />
                  </ul>
                </div>
                <div className="p-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/50">
                  <button className="w-full py-3 rounded-xl border border-gray-300 dark:border-gray-700 text-sm font-bold text-secondary dark:text-white hover:bg-white dark:hover:bg-gray-800 transition-all flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">download</span>
                    Download Checklist PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const ValidationCheck: React.FC<{ label: string; status: 'verified' | 'failed' }> = ({ label, status }) => (
  <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl shadow-sm">
    <div className="flex items-center gap-3 text-secondary dark:text-white">
      <div className="size-6 rounded-full bg-primary/10 flex items-center justify-center">
        <span className="material-symbols-outlined text-primary text-[16px]">verified</span>
      </div>
      <span className="text-sm font-bold">{label}</span>
    </div>
    <span className="material-symbols-outlined text-primary">check_circle</span>
  </div>
);

const ChecklistItem: React.FC<{ icon: string; title: string; status: 'verified' | 'reviewing' | 'pending'; date?: string }> = ({ icon, title, status, date }) => {
  const styles: any = {
    verified: 'bg-primary/10 text-primary',
    reviewing: 'bg-blue-50 text-blue-600',
    pending: 'bg-gray-100 text-gray-400 dark:bg-gray-700'
  };

  return (
    <li className={`flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group cursor-pointer ${status === 'pending' ? 'opacity-70' : ''}`}>
      <div className="flex items-center gap-3">
        <div className={`size-10 rounded-xl flex items-center justify-center ${styles[status]}`}>
          <span className="material-symbols-outlined text-[20px]">{icon}</span>
        </div>
        <div>
          <p className="text-sm font-bold text-secondary dark:text-white">{title}</p>
          <p className="text-[10px] text-gray-500 font-medium">{date ? `Last updated: ${date}` : status === 'reviewing' ? 'AI Processing...' : 'Not uploaded'}</p>
        </div>
      </div>
      <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-widest flex items-center gap-1 ${styles[status]}`}>
        {status === 'reviewing' && <span className="size-1 rounded-full bg-blue-500 animate-pulse"></span>}
        {status}
      </span>
    </li>
  );
};

export default DocumentsPage;
