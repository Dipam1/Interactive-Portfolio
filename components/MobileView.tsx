
import React from 'react';
import { ProfessionalSummary } from './ProfessionalSummary';
import { TechnicalSkills } from './TechnicalSkills';
import { Experience } from './Experience';
import { Education } from './Education';
import { Certifications } from './Certifications';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="bg-slate-800/50 backdrop-blur-lg rounded-lg shadow-lg border border-slate-700 mb-6">
    <h2 className="text-lg font-bold text-cyan-400 p-4 border-b border-slate-700">{title}</h2>
    <div className="p-4">{children}</div>
  </section>
);

const MobileView: React.FC = () => {
  return (
    <div className="mt-8 overflow-y-auto h-[calc(100vh-200px)] pb-12 pr-2 scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
      <Section title="Professional Summary">
        <ProfessionalSummary />
      </Section>
      <Section title="Technical Skills">
        <TechnicalSkills />
      </Section>
      <Section title="Experience">
        <Experience />
      </Section>
      <Section title="Education">
        <Education />
      </Section>
      <Section title="Certifications">
        <Certifications />
      </Section>
    </div>
  );
};

export default MobileView;
