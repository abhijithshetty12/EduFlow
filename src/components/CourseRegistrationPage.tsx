
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';

interface CourseRegistrationPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const CourseRegistrationPage: React.FC<CourseRegistrationPageProps> = ({ isDarkMode, toggleTheme, onLogout }) => {
  const navigate = useNavigate();
  const [selectedCourses, setSelectedCourses] = useState<string[]>(['CS101', 'DS200']);
  const [showReview, setShowReview] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const courses = [
    { id: 'CS101', dept: 'CS', name: 'Intro to AI', credits: 3, prof: 'Prof. Alan Turing', profImg: 'https://picsum.photos/seed/turing/50/50', schedule: 'Mon/Wed • 10:00 AM', seats: 5, color: 'primary' },
    { id: 'DS200', dept: 'DS', name: 'Data Structures', credits: 4, prof: 'Prof. Grace Hopper', profImg: 'https://picsum.photos/seed/hopper/50/50', schedule: 'Tue/Thu • 02:00 PM', seats: 2, color: 'purple' },
    { id: 'MATH202', dept: 'MA', name: 'Adv. Calculus', credits: 4, prof: 'Prof. Isaac Newton', profImg: 'https://picsum.photos/seed/newton/50/50', schedule: 'Fri • 09:00 AM', seats: 0, color: 'orange' },
    { id: 'DES301', dept: 'UX', name: 'User Exp. Design', credits: 3, prof: 'Prof. Zaha Hadid', profImg: 'https://picsum.photos/seed/hadid/50/50', schedule: 'Thu • 1:00 PM', seats: 12, color: 'indigo' },
  ];

  const toggleCourse = (id: string) => {
    if (selectedCourses.includes(id)) {
      setSelectedCourses(selectedCourses.filter(c => c !== id));
    } else {
      setSelectedCourses([...selectedCourses, id]);
    }
  };

  const totalCredits = courses
    .filter(c => selectedCourses.includes(c.id))
    .reduce((sum, c) => sum + c.credits, 0);

