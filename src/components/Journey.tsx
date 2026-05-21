
import React from 'react';

interface StepProps {
  icon: string;
  title: string;
  description: string;
  isActive?: boolean;
}

const Step: React.FC<StepProps> = ({ icon, title, description, isActive }) => (
  <div className="flex md:flex-col items-start md:items-center gap-6 md:gap-4 group">
    <div className="relative shrink-0">
      <div className={`w-12 h-12 rounded-full bg-white dark:bg-gray-800 border-2 ${isActive ? 'border-primary text-primary' : 'border-gray-300 dark:border-gray-600 text-gray-500'} flex items-center justify-center group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors shadow-sm`}>
        <span className="material-symbols-outlined">{icon}</span>
      </div>
    </div>
    <div className="pt-2 md:pt-0 md:text-center">
      <h4 className="font-bold text-secondary dark:text-white text-lg">{title}</h4>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{description}</p>
    </div>
  </div>
);

const Journey: React.FC = () => {
  const steps = [
    { icon: 'mark_email_read', title: 'Admission Offer', description: 'Instant digital offer letter generation.', isActive: true },
    { icon: 'verified_user', title: 'Doc Verification', description: 'Secure upload and auto-check system.' },
    { icon: 'groups', title: 'Orientation', description: 'Schedule and manage introduction sessions.' },
    { icon: 'fact_check', title: 'Compliance', description: 'Final validation before Day 1.' },
  ];

  return (
    <section id="journey" className="bg-white dark:bg-gray-900 py-16 md:py-24 border-y border-gray-200 dark:border-gray-800">
      <div className="px-4 max-w-4xl mx-auto">
        <div className="mb-12 text-center md:text-left">
          <h2 className="font-display text-3xl font-bold text-secondary dark:text-white mb-3">Student Journey</h2>
          <p className="text-gray-600 dark:text-gray-400">Streamlined progression from offer to campus life.</p>
        </div>
        
        <div className="relative pl-6 md:pl-0">
          {/* Vertical Line for Mobile */}
          <div className="absolute left-6 top-2 bottom-4 w-0.5 bg-gray-200 dark:bg-gray-700 md:left-1/2 md:-translate-x-1/2 md:hidden"></div>
          {/* Horizontal Line for Desktop */}
          <div className="hidden md:block absolute top-6 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-700 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10">
            {steps.map((step, idx) => (
              <Step key={idx} {...step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
