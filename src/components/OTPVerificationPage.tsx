
import React from 'react';

interface OTPVerificationPageProps {
  isDarkMode: boolean;
  onVerify: () => void;
  onBack: () => void;
}

const OTPVerificationPage: React.FC<OTPVerificationPageProps> = ({ isDarkMode, onVerify, onBack }) => {
  return (
    <div className={`min-h-screen w-full flex items-center justify-center p-6 transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-slate-100 dark:border-gray-700 animate-in fade-in zoom-in duration-500">
        <div className="flex items-center p-8 pb-4">
          <button onClick={onBack} className="text-slate-500 hover:bg-slate-50 dark:hover:bg-gray-700 size-11 flex items-center justify-center rounded-2xl transition-all"><span className="material-symbols-outlined">arrow_back_ios_new</span></button>
          <h2 className="text-lg font-bold text-secondary dark:text-white flex-1 text-center pr-11">Verification</h2>
        </div>
        
        <div className="px-10 pt-10 pb-12 text-center">
          <div className="inline-flex size-24 rounded-full bg-primary/10 text-primary mb-8 items-center justify-center shadow-inner"><span className="material-symbols-outlined text-[48px]">domain_verification</span></div>
          <h1 className="text-3xl font-extrabold text-secondary dark:text-white tracking-tight mb-4">Verify Identity</h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed mb-10">We've sent a 6-digit verification code to <br/><span className="text-secondary dark:text-white font-bold">+1 (•••) •••-8899</span></p>
          
          <div className="flex justify-center gap-3 mb-10">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <input key={i} className="size-12 sm:size-14 text-center text-xl font-bold rounded-2xl border-2 border-slate-100 dark:border-gray-700 bg-slate-50/50 dark:bg-gray-900 focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all dark:text-white" maxLength={1} type="text" />
            ))}
          </div>

          <div className="flex flex-col items-center gap-10 mb-12">
            <div className="flex items-center gap-5">
              <div className="flex flex-col items-center"><div className="size-14 rounded-2xl bg-slate-50 dark:bg-gray-900 flex items-center justify-center text-xl font-bold text-secondary dark:text-white shadow-inner">00</div><p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-2">Min</p></div>
              <span className="text-slate-300 font-bold mb-5">:</span>
              <div className="flex flex-col items-center"><div className="size-14 rounded-2xl bg-slate-50 dark:bg-gray-900 flex items-center justify-center text-xl font-bold text-secondary dark:text-white shadow-inner">48</div><p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-2">Sec</p></div>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Didn't receive the code? <button className="text-primary hover:underline ml-1">Resend Code</button></p>
          </div>

          <div className="mb-10 p-4 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800/30 rounded-2xl flex items-center justify-center gap-3">
            <span className="material-symbols-outlined text-green-600 text-[20px]">check_circle</span>
            <p className="text-green-700 dark:text-green-400 text-xs font-bold uppercase tracking-widest">Code detected automatically</p>
          </div>

          <button onClick={onVerify} className="w-full py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-2xl shadow-glow active:scale-[0.98] transition-all flex items-center justify-center gap-3">Verify & Proceed <span className="material-symbols-outlined">arrow_forward</span></button>
        </div>
      </div>
    </div>
  );
};

export default OTPVerificationPage;
