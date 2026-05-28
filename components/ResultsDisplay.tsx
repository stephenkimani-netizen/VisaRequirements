'use client';

import React from 'react';
import { CheckCircle, AlertCircle, Info, ExternalLink, FileCheck } from 'lucide-react';
import { VisaRequirement } from '@/lib/visaData';

interface ResultsDisplayProps {
  requirement: VisaRequirement | null;
  citizenship: string;
  destination: string;
  visaType: string;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({
  requirement,
  citizenship,
  destination,
  visaType,
}) => {
  if (!requirement) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass p-12 rounded-2xl text-center">
          <div className="flex justify-center mb-4">
            <Info className="w-16 h-16 text-slate-500" />
          </div>
          <h3 className="text-xl font-semibold text-slate-300 mb-2">
            System Standby
          </h3>
          <p className="text-slate-400">
            Please select your transit vector above to retrieve visa requirements
          </p>
        </div>
      </section>
    );
  }

  const statusColors = {
    'Visa Required': 'badge-required',
    'Visa on Arrival': 'badge-voa',
    'Electronic Travel Authorization': 'badge-voa',
    'Visa Exempt': 'badge-exempt',
  };

  const statusColor =
    statusColors[requirement.status as keyof typeof statusColors] ||
    'badge-required';

  const iconMap = {
    'Visa Required': AlertCircle,
    'Visa on Arrival': AlertCircle,
    'Electronic Travel Authorization': Info,
    'Visa Exempt': CheckCircle,
  };

  const StatusIcon =
    iconMap[requirement.status as keyof typeof iconMap] || Info;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-12">
      <div className="space-y-6 animate-fade-in">
        {/* Status Banner */}
        <div className={`glass ${statusColor} p-8 rounded-2xl border-2`}>
          <div className="flex items-center gap-4">
            <StatusIcon className="w-10 h-10" />
            <div>
              <h2 className="text-2xl font-bold">{requirement.status}</h2>
              <p className="text-sm opacity-80 mt-1">
                {citizenship} → {destination} ({visaType})
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Maximum Stay */}
          <div className="glass p-6 rounded-xl border border-slate-700/50">
            <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-indigo-400" />
              Maximum Stay Duration
            </h3>
            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
              <p className="text-indigo-300 font-semibold text-lg">
                {requirement.maxStay}
              </p>
              <p className="text-slate-400 text-sm mt-2">
                {requirement.stayCondition}
              </p>
            </div>
          </div>

          {/* Processing Time */}
          <div className="glass p-6 rounded-xl border border-slate-700/50">
            <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-400" />
              Processing Information
            </h3>
            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
              <p className="text-amber-300 font-semibold text-lg">
                {requirement.processingTime}
              </p>
              <p className="text-slate-400 text-sm mt-2">
                Estimated processing duration
              </p>
            </div>
          </div>
        </div>

        {/* Core Checklist */}
        <div className="glass p-8 rounded-xl border border-slate-700/50">
          <h3 className="text-lg font-semibold text-slate-100 mb-6 flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-indigo-400" />
            Required Documentation Checklist
          </h3>
          <div className="space-y-3">
            {requirement.requirements.map((req, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3 rounded-lg bg-slate-800/30 hover:bg-slate-800/50 transition-colors"
              >
                <div className="w-5 h-5 rounded border border-indigo-400 mt-0.5 flex items-center justify-center cursor-pointer hover:bg-indigo-400/20 transition-colors">
                  <span className="text-xs text-indigo-400">✓</span>
                </div>
                <span className="text-slate-200">{req}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Government Gateway */}
        <div className="glass p-8 rounded-xl border border-indigo-600/50 bg-indigo-950/20">
          <h3 className="text-lg font-semibold text-slate-100 mb-4">
            Official Government Application Portal
          </h3>
          <p className="text-slate-300 mb-6">
            Access the official visa application or travel authorization system for{' '}
            <span className="font-semibold">{destination}</span>.
          </p>
          <a
            href={requirement.officialLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-semibold transition-smooth hover:shadow-lg hover:shadow-indigo-500/50 hover:scale-105"
          >
            Access Official Portal
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ResultsDisplay;
