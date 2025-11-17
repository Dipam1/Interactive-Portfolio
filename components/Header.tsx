
import React from 'react';
import { portfolioData } from '../data';
import { MailIcon } from './icons/MailIcon';
import { PhoneIcon } from './icons/PhoneIcon';
import { LinkedinIcon } from './icons/LinkedinIcon';
import { LocationIcon } from './icons/LocationIcon';

export const Header: React.FC = () => {
  const { name, title, location, contact } = portfolioData;
  return (
    <header className="absolute top-4 left-4 md:left-8 w-[calc(100%-32px)] md:w-auto">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-100">{name}</h1>
      <h2 className="text-lg md:text-xl font-light text-cyan-400">{title}</h2>
      <div className="flex flex-col md:flex-row md:items-center gap-x-6 gap-y-2 mt-3 text-sm text-slate-400">
        <div className="flex items-center gap-2">
            <LocationIcon className="w-4 h-4 text-slate-500" />
            <span>{location}</span>
        </div>
        <div className="flex items-center gap-2">
            <PhoneIcon className="w-4 h-4 text-slate-500" />
            <a href={`tel:${contact.phone}`} className="hover:text-cyan-400 transition-colors">{contact.phone}</a>
        </div>
        <div className="flex items-center gap-2">
            <MailIcon className="w-4 h-4 text-slate-500" />
            <a href={`mailto:${contact.email}`} className="hover:text-cyan-400 transition-colors">{contact.email}</a>
        </div>
        <div className="flex items-center gap-2">
            <LinkedinIcon className="w-4 h-4 text-slate-500" />
            <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">{contact.linkedin}</a>
        </div>
      </div>
    </header>
  );
};
