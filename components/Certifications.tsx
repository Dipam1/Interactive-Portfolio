
import React from 'react';
import { portfolioData } from '../data';

export const Certifications: React.FC = () => {
  return (
    <div className="space-y-3">
      {portfolioData.certifications.map((cert, index) => (
        <div key={index} className="text-sm">
          <h3 className="font-semibold text-slate-200">{cert.name}</h3>
          <div className="flex justify-between items-baseline text-xs text-slate-400">
            <span>{cert.issuer}</span>
            <span>{cert.date}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
