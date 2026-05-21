import React from 'react';
import { useNavigate } from 'react-router-dom';

interface RoleSelectionPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onBackToHome: () => void;
}

const RoleSelectionPage: React.FC<RoleSelectionPageProps> = ({ isDarkMode, toggleTheme, onBackToHome }) => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-950 dark:via-blue-950 dark:to-indigo-950 flex items-center justify-center p-3 sm:p-4 overflow-hidden transition-colors duration-300">
      {/* Mobile-optimized background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Top-left gradient - scaled down for mobile */}
        <div className="absolute -top-[30%] -left-[20%] w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] md:w-[600px] md:h-[600px] bg-gradient-to-br from-blue-400/10 to-indigo-500/10 sm:from-blue-400/15 sm:to-indigo-500/15 md:from-blue-400/20 md:to-indigo-500/20 dark:from-blue-600/5 dark:to-indigo-700/5 sm:dark:from-blue-600/8 sm:dark:to-indigo-700/8 md:dark:from-blue-600/10 md:dark:to-indigo-700/10 rounded-full blur-2xl sm:blur-3xl animate-pulse"></div>
        
        {/* Bottom-right gradient - scaled down for mobile */}
        <div className="absolute -bottom-[30%] -right-[20%] w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] md:w-[700px] md:h-[700px] bg-gradient-to-tl from-purple-400/10 to-blue-500/10 sm:from-purple-400/15 sm:to-blue-500/15 md:from-purple-400/20 md:to-blue-500/20 dark:from-purple-600/5 dark:to-blue-700/5 sm:dark:from-purple-600/8 sm:dark:to-blue-700/8 md:dark:from-purple-600/10 md:dark:to-blue-700/10 rounded-full blur-2xl sm:blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Grid pattern - smaller on mobile */}
        <div
          className="absolute inset-0 opacity-[0.015] sm:opacity-[0.02] md:opacity-[0.03] dark:opacity-[0.02] sm:dark:opacity-[0.03] md:dark:opacity-[0.05]"
          style={{
            backgroundImage: 'linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)',
            backgroundSize: '30px 30px', // Smaller grid on mobile
          }}
        ></div>
      </div>

      {/* Mobile-optimized header */}
      <div className="absolute top-0 left-0 right-0 z-20 px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-5 flex items-center justify-between max-w-7xl mx-auto w-full">
        <button
          onClick={onBackToHome}
          className="flex items-center gap-1.5 sm:gap-2 md:gap-2.5 group transition-all hover:scale-105 min-h-[44px] flex-1 min-w-0"
        >
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 p-1.5 sm:p-2 md:p-2.5 rounded-lg sm:rounded-xl shadow-lg group-hover:shadow-xl transition-all flex-shrink-0">
            <span className="material-symbols-outlined text-white text-lg sm:text-xl md:text-2xl">school</span>
          </div>
          <div className="flex flex-col items-start min-w-0">
            <span className="font-display font-bold text-sm sm:text-base md:text-lg tracking-tight text-gray-900 dark:text-white truncate">EduFlow</span>
            <span className="text-[9px] sm:text-[10px] md:text-xs text-gray-500 dark:text-gray-400 font-medium truncate">Select Your Role</span>
          </div>
        </button>

        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="flex items-center justify-center p-1.5 sm:p-2 md:p-2.5 rounded-lg sm:rounded-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-md hover:shadow-lg text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all hover:scale-105 min-h-[44px] min-w-[44px] flex-shrink-0 ml-2"
        >
          <span className="material-symbols-outlined text-[18px] sm:text-[20px] md:text-[22px]">
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
      </div>

      {/* Main content with mobile-first responsive design */}
      <div className="relative z-10 w-full max-w-5xl animate-in fade-in zoom-in duration-500 mt-16 sm:mt-0">
        {/* Mobile-optimized title section */}
        <div className="text-center mb-6 sm:mb-8 md:mb-12 px-2 sm:px-4">
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 md:mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent leading-tight">
            Welcome to EduFlow
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium px-2 sm:px-4 md:px-0">
            Choose your portal to continue
          </p>
        </div>

        {/* Mobile-optimized role selection cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:gap-8 px-1 sm:px-2 md:px-0">
          {/* Student Portal Card */}
          <button
            onClick={() => navigate('/auth')}
            className="group relative bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl sm:rounded-2xl md:rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-3xl p-4 sm:p-6 md:p-8 lg:p-10 min-h-[44px] w-full"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-cyan-600"></div>

            <div className="flex flex-col items-center text-center">
              {/* Icon container - responsive sizing */}
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30 p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl md:rounded-2xl mb-3 sm:mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl sm:text-5xl md:text-6xl text-blue-600 dark:text-blue-400">school</span>
              </div>

              {/* Title - responsive typography */}
              <h2 className="font-display text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-1.5 sm:mb-2 md:mb-3">
                Student Portal
              </h2>

              {/* Description - responsive text and spacing */}
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-3 sm:mb-4 md:mb-6 leading-relaxed px-1 sm:px-2 md:px-0">
                Access your onboarding dashboard, documents, payments, courses, and more
              </p>

              {/* Feature list - mobile-optimized */}
              <div className="flex flex-col gap-1 sm:gap-1.5 md:gap-2 w-full text-left">
                <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[14px] sm:text-[16px] md:text-[18px] flex-shrink-0">check_circle</span>
                  <span className="truncate">Onboarding Roadmap</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[14px] sm:text-[16px] md:text-[18px] flex-shrink-0">check_circle</span>
                  <span className="truncate">Document Management</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[14px] sm:text-[16px] md:text-[18px] flex-shrink-0">check_circle</span>
                  <span className="truncate">Payment & Schemes</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[14px] sm:text-[16px] md:text-[18px] flex-shrink-0">check_circle</span>
                  <span className="truncate">AI Assistant</span>
                </div>
              </div>

              {/* CTA button - responsive */}
              <div className="mt-4 sm:mt-6 md:mt-8 flex items-center gap-1.5 sm:gap-2 text-blue-600 dark:text-blue-400 font-semibold group-hover:gap-2 sm:group-hover:gap-3 transition-all text-xs sm:text-sm md:text-base">
                <span>Continue as Student</span>
                <span className="material-symbols-outlined text-[16px] sm:text-[18px] md:text-[20px]">arrow_forward</span>
              </div>
            </div>
          </button>

          {/* Admin Portal Card */}
          <button
            onClick={() => navigate('/admin')}
            className="group relative bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl sm:rounded-2xl md:rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-3xl p-4 sm:p-6 md:p-8 lg:p-10 min-h-[44px] w-full"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600"></div>

            <div className="flex flex-col items-center text-center">
              {/* Icon container - responsive sizing */}
              <div className="bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl md:rounded-2xl mb-3 sm:mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl sm:text-5xl md:text-6xl text-indigo-600 dark:text-indigo-400">admin_panel_settings</span>
              </div>

              {/* Title - responsive typography */}
              <h2 className="font-display text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-1.5 sm:mb-2 md:mb-3">
                Admin Portal
              </h2>

              {/* Description - responsive text and spacing */}
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-3 sm:mb-4 md:mb-6 leading-relaxed px-1 sm:px-2 md:px-0">
                Manage students, applications, documents, payments, and system settings
              </p>

              {/* Feature list - mobile-optimized */}
              <div className="flex flex-col gap-1 sm:gap-1.5 md:gap-2 w-full text-left">
                <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <span className="material-symbols-outlined text-indigo-600 dark:text-indigo-400 text-[14px] sm:text-[16px] md:text-[18px] flex-shrink-0">check_circle</span>
                  <span className="truncate">User Management</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <span className="material-symbols-outlined text-indigo-600 dark:text-indigo-400 text-[14px] sm:text-[16px] md:text-[18px] flex-shrink-0">check_circle</span>
                  <span className="truncate">Application Reviews</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <span className="material-symbols-outlined text-indigo-600 dark:text-indigo-400 text-[14px] sm:text-[16px] md:text-[18px] flex-shrink-0">check_circle</span>
                  <span className="truncate">Analytics & Reports</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <span className="material-symbols-outlined text-indigo-600 dark:text-indigo-400 text-[14px] sm:text-[16px] md:text-[18px] flex-shrink-0">check_circle</span>
                  <span className="truncate">System Configuration</span>
                </div>
              </div>

              {/* CTA button - responsive */}
              <div className="mt-4 sm:mt-6 md:mt-8 flex items-center gap-1.5 sm:gap-2 text-indigo-600 dark:text-indigo-400 font-semibold group-hover:gap-2 sm:group-hover:gap-3 transition-all text-xs sm:text-sm md:text-base">
                <span>Continue as Admin</span>
                <span className="material-symbols-outlined text-[16px] sm:text-[18px] md:text-[20px]">arrow_forward</span>
              </div>
            </div>
          </button>
        </div>

        {/* Mobile-optimized footer */}
        <div className="text-center mt-4 sm:mt-6 md:mt-8 px-3 sm:px-4 md:px-0">
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">
            Need help? {' '}
            <a href="#" className="font-semibold text-blue-600 dark:text-blue-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Contact Support
            </a>
          </p>
          <p className="text-[9px] sm:text-[10px] md:text-xs text-gray-500 dark:text-gray-400 font-medium">
            © 2024 EduFlow. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelectionPage;