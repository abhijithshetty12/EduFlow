import React from 'react';
import EduFlowLogo from '../assets/EduFlow Logo.png';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-950 pt-16 pb-8 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
              <img
                src={EduFlowLogo}
                alt="EduFlow Logo"
                className="h-10 w-auto object-contain"
              />
              <h1 className="font-display text-lg font-bold text-secondary dark:text-white tracking-tight">EduFlow</h1>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Empowering universities with next-gen onboarding solutions for students and administrators.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-secondary dark:text-white mb-4">For Students</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><a className="hover:text-primary transition-colors" href="#">Onboarding</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Courses</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Payments</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Hostel</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-secondary dark:text-white mb-4">For Admins</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><a className="hover:text-primary transition-colors" href="#">Dashboard</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">User Management</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Analytics</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Reports</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-secondary dark:text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><a className="hover:text-primary transition-colors" href="#">About</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Careers</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Legal</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400 dark:text-gray-600">© 2024 EduFlow Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <a className="text-gray-400 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined text-lg">public</span></a>
            <a className="text-gray-400 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined text-lg">work</span></a>
            <a className="text-gray-400 hover:text-primary transition-colors" href="#"><span className="material-symbols-outlined text-lg">code</span></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
