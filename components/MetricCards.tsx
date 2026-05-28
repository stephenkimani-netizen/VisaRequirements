'use client';

import React from 'react';
import { Globe, GitBranch, Clock } from 'lucide-react';

const MetricCards: React.FC = () => {
  const metrics = [
    {
      label: 'Countries Tracked',
      value: '190+',
      icon: Globe,
      color: 'indigo',
    },
    {
      label: 'Visa Categories',
      value: '8+',
      icon: GitBranch,
      color: 'cyan',
    },
    {
      label: 'Last Synchronized',
      value: 'Real-time',
      icon: Clock,
      color: 'emerald',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {metrics.map((metric, idx) => {
          const Icon = metric.icon;
          const colorClass = {
            indigo: 'bg-indigo-900/20 border-indigo-700/50 text-indigo-400',
            cyan: 'bg-cyan-900/20 border-cyan-700/50 text-cyan-400',
            emerald: 'bg-emerald-900/20 border-emerald-700/50 text-emerald-400',
          }[metric.color];

          return (
            <div
              key={idx}
              className={`glass border ${colorClass} p-6 rounded-xl transition-smooth hover:scale-105`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400 mb-1">{metric.label}</p>
                  <p className="text-3xl font-bold text-slate-100">{metric.value}</p>
                </div>
                <Icon className="w-10 h-10 opacity-50" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default MetricCards;
