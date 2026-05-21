
import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { label: 'Fewer Queries', value: '50%' },
    { label: 'Faster Enrollment', value: '2x' },
    { label: 'Auto-Support', value: '24/7' },
    { label: 'Satisfaction Rate', value: '98%' },
  ];

  return (
    <section className="py-8 bg-white dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800">
      <div className="px-4 max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-primary font-display mb-1">{stat.value}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
