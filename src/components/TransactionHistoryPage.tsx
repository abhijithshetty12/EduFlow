
import React from 'react';

interface TransactionHistoryPageProps {
  isDarkMode: boolean;
  onBack: () => void;
}

const TransactionHistoryPage: React.FC<TransactionHistoryPageProps> = ({ isDarkMode, onBack }) => {
  return (
    <div className={`min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark text-white' : 'bg-background-light text-secondary'}`}>
      <header className="sticky top-0 z-50 flex items-center bg-white dark:bg-gray-900 p-6 border-b border-slate-100 dark:border-gray-800 justify-between backdrop-blur-md">
        <div className="flex items-center gap-5">
          <button onClick={onBack} className="text-primary size-12 flex items-center justify-center rounded-2xl bg-primary/5 hover:bg-primary/10 transition-all"><span className="material-symbols-outlined">arrow_back</span></button>
          <h1 className="text-2xl font-bold tracking-tight">Payment History</h1>
        </div>
        <button className="flex h-12 px-6 items-center gap-3 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all"><span className="material-symbols-outlined text-[22px]">download</span> Export</button>
      </header>

      <main className="p-6 lg:p-12 max-w-7xl mx-auto w-full space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="bg-white dark:bg-gray-800 rounded-3xl border border-slate-100 dark:border-gray-700 p-8 shadow-soft space-y-8">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 group-focus-within:text-primary">search</span>
              <input className="w-full pl-12 pr-6 py-4 bg-slate-50 dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-primary shadow-inner font-medium text-sm" placeholder="Search by Transaction ID or Fee Type..." type="text"/>
            </div>
            <div className="md:w-80">
              <button className="flex items-center gap-4 w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-gray-900 border-2 border-transparent hover:border-primary/20 transition-all text-left">
                <span className="material-symbols-outlined text-primary">calendar_today</span>
                <div className="flex flex-col">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-slate-400 font-bold">Billing Cycle</p>
                  <p className="text-sm font-bold">Oct 1 - Oct 31, 2023</p>
                </div>
                <span className="material-symbols-outlined text-slate-400 ml-auto">expand_more</span>
              </button>
            </div>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            <button className="flex shrink-0 items-center justify-center rounded-full bg-primary px-8 py-2.5 text-white text-xs font-bold shadow-glow">All Transactions</button>
            <button className="flex shrink-0 items-center justify-center rounded-full bg-slate-50 dark:bg-gray-700 px-8 py-2.5 text-slate-500 font-bold text-xs hover:bg-slate-100 transition-all">Success</button>
            <button className="flex shrink-0 items-center justify-center rounded-full bg-slate-50 dark:bg-gray-700 px-8 py-2.5 text-slate-500 font-bold text-xs hover:bg-slate-100 transition-all">Pending</button>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-3xl border border-slate-100 dark:border-gray-700 shadow-soft overflow-hidden">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-gray-900/50 border-b border-slate-100 dark:border-gray-700">
                  <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Transaction Details</th>
                  <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Date & Mode</th>
                  <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Status</th>
                  <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] text-right">Amount</th>
                  <th className="px-8 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-gray-700">
                <TrxRow icon="school" title="Semester Tuition Fee" id="TRX-99021432" date="24 Oct 2023" mode="Visa • **** 4242" status="SUCCESS" amount="$2,450.00" color="emerald" />
                <TrxRow icon="menu_book" title="Library Late Fine" id="TRX-88120341" date="18 Oct 2023" mode="UPI Payment" status="SUCCESS" amount="$15.00" color="emerald" />
                <TrxRow icon="description" title="Exam Application Fee" id="TRX-77213456" date="12 Oct 2023" mode="Net Banking" status="FAILED" amount="$120.00" color="rose" />
                <TrxRow icon="sports_basketball" title="Annual Sports Fee" id="TRX-66100293" date="05 Oct 2023" mode="Wire Transfer" status="PENDING" amount="$80.00" color="amber" />
              </tbody>
            </table>
          </div>
          <div className="px-8 py-6 flex items-center justify-between bg-slate-50/50 dark:bg-gray-900/30 border-t border-slate-100 dark:border-gray-700">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Showing 1-4 of 24 records</p>
            <div className="flex gap-2">
              <button className="size-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[18px]">chevron_left</span></button>
              <button className="size-9 flex items-center justify-center rounded-xl bg-primary text-white font-bold text-xs shadow-glow">1</button>
              <button className="size-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-500 font-bold text-xs">2</button>
              <button className="size-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[18px]">chevron_right</span></button>
            </div>
          </div>
        </div>
      </main>
      <footer className="p-12 text-center text-slate-400 text-[10px] font-bold uppercase tracking-[0.3em] opacity-40"><p>© 2023 StudentCmd • Security Verified Systems</p></footer>
    </div>
  );
};

const TrxRow: React.FC<{ icon: string; title: string; id: string; date: string; mode: string; status: string; amount: string; color: string }> = ({ icon, title, id, date, mode, status, amount, color }) => {
  const statusColors: any = {
    emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
    rose: 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400',
    amber: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
  };
  return (
    <tr className="hover:bg-slate-50/50 dark:hover:bg-gray-700/50 transition-colors">
      <td className="px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="size-11 rounded-2xl bg-primary/5 flex items-center justify-center text-primary"><span className="material-symbols-outlined text-[24px]">{icon}</span></div>
          <div><p className="text-sm font-bold text-secondary dark:text-white leading-tight">{title}</p><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{id}</p></div>
        </div>
      </td>
      <td className="px-8 py-6"><p className="text-sm font-bold text-secondary dark:text-white">{date}</p><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{mode}</p></td>
      <td className="px-8 py-6"><span className={`inline-flex px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest border border-transparent ${statusColors[color]}`}>{status}</span></td>
      <td className="px-8 py-6 text-right font-extrabold text-secondary dark:text-white text-base">{amount}</td>
      <td className="px-8 py-6 text-right">
        {status === 'FAILED' ? <button className="px-4 py-2 bg-primary text-white text-[10px] font-bold rounded-xl shadow-glow active:scale-95 transition-all">Retry</button> : <button className="p-3 text-primary hover:bg-primary/10 rounded-2xl transition-all"><span className="material-symbols-outlined">receipt_long</span></button>}
      </td>
    </tr>
  );
};

export default TransactionHistoryPage;
