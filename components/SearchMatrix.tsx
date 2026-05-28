'use client';

import React, { useState, useMemo } from 'react';
import { Search, MapPin, Briefcase, ArrowRight } from 'lucide-react';
import { COUNTRIES, VISA_TYPES } from '@/lib/visaData';

interface SearchMatrixProps {
  citizenship: string;
  destination: string;
  visaType: string;
  onCitizenshipChange: (value: string) => void;
  onDestinationChange: (value: string) => void;
  onVisaTypeChange: (value: string) => void;
  onSearch: () => void;
}

const SearchMatrix: React.FC<SearchMatrixProps> = ({
  citizenship,
  destination,
  visaType,
  onCitizenshipChange,
  onDestinationChange,
  onVisaTypeChange,
  onSearch,
}) => {
  const [citizenshipSearch, setCitizenshipSearch] = useState('');
  const [destinationSearch, setDestinationSearch] = useState('');
  const [activeCitizenshipDropdown, setActiveCitizenshipDropdown] = useState(false);
  const [activeDestinationDropdown, setActiveDestinationDropdown] = useState(false);

  const filteredCitizenship = useMemo(
    () =>
      COUNTRIES.filter((c) =>
        c.toLowerCase().includes(citizenshipSearch.toLowerCase())
      ),
    [citizenshipSearch]
  );

  const filteredDestination = useMemo(
    () =>
      COUNTRIES.filter(
        (c) =>
          c.toLowerCase().includes(destinationSearch.toLowerCase()) &&
          c !== citizenship
      ),
    [destinationSearch, citizenship]
  );

  const isComplete = citizenship && destination && visaType;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="glass glass-hover p-8 rounded-2xl">
        <h2 className="text-xl font-semibold text-slate-100 mb-8 flex items-center gap-2">
          <Search className="w-5 h-5 text-indigo-400" />
          Select Your Transit Vector
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Citizenship Selector */}
          <div className="relative">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Country of Citizenship
            </label>
            <div className="relative">
              <button
                onClick={() => setActiveCitizenshipDropdown(!activeCitizenshipDropdown)}
                className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-600 text-slate-100 text-left flex items-center justify-between transition-smooth hover:border-indigo-500/50 focus:outline-none focus:border-indigo-500"
              >
                <span>
                  {citizenship ? (
                    <span className="text-slate-100">{citizenship}</span>
                  ) : (
                    <span className="text-slate-500">Select Country...</span>
                  )}
                </span>
                <MapPin className="w-4 h-4 text-slate-400" />
              </button>

              {activeCitizenshipDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-slate-600 rounded-lg shadow-lg z-20">
                  <input
                    type="text"
                    placeholder="Search countries..."
                    value={citizenshipSearch}
                    onChange={(e) => setCitizenshipSearch(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-900 border-b border-slate-600 rounded-t-lg text-slate-100 placeholder-slate-500 focus:outline-none"
                  />
                  <div className="max-h-48 overflow-y-auto">
                    {filteredCitizenship.map((country) => (
                      <button
                        key={country}
                        onClick={() => {
                          onCitizenshipChange(country);
                          setActiveCitizenshipDropdown(false);
                          setCitizenshipSearch('');
                        }}
                        className="w-full px-4 py-2 text-left text-slate-300 hover:bg-indigo-600/30 transition-colors"
                      >
                        {country}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Destination Selector */}
          <div className="relative">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Target Destination
            </label>
            <div className="relative">
              <button
                onClick={() => setActiveDestinationDropdown(!activeDestinationDropdown)}
                className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-600 text-slate-100 text-left flex items-center justify-between transition-smooth hover:border-indigo-500/50 focus:outline-none focus:border-indigo-500"
              >
                <span>
                  {destination ? (
                    <span className="text-slate-100">{destination}</span>
                  ) : (
                    <span className="text-slate-500">Select Country...</span>
                  )}
                </span>
                <MapPin className="w-4 h-4 text-slate-400" />
              </button>

              {activeDestinationDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-slate-600 rounded-lg shadow-lg z-20">
                  <input
                    type="text"
                    placeholder="Search countries..."
                    value={destinationSearch}
                    onChange={(e) => setDestinationSearch(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-900 border-b border-slate-600 rounded-t-lg text-slate-100 placeholder-slate-500 focus:outline-none"
                  />
                  <div className="max-h-48 overflow-y-auto">
                    {filteredDestination.length > 0 ? (
                      filteredDestination.map((country) => (
                        <button
                          key={country}
                          onClick={() => {
                            onDestinationChange(country);
                            setActiveDestinationDropdown(false);
                            setDestinationSearch('');
                          }}
                          className="w-full px-4 py-2 text-left text-slate-300 hover:bg-indigo-600/30 transition-colors"
                        >
                          {country}
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-2 text-slate-500">No countries found</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Visa Type Selector */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Visa Purpose / Type
            </label>
            <select
              value={visaType}
              onChange={(e) => onVisaTypeChange(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-600 text-slate-100 transition-smooth hover:border-indigo-500/50 focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="">Select Type...</option>
              {VISA_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Search Button */}
        <div className="flex justify-center">
          <button
            onClick={onSearch}
            disabled={!isComplete}
            className={`px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-smooth ${
              isComplete
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white hover:shadow-lg hover:shadow-indigo-500/50'
                : 'bg-slate-700 text-slate-400 cursor-not-allowed'
            }`}
          >
            Retrieve Requirements
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SearchMatrix;
