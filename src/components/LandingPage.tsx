import React from 'react';
import Header from './Header';
import Hero from './Hero';
import Stats from './Stats';
import Features from './Features';
import Journey from './Journey';
import CTA from './CTA';
import Footer from './Footer';
import AIChatSupport from './AIChatSupport';

interface LandingPageProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLoginClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ isDarkMode, toggleTheme, onLoginClick }) => {
  return (
    <>
      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLoginClick={onLoginClick} />
      <main className="flex-1 w-full">
        <Hero onLoginClick={onLoginClick} />
        <Stats />
        <Features />
        <Journey />
        <CTA />
      </main>
      <Footer />
      <AIChatSupport />
    </>
  );
};

export default LandingPage;
