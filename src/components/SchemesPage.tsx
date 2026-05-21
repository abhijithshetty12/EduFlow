
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';

interface SchemesPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const SchemesPage: React.FC<SchemesPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState<string | null>(null);

  const schemes = [
    { id: '1', title: 'National Merit Scholarship', type: 'Scholarship', benefit: '$5,000', icon: 'school', color: 'blue', match: '98%', status: 'Eligible' },
    { id: '2', title: 'STEM Future Grant', type: 'Grant', benefit: '$2,000', icon: 'science', color: 'purple', match: '92%', status: 'Eligible' },
    { id: '3', title: 'Athletic Excellence', type: 'Stipend', benefit: '$500/mo', icon: 'sports_basketball', color: 'orange', match: '75%', status: 'Potential' },
  ];

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <Sidebar 
        isDarkMode={isDarkMode} 
        activePage="schemes" 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onLogout={onLogout} 
      />

      <main className="flex-1 flex flex-col lg:ml-64 relative pb-20 transition-all duration-300">
        <header className="sticky top-0 z-30 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-6 pt-10 pb-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-secondary dark:text-white"><span className="material-symbols-outlined">menu</span></button>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Financial Aid</p>
                <h1 className="text-2xl font-bold text-secondary dark:text-white tracking-tight">Scheme Navigator</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"><span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span></button>
              <div className="size-10 rounded-full overflow-hidden border-2 border-primary/20"><img src="https://picsum.photos/seed/alex/100/100" alt="Alex" /></div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-blue-500 p-6 text-white shadow-lg">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            <div className="relative z-10 flex items-start gap-4">
              <div className="bg-white/20 p-2.5 rounded-xl backdrop-blur-md flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-[28px]">auto_awesome</span>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">AI Match Active</h3>
                <p className="text-sm text-blue-50 opacity-90 leading-relaxed">Based on your recent profile update, you are now eligible for <span className="font-extrabold text-white underline decoration-2">3 new schemes</span>.</p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-8 max-w-5xl mx-auto w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="flex gap-3">
            <div className="relative flex-1 group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 group-focus-within:text-primary">search</span>
              <input className="w-full bg-white dark:bg-gray-800 border-none rounded-xl py-3.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary shadow-soft" placeholder="Search for grants or scholarships..." type="text"/>
            </div>
            <button className="bg-white dark:bg-gray-800 p-3.5 rounded-xl shadow-soft text-slate-500"><span className="material-symbols-outlined">tune</span></button>
          </div>

          <section>
            <h2 className="text-lg font-bold text-secondary dark:text-white mb-5 px-1">Eligible Schemes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {schemes.map((scheme) => (
                <div key={scheme.id} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-soft border border-slate-100 dark:border-slate-700 group hover:border-primary/30 transition-all cursor-pointer" onClick={() => setSelectedScheme(scheme.title)}>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${scheme.color === 'blue' ? 'bg-blue-50 text-blue-600' : scheme.color === 'purple' ? 'bg-purple-50 text-purple-600' : 'bg-orange-50 text-orange-600'}`}>
                        <span className="material-symbols-outlined text-[28px]">{scheme.icon}</span>
                      </div>
                      <div>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${scheme.status === 'Eligible' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>{scheme.status}</span>
                        <h3 className="font-bold text-secondary dark:text-white leading-tight mt-1">{scheme.title}</h3>
                      </div>
                    </div>
                    <div className="bg-primary/5 text-primary text-[10px] font-bold flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-primary/10">
                      <span className="material-symbols-outlined text-[14px]">auto_awesome</span> {scheme.match}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-6 pt-5 border-t border-slate-100 dark:border-slate-700">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Benefit Amount</p>
                      <p className="text-xl font-bold text-green-600">{scheme.benefit}</p>
                    </div>
                    <button className="bg-secondary dark:bg-white text-white dark:text-secondary px-5 py-2.5 rounded-xl text-xs font-bold shadow-md active:scale-95 transition-transform">Apply Now</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Modal / Application Panel */}
        {selectedScheme && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-t-[2.5rem] shadow-2xl flex flex-col max-h-[90vh] animate-in slide-in-from-bottom-full duration-300 ease-out">
              <div className="p-8 pb-4">
                <div className="mx-auto h-1.5 w-12 rounded-full bg-slate-200 dark:bg-gray-700 mb-8"></div>
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <div className="flex gap-2 mb-3">
                      <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-lg uppercase">Open for Application</span>
                      <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded-lg uppercase">Education</span>
                    </div>
                    <h2 className="text-3xl font-bold text-secondary dark:text-white leading-tight">{selectedScheme}</h2>
                  </div>
                  <button onClick={() => setSelectedScheme(null)} className="p-2 text-slate-400 hover:bg-slate-50 dark:hover:bg-gray-800 rounded-full"><span className="material-symbols-outlined">close</span></button>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto px-8 pb-32 no-scrollbar">
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-10">Financial assistance designed for meritorious students from low-income families to pursue higher education without financial burden. Powered by National Education Policy 2024.</p>
                
                <section className="mb-10">
                  <div className="flex justify-between items-center mb-5">
                    <h4 className="font-bold text-secondary dark:text-white">Eligibility Criteria</h4>
                    <span className="flex items-center gap-1.5 bg-primary/5 text-primary text-[10px] font-bold px-3 py-1.5 rounded-full border border-primary/10"><span className="material-symbols-outlined text-[16px]">verified</span> AI VERIFIED</span>
                  </div>
                  <div className="space-y-3">
                    <EligibilityItem label="Annual Family Income < $8,000" sub="Verified via Tax Records" />
                    <EligibilityItem label="Minimum GPA 3.5" sub="Academic Transcript Fetched" />
                    <EligibilityItem label="Valid Resident Status" sub="ID Verification Complete" />
                  </div>
                </section>

                <section className="mb-10">
                  <h4 className="font-bold text-secondary dark:text-white mb-5">Application Timeline</h4>
                  <div className="pl-2 space-y-8 border-l-2 border-slate-100 dark:border-gray-800 ml-2">
                    <TimelineStep title="Registration" sub="Profile setup completed on Jan 15" status="done" />
                    <TimelineStep title="Document Upload" sub="Currently in progress" status="active" />
                    <TimelineStep title="Disbursement" sub="Final Approval Stage" status="pending" />
                  </div>
                </section>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-t border-slate-100 dark:border-gray-800">
                <button className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-glow active:scale-95 transition-all">Submit Application</button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Nav */}
        <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 w-full items-center justify-around border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-gray-900 px-4 sm:hidden">
          <MobileTab icon="grid_view" label="Home" onClick={() => navigate('/dashboard')} />
          <MobileTab icon="auto_awesome" label="Schemes" active onClick={() => navigate('/schemes')} />
          <div className="relative -mt-8 size-14 bg-primary rounded-full shadow-lg flex items-center justify-center text-white"><span className="material-symbols-outlined text-3xl">add</span></div>
          <MobileTab icon="verified_user" label="Rules" onClick={() => navigate('/compliance')} />
          <MobileTab icon="person" label="Me" onClick={() => navigate('/profile')} />
        </nav>
      </main>
    </div>
  );
};

const EligibilityItem: React.FC<{ label: string; sub: string }> = ({ label, sub }) => (
  <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-gray-800/50 rounded-2xl border border-slate-100 dark:border-gray-700">
    <div className="size-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center"><span className="material-symbols-outlined text-[16px] font-bold">check</span></div>
    <div><p className="text-sm font-bold text-secondary dark:text-white">{label}</p><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{sub}</p></div>
  </div>
);

const TimelineStep: React.FC<{ title: string; sub: string; status: 'done' | 'active' | 'pending' }> = ({ title, sub, status }) => (
  <div className="relative pl-8">
    <div className={`absolute -left-[33px] top-0 size-6 rounded-full border-4 border-white dark:border-gray-900 flex items-center justify-center shadow-sm ${status === 'done' ? 'bg-primary text-white' : status === 'active' ? 'bg-white dark:bg-gray-900 ring-2 ring-primary' : 'bg-slate-200 dark:bg-gray-700'}`}>
      {status === 'done' ? <span className="material-symbols-outlined text-[10px] font-bold">check</span> : status === 'active' && <div className="size-2 bg-primary rounded-full animate-pulse"></div>}
    </div>
    <div className={status === 'active' ? 'bg-primary/5 p-4 rounded-2xl border border-primary/10 -mt-2' : ''}>
      <h5 className={`text-sm font-bold ${status === 'active' ? 'text-primary' : 'text-secondary dark:text-white'}`}>{title}</h5>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{sub}</p>
    </div>
  </div>
);

const MobileTab: React.FC<{ icon: string; label: string; active?: boolean; onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center gap-1 ${active ? 'text-primary' : 'text-slate-400'}`}>
    <span className="material-symbols-outlined text-2xl">{icon}</span>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default SchemesPage;
