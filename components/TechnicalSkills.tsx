
import React from 'react';
import { portfolioData } from '../data';

export const TechnicalSkills: React.FC = () => {
  return (
    <div className="space-y-4">
      {portfolioData.skills.map((category, index) => (
        <div key={index}>
          <h3 className="text-sm font-semibold text-cyan-400 mb-2">{category.category}</h3>
          <div className="flex flex-wrap gap-2">
            {category.skills.map((skill, skillIndex) => (
              <span key={skillIndex} className="bg-slate-700 text-slate-200 text-xs font-medium px-2.5 py-1 rounded-full">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