  return (
    <div className={`flex min-h-screen w-full transition-colors duration-200 ${isDarkMode ? 'bg-background-dark' : 'bg-background-light'}`}>
      <Sidebar 
        isDarkMode={isDarkMode} 
        activePage="courses" 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onLogout={onLogout} 
      />

      <main className="flex-1 flex flex-col lg:ml-64 relative pb-48 transition-all duration-300">
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden text-secondary dark:text-white p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h1 className="text-xl font-bold font-display text-secondary dark:text-white">Course Registration</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-red-50 text-red-600 text-[10px] font-bold border border-red-100 uppercase tracking-wider">
              <span className="material-symbols-outlined text-[14px]">timer</span>
              Closes in 2 Days
            </span>
          </div>
        </header>

        <div className="p-5 flex flex-col gap-6 max-w-5xl mx-auto w-full animate-in fade-in duration-500 slide-in-from-bottom-2">
          {/* Progress */}
          <div className="px-1">
            <div className="flex items-center justify-between text-[10px] font-bold mb-1 uppercase tracking-widest text-slate-500">
              <span>Semester Selection</span>
              <span>Stage 4 of 7</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[57%] rounded-full transition-all duration-700"></div>
            </div>
          </div>

          {/* Search */}
          <div className="flex gap-3 sticky top-[148px] z-20">
            <div className="relative flex-1 group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
              <input className="w-full pl-10 pr-4 py-3.5 bg-white dark:bg-gray-900 border-none rounded-2xl shadow-soft text-sm focus:ring-2 focus:ring-primary placeholder-slate-400 font-medium" placeholder="Search by code or name..." type="text"/>
            </div>
          </div>

          {/* Conflict Alert */}
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800 rounded-2xl p-4 flex gap-4 shadow-sm">
            <div className="bg-amber-100 dark:bg-amber-800 text-amber-600 dark:text-amber-400 rounded-full p-2 h-fit shrink-0">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <div className="flex-1">
              <h3 className="text-amber-900 dark:text-amber-100 font-bold text-sm font-display mb-1">Schedule Conflict Detected</h3>
              <p className="text-amber-800 dark:text-amber-200 text-xs leading-relaxed">
                <span className="font-bold">CS101</span> overlaps with <span className="font-bold text-red-500">MATH202</span> on Mondays.
              </p>
            </div>
          </div>

          {/* Courses Grid */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold font-display px-1 text-secondary dark:text-white">Available Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courses.map((course) => (
                <div 
                  key={course.id}
                  className={`bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-soft border border-slate-100 dark:border-slate-700 flex flex-col gap-4 relative transition-all ${
                    course.seats === 0 ? 'opacity-70 grayscale' : 'hover:border-primary/50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm font-display bg-primary/10 text-primary`}>
                        {course.dept}
                      </div>
                      <div>
                        <h3 className="font-bold font-display leading-tight text-secondary dark:text-white">{course.name}</h3>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{course.id} • {course.credits} Credits</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => course.seats > 0 && toggleCourse(course.id)}
                      disabled={course.seats === 0}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        selectedCourses.includes(course.id) 
                        ? 'bg-primary text-white shadow-glow' 
                        : course.seats === 0 ? 'bg-slate-100 dark:bg-gray-700 text-slate-300' : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px]">{selectedCourses.includes(course.id) ? 'check' : 'add'}</span>
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <img alt={course.prof} className="w-7 h-7 rounded-full border border-white dark:border-gray-700 shadow-sm" src={course.profImg} />
                    <p className="text-xs text-slate-600 dark:text-gray-400 font-bold">{course.prof}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <span className="material-symbols-outlined text-[18px]">schedule</span>
                      <span className="text-xs font-medium">{course.schedule}</span>
                    </div>
                    <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md ${
                      course.seats === 0 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                    }`}>
                      <span className="text-[9px] font-bold uppercase tracking-widest">{course.seats === 0 ? 'Full' : 'Open'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer Credit Bar */}
        <div className="fixed bottom-0 left-0 w-full lg:left-64 z-30">
          <div className="bg-white dark:bg-gray-900 shadow-2xl rounded-t-[2.5rem] border-t border-slate-100 dark:border-slate-800 px-6 pt-4 pb-8">
            <div className="max-w-md mx-auto space-y-5">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Credits</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold font-display text-primary">{totalCredits}</span>
                    <span className="text-sm font-medium text-slate-400">/ 18</span>
                  </div>
                </div>
                <div className="flex -space-x-3">
                  {courses.filter(c => selectedCourses.includes(c.id)).map(c => (
                    <div key={c.id} className="w-9 h-9 rounded-full bg-primary/10 border-2 border-white dark:border-gray-900 flex items-center justify-center text-[10px] font-bold text-primary shadow-md">{c.dept}</div>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => setShowReview(true)}
                disabled={totalCredits === 0}
                className={`w-full py-4 rounded-2xl font-bold font-display shadow-glow active:scale-95 transition-all ${
                  totalCredits > 0 ? 'bg-primary text-white hover:bg-primary-dark' : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                }`}
              >
                Confirm Registration
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 w-full items-center justify-around border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-gray-900 px-4 sm:hidden">
          <MobileTab icon="grid_view" label="Home" onClick={() => navigate('/dashboard')} />
          <MobileTab icon="description" label="Docs" onClick={() => navigate('/documents')} />
          <div className="relative -top-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-glow">
            <span className="material-symbols-outlined text-3xl">add</span>
          </div>
          <MobileTab icon="payments" label="Pay" onClick={() => navigate('/payments')} />
          <MobileTab icon="book" label="Courses" active onClick={() => navigate('/courses')} />
        </nav>
      </main>
    </div>
  );
};

const MobileTab: React.FC<{ icon: string; label: string; active?: boolean; onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center gap-1 ${active ? 'text-primary' : 'text-slate-400'}`}>
    <span className="material-symbols-outlined text-2xl">{icon}</span>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default CourseRegistrationPage;
