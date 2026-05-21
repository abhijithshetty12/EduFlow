
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';

interface HostelPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const HostelPage: React.FC<HostelPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  const navigate = useNavigate();
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const rooms = [
    { id: 'A-204', block: 'Block A', floor: '2nd Floor', type: 'Single', status: 'available', wifi: true, ac: true, desk: true },
    { id: 'A-205', block: 'Block A', floor: '2nd Floor', type: 'Double', status: 'available', wifi: true, ac: true, desk: false },
    { id: 'A-206', block: 'Block A', floor: '2nd Floor', type: 'Double', status: 'occupied', wifi: true, ac: true, desk: false },
    { id: 'A-208', block: 'Block A', floor: '2nd Floor', type: 'Single', status: 'available', wifi: true, ac: true, desk: false },
  ];

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <Sidebar 
        isDarkMode={isDarkMode} 
        activePage="hostel" 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onLogout={onLogout} 
      />

      <main className="flex-1 flex flex-col lg:ml-64 relative pb-40 lg:pb-0 transition-all duration-300">
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden text-secondary dark:text-white p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold font-display text-secondary dark:text-white">Hostel Allocation</h1>
              <p className="text-xs font-bold text-primary tracking-widest uppercase">Stage 5 of 7</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
              <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <div className="bg-primary/10 dark:bg-primary/20 text-primary px-3 py-1 rounded-full border border-primary/20 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">verified</span>
              <span className="text-[10px] font-bold uppercase tracking-wider">Priority</span>
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-8 space-y-8 max-w-5xl mx-auto w-full animate-in fade-in duration-500 slide-in-from-bottom-2">
          <section className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base font-bold flex items-center gap-2 text-secondary dark:text-white">
                <span className="material-symbols-outlined text-primary">tune</span>
                Hostel Preferences
              </h2>
              <button className="text-xs font-bold text-primary hover:underline">Reset</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Block</label>
                <select className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-lg py-3 px-4 text-sm font-bold text-secondary dark:text-white focus:ring-2 focus:ring-primary outline-none">
                  <option>Block A (Engineering)</option>
                  <option>Block B (Science)</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Room Type</label>
                <div className="flex bg-gray-100 dark:bg-gray-900 p-1 rounded-lg">
                  <button className="flex-1 py-2 text-xs font-bold rounded-md bg-white dark:bg-gray-800 text-primary shadow-sm">Single</button>
                  <button className="flex-1 py-2 text-xs font-bold text-gray-500">Double</button>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Floor</label>
                <div className="flex items-center gap-3">
                  <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-900 text-secondary dark:text-white"><span className="material-symbols-outlined">remove</span></button>
                  <div className="flex-1 text-center py-2.5 rounded-lg bg-gray-100 dark:bg-gray-900 text-sm font-bold text-secondary dark:text-white">3rd Floor</div>
                  <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-900 text-secondary dark:text-white"><span className="material-symbols-outlined">add</span></button>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4 px-1">
              <h3 className="text-lg font-bold text-secondary dark:text-white">Available Rooms</h3>
              <span className="text-xs font-bold text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">12 Found</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {rooms.map((room) => (
                <div 
                  key={room.id}
                  onClick={() => room.status === 'available' && setSelectedRoom(room.id === selectedRoom ? null : room.id)}
                  className={`relative p-5 rounded-2xl border transition-all cursor-pointer group flex flex-col gap-4 ${
                    selectedRoom === room.id 
                    ? 'bg-primary/5 border-primary ring-2 ring-primary ring-offset-2 dark:ring-offset-gray-900 shadow-glow' 
                    : room.status === 'occupied' 
                      ? 'bg-gray-50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-800 opacity-60 cursor-not-allowed' 
                      : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 shadow-soft hover:border-primary/50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                      room.status === 'available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {room.status}
                    </span>
                    {selectedRoom === room.id && <span className="material-symbols-outlined text-primary">check_circle</span>}
                  </div>
                  <div>
                    <h4 className={`text-2xl font-bold font-display ${selectedRoom === room.id ? 'text-primary' : 'text-secondary dark:text-white'}`}>{room.id}</h4>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{room.block} • {room.floor}</p>
                  </div>
                  <div className="flex gap-2">
                    {room.wifi && <AmenityIcon icon="wifi" />}
                    {room.ac && <AmenityIcon icon="ac_unit" />}
                  </div>
                  <button className={`mt-auto w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                    room.status === 'occupied' 
                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-400' 
                    : selectedRoom === room.id 
                      ? 'bg-primary text-white shadow-glow' 
                      : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                  }`}>
                    {room.status === 'occupied' ? 'Unavailable' : selectedRoom === room.id ? 'Selected' : 'Select Room'}
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="fixed bottom-0 left-0 right-0 p-4 lg:left-64 z-30">
          <div className="max-w-md mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 p-5 overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/40 via-primary to-primary/40"></div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex flex-col">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Selected Room</p>
                <p className="text-sm font-bold text-secondary dark:text-white">{selectedRoom || 'None'}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Fees</p>
                <p className="text-lg font-bold text-primary">$4,200</p>
              </div>
            </div>
            <button 
              disabled={!selectedRoom}
              onClick={() => setShowConfirmModal(true)}
              className={`w-full h-12 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                selectedRoom ? 'bg-primary text-white shadow-glow' : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
              }`}
            >
              Confirm Allocation
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>

        <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 w-full items-center justify-around border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-gray-900 px-4 sm:hidden">
          <MobileTab icon="grid_view" label="Home" onClick={() => navigate('/dashboard')} />
          <MobileTab icon="description" label="Docs" onClick={() => navigate('/documents')} />
          <div className="relative -top-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-glow">
            <span className="material-symbols-outlined text-3xl">add</span>
          </div>
          <MobileTab icon="payments" label="Pay" onClick={() => navigate('/payments')} />
          <MobileTab icon="bed" label="Hostel" active onClick={() => navigate('/hostel')} />
        </nav>
      </main>
    </div>
  );
};

const AmenityIcon: React.FC<{ icon: string }> = ({ icon }) => (
  <div className="size-7 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400">
    <span className="material-symbols-outlined text-[16px]">{icon}</span>
  </div>
);

const MobileTab: React.FC<{ icon: string; label: string; active?: boolean; onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center gap-1 ${active ? 'text-primary' : 'text-slate-400'}`}>
    <span className="material-symbols-outlined text-2xl">{icon}</span>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default HostelPage;