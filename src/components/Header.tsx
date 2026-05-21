import React, { useState } from 'react';
import EduFlowLogo from '../assets/EduFlow Logo.png';

interface HeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLoginClick: () => void;
}

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Journey', href: '#journey' },
];

const Header: React.FC<HeaderProps> = ({ isDarkMode, toggleTheme, onLoginClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-background-dark/85 backdrop-blur-lg border-b border-gray-200/70 dark:border-white/10 shadow-soft">
      <div className="px-4 sm:px-6 h-16 flex items-center justify-between max-w-7xl mx-auto w-full">

        {/* Logo */}
        <div
          className="flex items-center gap-2.5 cursor-pointer select-none group"
          onClick={() => window.location.reload()}
          role="button"
          tabIndex={0}
          aria-label="EduFlow home"
          onKeyDown={(e) => e.key === 'Enter' && window.location.reload()}
        >
          <img
            src={EduFlowLogo}
            alt="EduFlow Logo"
            className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-lg font-bold text-secondary dark:text-white tracking-tight">
            EduFlow
          </span>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-1.5">

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1 mr-3" aria-label="Main navigation">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="px-3 py-1.5 rounded-full text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary hover:bg-primary/10 dark:hover:bg-primary/15 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-1"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop Login */}
          <button
            onClick={onLoginClick}
            className="hidden sm:block text-sm font-semibold text-primary hover:text-primary-dark px-3 py-1.5 rounded-lg hover:bg-primary/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-1"
          >
            Login
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary hover:bg-gray-100 dark:hover:bg-white/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-1"
          >
            <span className="material-symbols-outlined text-[20px] leading-none">
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Mobile hamburger */}
          <button
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden p-2 rounded-lg text-secondary dark:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-1"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="material-symbols-outlined leading-none">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="px-4 pb-5 pt-2 bg-white/90 dark:bg-background-dark/95 border-t border-gray-200/60 dark:border-white/10 flex flex-col gap-1">
          {/* Nav links */}
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={closeMobileMenu}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-primary hover:bg-primary/10 dark:hover:bg-primary/15 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              {label}
            </a>
          ))}

          {/* Divider */}
          <div className="my-2 border-t border-gray-200 dark:border-white/10" />

          {/* CTA */}
          <button
            onClick={() => { closeMobileMenu(); onLoginClick(); }}
            className="w-full py-2.5 px-4 rounded-lg bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 shadow-glow"
          >
            Login / Get Started
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
