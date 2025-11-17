
import React from 'react';
import { portfolioData } from '../data';

export const Experience: React.FC = () => {
  return (
    <div className="space-y-6">
      {portfolioData.experience.map((job, index) => (
        <div key={index} className="text-sm">
          <div className="flex justify-between items-baseline">
            <h3 className="font-bold text-slate-100">{job.role}</h3>
            <p className="text-xs text-slate-400">{job.period}</p>
          </div>
          <p className="text-cyan-400 text-sm">{job.company} - {job.location}</p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-slate-300 text-xs">
            {job.responsibilities.map((resp, i) => (
              <li key={i}>{resp}</li>
            ))}
          </ul>
           <div className="flex flex-wrap gap-2 mt-3">
            {job.technologies.map((tech, i) => (
              <span key={i} className="bg-slate-700/50 text-slate-300 text-[10px] font-medium px-2 py-0.5 rounded">
                {tech}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
