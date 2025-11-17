
import React from 'react';
import { portfolioData } from '../data';

export const ProfessionalSummary: React.FC = () => {
  return (
    <p className="text-slate-300 text-sm leading-relaxed">
      {portfolioData.summary}
    </p>
  );
};
