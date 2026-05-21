import React, { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

interface AuthPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onBackToHome: () => void;
  onLoginSuccess: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ isDarkMode, toggleTheme, onBackToHome, onLoginSuccess }) => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (authMode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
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
    <div className="bg-background-light dark:bg-background-dark text-secondary dark:text-gray-100 antialiased min-h-screen flex flex-col relative overflow-hidden font-sans">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[30%] bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-[20%] -left-[10%] w-[40%] h-[20%] bg-blue-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={onBackToHome}
        >
          <div className="bg-primary/10 p-2 rounded-lg text-primary">
            <span className="material-symbols-outlined text-2xl">school</span>
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-secondary dark:text-white">StudentCmd</span>
        </div>
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="flex items-center justify-center p-2 rounded-full bg-white dark:bg-gray-800 shadow-sm text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
      </div>

      <main className="flex-1 flex items-center justify-center p-4 z-10 w-full max-w-md mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft w-full p-6 md:p-8 relative border border-gray-100 dark:border-gray-700">
          <div className="text-center mb-8">
            <h1 className="font-display text-2xl font-bold text-secondary dark:text-white mb-2">
              {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {authMode === 'login'
                ? 'Sign in to your student command center'
                : 'Join the next-gen onboarding experience'}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          <div className="bg-gray-100 dark:bg-gray-900/50 p-1 rounded-xl flex mb-8 relative">
            <div
              className={`w-1/2 h-[calc(100%-8px)] absolute top-1 bg-white dark:bg-gray-700 rounded-lg shadow-sm transition-all duration-300 ease-in-out z-0 ${authMode === 'login' ? 'left-1' : 'left-[calc(50%)]'
                }`}
            ></div>

            <button
              onClick={() => setAuthMode('login')}
              className={`relative z-10 flex-1 py-2.5 text-center text-sm font-semibold font-display rounded-lg transition-colors ${authMode === 'login' ? 'text-secondary dark:text-white' : 'text-gray-500 dark:text-gray-400'
                }`}
            >
              Login
            </button>
            <button
              onClick={() => setAuthMode('register')}
              className={`relative z-10 flex-1 py-2.5 text-center text-sm font-semibold font-display rounded-lg transition-colors ${authMode === 'register' ? 'text-secondary dark:text-white' : 'text-gray-500 dark:text-gray-400'
                }`}
            >
              Register
            </button>
          </div>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div className="space-y-1.5">
              <label className="block font-display text-sm font-medium text-secondary dark:text-gray-200" htmlFor="email">
                Email or Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <span className="material-symbols-outlined text-[20px]">mail</span>
                </div>
                <input
                  required
                  className="block w-full rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 py-3 pl-10 pr-4 text-sm text-secondary dark:text-white placeholder-gray-400 focus:border-primary focus:ring-primary shadow-sm transition-all outline-none border hover:border-gray-300 dark:hover:border-gray-600"
                  id="email"
                  name="email"
                  placeholder="student@university.edu"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block font-display text-sm font-medium text-secondary dark:text-gray-200" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <span className="material-symbols-outlined text-[20px]">lock</span>
                </div>
                <input
                  required
                  className="block w-full rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 py-3 pl-10 pr-10 text-sm text-secondary dark:text-white placeholder-gray-400 focus:border-primary focus:ring-primary shadow-sm transition-all outline-none border hover:border-gray-300 dark:hover:border-gray-600"
                  id="password"
                  name="password"
                  placeholder="••••••••••••"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-secondary dark:hover:text-white transition-colors"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center">
                  <input className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 checked:bg-primary checked:border-primary transition-all" type="checkbox" />
                  <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    <span className="material-symbols-outlined text-[14px] font-bold">check</span>
                  </span>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400 group-hover:text-secondary dark:group-hover:text-white transition-colors">Remember me</span>
              </label>
              <a className="text-sm font-display font-medium text-primary hover:text-primary-dark transition-colors" href="#">
                Forgot Password?
              </a>
            </div>

            <button
              disabled={loading}
              className={`w-full bg-primary hover:bg-primary-dark text-white font-display font-semibold py-3.5 px-4 rounded-xl shadow-glow transition-all duration-200 transform active:scale-[0.98] flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              type="submit"
            >
              <span>{loading ? 'Processing...' : (authMode === 'login' ? 'Login' : 'Sign Up')}</span>
              {!loading && <span className="material-symbols-outlined text-[20px]">arrow_forward</span>}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-gray-100 dark:border-gray-700"></div>
              <span className="flex-shrink-0 mx-4 text-xs font-medium text-gray-400 uppercase tracking-wider font-display">Quick Access</span>
              <div className="flex-grow border-t border-gray-100 dark:border-gray-700"></div>
            </div>
            <div className="flex gap-4 mt-4 justify-center">
              <button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-3 h-12 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors bg-white dark:bg-gray-800 group relative overflow-hidden disabled:opacity-50"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">Continue with Google</span>
              </button>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                className="font-semibold text-secondary dark:text-white hover:text-primary transition-colors"
              >
                {authMode === 'login' ? 'Register now' : 'Login now'}
              </button>
            </p>
          </div>
        </div>
      </main>

      <div className="relative z-10 py-6 text-center">
        <p className="text-xs text-gray-400 dark:text-gray-500">© 2024 EduFlow. Secure Onboarding Command Center.</p>
      </div>
    </div>
  );
};

export default AuthPage;
