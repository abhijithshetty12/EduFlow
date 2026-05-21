
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface ComplianceFormPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onBack: () => void;
}

const ComplianceFormPage: React.FC<ComplianceFormPageProps> = ({ isDarkMode, toggleTheme, onBack }) => {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = () => {
    if (!agreed) return;
    setSubmitted(true);
    setTimeout(() => navigate('/completion'), 2000);
  };

  return (
    <div className={`min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      {submitted && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4">
          <div className="flex items-center gap-4 bg-white dark:bg-gray-800 shadow-2xl border border-emerald-100 dark:border-emerald-900/30 rounded-2xl p-6 pr-10">
            <div className="size-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 shadow-glow"><span className="material-symbols-outlined font-black">check_circle</span></div>
            <div>
              <p className="font-black text-secondary dark:text-white tracking-tight">Submitted Successfully</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Status: Finalizing...</p>
            </div>
          </div>
        </div>
      )}

      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-0"></div>
      
      <div className="relative z-10 flex flex-col min-h-screen w-full max-w-2xl mx-auto bg-white dark:bg-gray-900 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
        <header className="sticky top-0 z-20 flex items-center justify-between bg-white/95 dark:bg-gray-900/95 backdrop-blur-md px-6 py-6 border-b border-slate-100 dark:border-gray-800">
          <button onClick={onBack} className="size-11 flex items-center justify-center rounded-2xl hover:bg-slate-50 dark:hover:bg-gray-800 transition-all active:scale-90"><span className="material-symbols-outlined text-slate-400">close</span></button>
          <h1 className="text-xl font-black tracking-tight text-secondary dark:text-white font-display uppercase">Compliance Center</h1>
          <button className="size-11 flex items-center justify-center rounded-2xl hover:bg-slate-50 dark:hover:bg-gray-800 transition-all"><span className="material-symbols-outlined text-slate-400">info</span></button>
        </header>

        <main className="flex-1 overflow-y-auto px-8 py-10 space-y-10 no-scrollbar">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-soft border border-slate-100 dark:border-gray-700 overflow-hidden">
            <div className="h-40 w-full bg-cover bg-center grayscale opacity-80" style={{backgroundImage: 'url(https://picsum.photos/seed/legal/800/400)'}}></div>
            <div className="p-8">
              <h2 className="text-3xl font-black text-secondary dark:text-white tracking-tighter mb-3">Code of Conduct</h2>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed mb-8 italic">Review and acknowledge institutional standards for academic integrity.</p>
              
              <div className="bg-slate-50 dark:bg-gray-950 rounded-2xl border border-slate-100 dark:border-gray-800 p-6 mb-10">
                <div className="h-72 overflow-y-auto custom-scrollbar pr-4 text-sm font-medium text-slate-600 dark:text-slate-300 space-y-6 leading-relaxed">
                  <h3 className="font-black text-secondary dark:text-white uppercase tracking-widest text-[10px]">1. Academic Integrity</h3>
                  <p>Students are expected to maintain the highest standards of academic honesty. Plagiarism, cheating, and unauthorized collaboration are strictly prohibited and result in immediate review.</p>
                  <h3 className="font-black text-secondary dark:text-white uppercase tracking-widest text-[10px]">2. Digital Citizenship</h3>
                  <p>All digital interactions must be respectful. Harassment, cyberbullying, or unauthorized distribution of materials is a violation of this code.</p>
                  <h3 className="font-black text-secondary dark:text-white uppercase tracking-widest text-[10px]">3. Confidentiality</h3>
                  <p>Sensitivity data handled during the student lifecycle must remain confidential and protected at all times.</p>
                </div>
              </div>

              <div className="space-y-8">
                <label className="flex items-start gap-4 group cursor-pointer">
                  <div className="relative flex items-center mt-1">
                    <input 
                      type="checkbox" 
                      checked={agreed} 
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="peer size-6 rounded-lg border-2 border-slate-200 text-primary focus:ring-primary/20 transition-all cursor-pointer bg-white dark:bg-gray-800"
                    />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"><span className="material-symbols-outlined text-[18px] font-bold">check</span></span>
                  </div>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200 leading-snug group-hover:text-primary transition-colors">I have read and agree to the Institutional Code of Conduct terms and conditions.</span>
                </label>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 ml-1">Digital Signature</label>
                  <div className="relative h-40 w-full bg-slate-50 dark:bg-gray-950 border-2 border-dashed border-slate-200 dark:border-gray-800 rounded-2xl flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                      <span className="text-slate-300 dark:text-gray-800 text-5xl font-light italic font-display">Sign Here</span>
                    </div>
                    {agreed && (
                      <svg className="w-full h-full text-primary/60 drop-shadow-glow" fill="none" viewBox="0 0 400 128">
                        <path d="M50 80C70 65 140 35 180 55C220 75 300 100 350 45" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4"></path>
                      </svg>
                    )}
                    <button className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-800 text-[10px] font-bold text-slate-400 hover:text-primary transition-all shadow-sm border border-slate-100 dark:border-gray-700"><span className="material-symbols-outlined text-sm">refresh</span> CLEAR</button>
                  </div>
                </div>

                <button 
                  disabled={!agreed}
                  onClick={handleSubmit}
                  className={`w-full h-16 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 shadow-lg active:scale-[0.98] ${agreed ? 'bg-primary text-white shadow-glow hover:bg-primary-dark' : 'bg-slate-100 dark:bg-gray-800 text-slate-400 cursor-not-allowed'}`}
                >
                  <span>Submit Final Compliance</span>
                  <span className="material-symbols-outlined text-xl">send</span>
                </button>
              </div>
            </div>
          </div>
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 pb-10">Legal Binding Document • University ID Verified</p>
        </main>
      </div>
    </div>
  );
};

export default ComplianceFormPage;
