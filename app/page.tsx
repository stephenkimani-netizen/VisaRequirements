'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import MetricCards from '@/components/MetricCards';
import SearchMatrix from '@/components/SearchMatrix';
import ResultsDisplay from '@/components/ResultsDisplay';
import { VisaRequirement, getVisaRequirements } from '@/lib/visaData';

export default function Home() {
  const [citizenship, setCitizenship] = useState('');
  const [destination, setDestination] = useState('');
  const [visaType, setVisaType] = useState('');
  const [visaRequirement, setVisaRequirement] = useState<VisaRequirement | null>(null);
  const [lastSync, setLastSync] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSearch = () => {
    if (citizenship && destination && visaType) {
      const result = getVisaRequirements(citizenship, destination, visaType);
      setVisaRequirement(result);
      setLastSync(new Date());
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <main className="min-h-screen bg-slate-950">
      {/* Animated background gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-slate-700/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        <Header lastSync={lastSync} />
        <MetricCards />
        <SearchMatrix
          citizenship={citizenship}
          destination={destination}
          visaType={visaType}
          onCitizenshipChange={setCitizenship}
          onDestinationChange={setDestination}
          onVisaTypeChange={setVisaType}
          onSearch={handleSearch}
        />
        <ResultsDisplay
          requirement={visaRequirement}
          citizenship={citizenship}
          destination={destination}
          visaType={visaType}
        />
      </div>
    </main>
  );
}
