
import React from 'react';
import { portfolioData } from '../data';

export const Education: React.FC = () => {
  return (
    <div className="space-y-4">
      {portfolioData.education.map((edu, index) => (
        <div key={index} className="text-sm">
          <h3 className="font-bold text-slate-100">{edu.degree}</h3>
          <p className="text-cyan-400">{edu.university}</p>
          <p className="text-slate-400 text-xs">{edu.location}</p>
        </div>
      ))}
    </div>
  );
};
