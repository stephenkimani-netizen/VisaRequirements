'use client';

import React from 'react';
import { Globe, CheckCircle } from 'lucide-react';

interface HeaderProps {
  lastSync: Date;
}

const Header: React.FC<HeaderProps> = ({ lastSync }) => {
  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-600/20 border border-indigo-500/50">
              <Globe className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-indigo-200 bg-clip-text text-transparent">
                VisaRadar
              </h1>
              <p className="text-xs text-slate-400">Global Visa Intelligence</p>
            </div>
          </div>

          {/* Status Tag */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-900/20 border border-emerald-700/50">
            <CheckCircle className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-sm font-medium text-emerald-300">
              Global Rules Database Active
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
