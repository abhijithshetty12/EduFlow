
import React from 'react';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-surface dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-soft hover:shadow-lg transition-shadow group">
    <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
      <span className="material-symbols-outlined text-[28px]">{icon}</span>
    </div>
    <h3 className="font-display text-lg font-bold text-secondary dark:text-white mb-2">{title}</h3>
    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{description}</p>
  </div>
);

const Features: React.FC = () => {
  const features = [
    { icon: 'dashboard', title: 'Control Tower', description: 'Centralized dashboard for all student data giving you a birds-eye view of the entire process.' },
    { icon: 'shield', title: 'Deadline Shield', description: 'Predictive alerts for missing deadlines ensuring no student falls through the cracks.' },
    { icon: 'description', title: 'Smart Docs', description: 'Automated document verification powered by OCR to speed up the acceptance workflow.' },
    { icon: 'smart_toy', title: '24/7 Support', description: 'AI chatbot for instant query resolution, handling common questions day and night.' },
  ];

  return (
    <section id="features" className="px-4 py-16 md:py-24 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary dark:text-white mb-4">Command Center Features</h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg">Everything you need to manage student onboarding efficiently in one centralized platform.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, idx) => (
          <FeatureCard key={idx} {...feature} />
        ))}
      </div>
    </section>
  );
};

export default Features;
