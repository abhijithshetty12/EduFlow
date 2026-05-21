import React from 'react';

interface HeroProps {
  onLoginClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onLoginClick }) => {
  return (
    <section className="px-4 pt-8 pb-12 md:py-16 lg:py-24 max-w-7xl mx-auto flex flex-col md:flex-row gap-10 items-center">
      {/* Text Content */}
      <div className="flex-1 flex flex-col gap-6 text-left max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 w-fit">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-xs font-semibold text-primary uppercase tracking-wide">AI-Powered Platform</span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-secondary dark:text-white leading-[1.15] tracking-tight">
          Your Complete <span className="text-primary relative inline-block">
            Campus Solution
            <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/20" preserveAspectRatio="none" viewBox="0 0 100 10">
              <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="8"></path>
            </svg>
          </span>
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed max-w-lg">
          EduFlow serves both students and administrators with AI-driven onboarding, document management, course registration, payments, and more. One platform for the entire campus ecosystem.
        </p>
        <div className="flex flex-wrap gap-4 mt-2">
          <button 
            onClick={onLoginClick}
            className="bg-primary hover:bg-primary-dark text-white font-semibold py-3.5 px-8 rounded-xl shadow-glow transition-all transform active:scale-95 flex items-center gap-2"
          >
            <span>Get Started</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
          <button 
            onClick={onLoginClick}
            className="bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 text-secondary dark:text-white font-semibold py-3.5 px-8 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all transform active:scale-95"
          >
            Login
          </button>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <img 
                key={i}
                alt={`User ${i}`} 
                className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800 object-cover" 
                src={`https://picsum.photos/seed/${i + 10}/100/100`}
              />
            ))}
          </div>
          <p>Trusted by 200+ universities</p>
        </div>
      </div>

      {/* Hero Image / Visual */}
      <div className="flex-1 w-full relative group">
        <div className="absolute -top-10 -right-10 w-72 h-72 bg-blue-200/50 rounded-full blur-3xl dark:bg-blue-900/30 -z-10"></div>
        <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          {/* Fake Browser Header */}
          <div className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 p-3 flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          {/* Dashboard Image */}
          <div className="relative aspect-[4/3] w-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
            <img 
              alt="Dashboard Analytics Interface" 
              className="w-full h-full object-cover object-top opacity-90 hover:scale-105 transition-transform duration-700" 
              src="https://picsum.photos/seed/dashboard/800/600"
            />
            {/* Floating Card Overlay */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur shadow-lg p-4 rounded-xl border border-gray-100 dark:border-gray-700 animate-[bounce_3s_infinite]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase">Current Enrollment</span>
                <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">+12%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                <div className="bg-primary h-2.5 rounded-full" style={{ width: '75%' }}></div>
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>Target: 5,000</span>
                <span>3,750 Onboarded</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
