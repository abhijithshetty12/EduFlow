
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';

interface PaymentsPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const PaymentsPage: React.FC<PaymentsPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <Sidebar 
        isDarkMode={isDarkMode} 
        activePage="payments" 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onLogout={onLogout} 
      />

      <main className="flex-1 flex flex-col lg:ml-64 relative pb-40 lg:pb-0 transition-all duration-300">
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden text-secondary dark:text-white p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h1 className="text-xl font-bold font-display text-secondary dark:text-white">Fee Payment</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold border border-primary/20 uppercase tracking-widest">Stage 3 of 7</div>
          </div>
        </header>

        <div className="p-5 flex flex-col gap-6 max-w-5xl mx-auto w-full animate-in fade-in duration-500 slide-in-from-bottom-2">
          {/* Deadline */}
          <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-2xl p-4 flex gap-4 shadow-sm">
            <span className="material-symbols-outlined text-orange-600">warning</span>
            <div>
              <h3 className="font-bold text-orange-900 dark:text-orange-100 text-sm">Deadline Approaching</h3>
              <p className="text-orange-700 dark:text-orange-300 text-[10px] font-bold uppercase tracking-widest mt-1">3 days remaining</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Breakdown */}
            <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft border border-slate-100 dark:border-slate-700 overflow-hidden">
              <div className="p-5 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-gray-900/50">
                <h2 className="font-bold text-[10px] uppercase tracking-widest text-slate-500">Breakdown</h2>
                <button className="text-primary text-[10px] font-bold hover:underline">Invoice PDF</button>
              </div>
              <div className="p-6 space-y-4">
                <FeeItem icon="school" label="Tuition" sub="Semester 1" amount="$5,000" />
                <FeeItem icon="bed" label="Hostel" sub="Annual" amount="$1,500" />
                <div className="h-px bg-slate-100 dark:bg-gray-700 my-4"></div>
                <div className="flex justify-between items-center">
                  <p className="font-bold text-slate-500 text-xs uppercase tracking-widest">Total</p>
                  <span className="font-bold text-2xl text-primary">$7,000</span>
                </div>
              </div>
            </section>

            {/* Methods */}
            <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft border border-slate-100 dark:border-slate-700 p-5 space-y-3">
              <h2 className="font-bold text-[10px] uppercase tracking-widest text-slate-500 mb-4 px-1">Payment Method</h2>
              <MethodItem id="card" active={paymentMethod === 'card'} icon="credit_card" label="Card" sub="Visa, Mastercard" onClick={() => setPaymentMethod('card')} />
              <MethodItem id="upi" active={paymentMethod === 'upi'} icon="qr_code_scanner" label="UPI" sub="Google Pay" onClick={() => setPaymentMethod('upi')} />
            </section>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="fixed bottom-0 left-0 right-0 p-5 lg:left-64 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-t border-slate-100 dark:border-slate-800">
          <div className="max-w-md mx-auto flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <div className="flex flex-col"><span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Amount Due</span><span className="text-2xl font-bold text-secondary dark:text-white">$7,000</span></div>
              <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 uppercase tracking-widest"><span className="material-symbols-outlined text-sm">verified_user</span> Secure</span>
            </div>
            <button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-2xl shadow-glow transition-all active:scale-[0.98] flex items-center justify-center gap-2">
              Proceed to Pay <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 w-full items-center justify-around border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-gray-900 px-4 sm:hidden">
          <MobileTab icon="grid_view" label="Home" onClick={() => navigate('/dashboard')} />
          <MobileTab icon="description" label="Docs" onClick={() => navigate('/documents')} />
          <div className="relative -top-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-glow">
            <span className="material-symbols-outlined text-3xl">add</span>
          </div>
          <MobileTab icon="payments" label="Pay" active onClick={() => navigate('/payments')} />
          <MobileTab icon="book" label="Courses" onClick={() => navigate('/courses')} />
        </nav>
      </main>
    </div>
  );
};

const FeeItem: React.FC<{ icon: string; label: string; sub: string; amount: string }> = ({ icon, label, sub, amount }) => (
  <div className="flex justify-between items-center">
    <div className="flex items-center gap-4">
      <div className="bg-primary/10 p-2.5 rounded-xl text-primary"><span className="material-symbols-outlined text-xl">{icon}</span></div>
      <div><p className="font-bold text-sm text-secondary dark:text-white">{label}</p><p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{sub}</p></div>
    </div>
    <span className="font-bold text-secondary dark:text-white">{amount}</span>
  </div>
);

const MethodItem: React.FC<{ id: string; active: boolean; icon: string; label: string; sub: string; onClick: () => void }> = ({ active, icon, label, sub, onClick }) => (
  <label onClick={onClick} className={`relative flex items-center justify-between p-4 rounded-2xl border-2 transition-all cursor-pointer ${
    active ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-gray-800'
  }`}>
    <div className="flex items-center gap-4">
      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${active ? 'border-primary' : 'border-slate-300'}`}>
        {active && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
      </div>
      <div><p className="font-bold text-sm text-secondary dark:text-white">{label}</p><p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{sub}</p></div>
    </div>
    <span className={`material-symbols-outlined ${active ? 'text-primary' : 'text-slate-400'}`}>{icon}</span>
  </label>
);

const MobileTab: React.FC<{ icon: string; label: string; active?: boolean; onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center gap-1 ${active ? 'text-primary' : 'text-slate-400'}`}>
    <span className="material-symbols-outlined text-2xl">{icon}</span>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default PaymentsPage;
