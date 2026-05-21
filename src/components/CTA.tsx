import React from 'react';
import { useNavigate } from 'react-router-dom';

const CTA: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="px-4 py-16">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-blue-400 dark:from-blue-700 dark:to-primary-dark shadow-xl text-center px-6 py-12 md:py-20 max-w-5xl mx-auto">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="relative z-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">Ready to transform your campus?</h2>
          <p className="text-blue-50 text-lg mb-8 max-w-xl mx-auto">Join EduFlow today and provide seamless experiences for both students and administrators across your entire institution.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('/role-selection')} className="bg-white text-primary font-bold py-3.5 px-8 rounded-xl shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all transform hover:-translate-y-0.5">
              Get Started
            </button>
            <button className="bg-transparent border-2 border-white/30 text-white font-bold py-3.5 px-8 rounded-xl hover:bg-white/10 transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
