import React, { useState } from 'react';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

interface AdminLoginPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onBackToHome: () => void;
  onLoginSuccess: () => void;
}

const AdminLoginPage: React.FC<AdminLoginPageProps> = ({
  isDarkMode,
  toggleTheme,
  onBackToHome,
  onLoginSuccess
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      onLoginSuccess();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');

    try {
      await signInWithPopup(auth, googleProvider);
      onLoginSuccess();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-indigo-950 dark:to-purple-950 flex items-center justify-center p-3 sm:p-4 md:p-8 overflow-hidden transition-colors duration-300">
      {/* Mobile-optimized background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Top-left gradient - scaled down for mobile */}
        <div className="absolute -top-[30%] -left-[20%] w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] md:w-[600px] md:h-[600px] bg-gradient-to-br from-indigo-400/15 to-purple-500/15 sm:from-indigo-400/18 sm:to-purple-500/18 md:from-indigo-400/20 md:to-purple-500/20 dark:from-indigo-600/8 dark:to-purple-700/8 sm:dark:from-indigo-600/9 sm:dark:to-purple-700/9 md:dark:from-indigo-600/10 md:dark:to-purple-700/10 rounded-full blur-2xl sm:blur-3xl animate-pulse"></div>
        
        {/* Bottom-right gradient - scaled down for mobile */}
        <div className="absolute -bottom-[30%] -right-[20%] w-[350px] h-[350px] sm:w-[500px] sm:h-[500px] md:w-[700px] md:h-[700px] bg-gradient-to-tl from-pink-400/15 to-purple-500/15 sm:from-pink-400/18 sm:to-purple-500/18 md:from-pink-400/20 md:to-purple-500/20 dark:from-pink-600/8 dark:to-purple-700/8 sm:dark:from-pink-600/9 sm:dark:to-purple-700/9 md:dark:from-pink-600/10 md:dark:to-purple-700/10 rounded-full blur-2xl sm:blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Center gradient - scaled down for mobile */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] md:w-[500px] md:h-[500px] bg-gradient-to-r from-blue-400/8 to-indigo-500/8 sm:from-blue-400/9 sm:to-indigo-500/9 md:from-blue-400/10 md:to-indigo-500/10 dark:from-blue-600/4 dark:to-indigo-700/4 sm:dark:from-blue-600/4.5 sm:dark:to-indigo-700/4.5 md:dark:from-blue-600/5 md:dark:to-indigo-700/5 rounded-full blur-2xl sm:blur-3xl"></div>

        {/* Grid pattern - smaller on mobile */}
        <div
          className="absolute inset-0 opacity-[0.02] sm:opacity-[0.025] md:opacity-[0.03] dark:opacity-[0.03] sm:dark:opacity-[0.04] md:dark:opacity-[0.05]"
          style={{
            backgroundImage: 'linear-gradient(to right, #8b5cf6 1px, transparent 1px), linear-gradient(to bottom, #8b5cf6 1px, transparent 1px)',
            backgroundSize: '40px 40px', // Smaller grid on mobile, will be overridden by sm: and md:
          }}
        ></div>
        
        {/* Additional responsive grid patterns */}
        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04] hidden sm:block md:hidden"
          style={{
            backgroundImage: 'linear-gradient(to right, #8b5cf6 1px, transparent 1px), linear-gradient(to bottom, #8b5cf6 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        ></div>
        
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] hidden md:block"
          style={{
            backgroundImage: 'linear-gradient(to right, #8b5cf6 1px, transparent 1px), linear-gradient(to bottom, #8b5cf6 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        ></div>
      </div>

      {/* Mobile-optimized header */}
      <div className="absolute top-0 left-0 right-0 z-20 px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-5 flex items-center justify-between max-w-7xl mx-auto w-full">
        <button
          onClick={onBackToHome}
          className="flex items-center gap-1.5 sm:gap-2 md:gap-2.5 group transition-all hover:scale-105 min-h-[44px] flex-1 min-w-0 mr-2"
        >
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-500 p-1.5 sm:p-2 md:p-2.5 rounded-lg sm:rounded-xl shadow-lg group-hover:shadow-xl transition-all flex-shrink-0">
            <span className="material-symbols-outlined text-white text-lg sm:text-xl md:text-2xl">admin_panel_settings</span>
          </div>
          <div className="flex flex-col items-start min-w-0">
            <span className="font-display font-bold text-sm sm:text-base md:text-lg tracking-tight text-gray-900 dark:text-white truncate">EduFlow Admin</span>
            <span className="text-[9px] sm:text-[10px] md:text-xs text-gray-500 dark:text-gray-400 font-medium hidden sm:inline truncate">Command Center</span>
          </div>
        </button>

        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="flex items-center justify-center p-2 sm:p-2.5 rounded-lg sm:rounded-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-md hover:shadow-lg text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all hover:scale-105 min-h-[44px] min-w-[44px] flex-shrink-0"
        >
          <span className="material-symbols-outlined text-[20px] sm:text-[22px]">
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
      </div>

      {/* Mobile-optimized main content */}
      <div className="relative z-10 w-full max-w-[340px] sm:max-w-[400px] md:max-w-[460px] animate-in fade-in zoom-in duration-500 mt-16 sm:mt-0">
        <div className="relative bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600"></div>

          <div className="p-4 sm:p-6 md:p-8 lg:p-10">
            {/* Mobile-optimized header section */}
            <div className="text-center mb-5 sm:mb-6 md:mb-8">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 border border-indigo-200/50 dark:border-indigo-700/50 mb-3 sm:mb-4">
                <span className="material-symbols-outlined text-indigo-600 dark:text-indigo-400 text-sm sm:text-base md:text-[18px]">verified_user</span>
                <span className="text-[10px] sm:text-xs md:text-sm font-semibold text-indigo-700 dark:text-indigo-300">Authorized Access Only</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-1.5 sm:mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                Admin Portal
              </h1>
              <p className="text-[11px] sm:text-xs md:text-sm text-gray-600 dark:text-gray-400 font-medium px-2 sm:px-0">
                Sign in with your administrator credentials
              </p>
            </div>

            {error && (
              <div className="mb-3 sm:mb-4 p-2.5 sm:p-3 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800">
                <p className="text-xs sm:text-sm text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}

            <form className="space-y-3 sm:space-y-4 md:space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-1.5 sm:space-y-2">
                <label
                  className="block font-display text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200"
                  htmlFor="admin-email"
                >
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-2.5 sm:pl-3 md:pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors">
                    <span className="material-symbols-outlined text-base sm:text-lg md:text-[20px]">admin_panel_settings</span>
                  </div>
                  <input
                    required
                    className="block w-full rounded-lg sm:rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm py-2.5 sm:py-3 md:py-3.5 pl-9 sm:pl-10 md:pl-11 pr-3 sm:pr-4 text-xs sm:text-sm font-medium text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-900/30 shadow-sm hover:border-gray-300 dark:hover:border-gray-600 transition-all outline-none"
                    id="admin-email"
                    name="email"
                    placeholder="admin@eduflow.com"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <label
                  className="block font-display text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200"
                  htmlFor="admin-password"
                >
                  Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-2.5 sm:pl-3 md:pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors">
                    <span className="material-symbols-outlined text-base sm:text-lg md:text-[20px]">lock</span>
                  </div>
                  <input
                    required
                    className="block w-full rounded-lg sm:rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm py-2.5 sm:py-3 md:py-3.5 pl-9 sm:pl-10 md:pl-11 pr-10 sm:pr-12 text-xs sm:text-sm font-medium text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-900/30 shadow-sm hover:border-gray-300 dark:hover:border-gray-600 transition-all outline-none"
                    id="admin-password"
                    name="password"
                    placeholder="Enter your password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-2.5 sm:pr-3 md:pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors min-w-[44px]"
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <span className="material-symbols-outlined text-base sm:text-lg md:text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5 sm:pt-1">
                <label className="flex items-center gap-1.5 sm:gap-2 cursor-pointer group">
                  <div className="relative flex items-center">
                    <input
                      className="peer h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-[18px] md:w-[18px] cursor-pointer appearance-none rounded-md border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 checked:bg-gradient-to-br checked:from-indigo-600 checked:to-purple-600 checked:border-transparent transition-all"
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      id="remember-me"
                    />
                    <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                      <span className="material-symbols-outlined text-[10px] sm:text-xs md:text-[14px] font-bold">check</span>
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors">
                    Remember me
                  </span>
                </label>
                <a
                  className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                  href="#"
                >
                  Forgot Password?
                </a>
              </div>

              <button
                disabled={loading}
                className={`w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-display font-bold py-3 sm:py-3.5 md:py-4 px-4 sm:px-6 rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-1.5 sm:gap-2 md:gap-2.5 mt-4 sm:mt-6 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                type="submit"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span className="text-sm sm:text-base">Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span className="text-sm sm:text-base">Sign In Securely</span>
                    <span className="material-symbols-outlined text-base sm:text-lg md:text-[20px]">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            <div className="relative flex py-4 sm:py-5 md:py-6 items-center">
              <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
              <span className="flex-shrink-0 mx-2.5 sm:mx-3 md:mx-4 text-[10px] sm:text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Quick Access
              </span>
              <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 md:gap-4 mt-3 sm:mt-4 justify-center">
              <button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 sm:gap-3 h-10 sm:h-11 md:h-12 rounded-lg sm:rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors bg-white dark:bg-gray-800 group relative overflow-hidden disabled:opacity-50"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">Continue with Google</span>
              </button>
            </div>

            <div className="mt-6 sm:mt-8 p-2.5 sm:p-3 md:p-4 rounded-lg sm:rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50">
              <div className="flex items-start gap-1.5 sm:gap-2 md:gap-3">
                <span className="material-symbols-outlined text-amber-600 dark:text-amber-500 text-base sm:text-lg md:text-[20px] mt-0.5 flex-shrink-0">info</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] sm:text-xs font-semibold text-amber-900 dark:text-amber-200 mb-0.5 sm:mb-1">Security Notice</p>
                  <p className="text-[10px] sm:text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                    All admin sessions are monitored and logged. Unauthorized access attempts will be reported.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-4 sm:mt-6 px-2">
          <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 font-medium">
            © 2024 EduFlow Admin Panel. All rights reserved. • Secure • Encrypted • Monitored
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;