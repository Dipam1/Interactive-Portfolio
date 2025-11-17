import React, { useState, useEffect, useCallback } from 'react';
import { portfolioData } from './data';
import type { WindowState } from './types';
import PortfolioWindow from './components/PortfolioWindow';
import MobileView from './components/MobileView';
import { Header } from './components/Header';
import { ProfessionalSummary } from './components/ProfessionalSummary';
import { TechnicalSkills } from './components/TechnicalSkills';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import Taskbar from './components/Taskbar';

const useWindowDimensions = () => {
  const [windowDimensions, setWindowDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    function handleResize() {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowDimensions;
};

const App: React.FC = () => {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  
  const getInitialWindows = useCallback((): WindowState[] => {
    if (isMobile) {
      return [];
    }
    const margin = 20;
    const w = window.innerWidth;
    
    return [
      { id: 'summary', isOpen: true, zIndex: 1, default: { x: margin, y: 150, width: w * 0.3, height: 280 } },
      { id: 'skills', isOpen: true, zIndex: 2, default: { x: w * 0.3 + 2 * margin, y: 150, width: w * 0.6 - 3*margin, height: 420 } },
      { id: 'experience', isOpen: true, zIndex: 3, default: { x: margin, y: 450, width: w * 0.6, height: 450 } },
      { id: 'education', isOpen: true, zIndex: 4, default: { x: w * 0.6 + 2 * margin, y: 590, width: w * 0.35 - 3 * margin, height: 200 } },
      { id: 'certifications', isOpen: true, zIndex: 5, default: { x: w * 0.6 + 2*margin, y: 810, width: w * 0.35 - 3 * margin, height: 200 } },
    ];
  }, [isMobile]);

  const [windows, setWindows] = useState<WindowState[]>(getInitialWindows());

  useEffect(() => {
    setWindows(getInitialWindows());
  }, [getInitialWindows]);


  const bringToFront = (id: string) => {
    const maxZ = Math.max(...windows.map(w => w.zIndex), 0);
    setWindows(
      windows.map(w =>
        w.id === id ? { ...w, zIndex: maxZ + 1 } : w
      )
    );
  };

  const closeWindow = (id: string) => {
    setWindows(windows.map(w => w.id === id ? { ...w, isOpen: false } : w));
  };

  const toggleWindow = (id: string) => {
    const window = windows.find(w => w.id === id);
    if (!window) return;

    if (!window.isOpen) {
      const maxZ = Math.max(...windows.map(w => w.zIndex), 0);
      setWindows(windows.map(w => w.id === id ? { ...w, isOpen: true, zIndex: maxZ + 1 } : w));
    } else {
      bringToFront(id);
    }
  };
  
  const renderWindowContent = (id: string) => {
    switch (id) {
      case 'summary': return <ProfessionalSummary />;
      case 'skills': return <TechnicalSkills />;
      case 'experience': return <Experience />;
      case 'education': return <Education />;
      case 'certifications': return <Certifications />;
      default: return null;
    }
  };

  const windowTitles: { [key: string]: string } = {
    summary: 'Professional Summary',
    skills: 'Technical Skills',
    experience: 'Experience',
    education: 'Education',
    certifications: 'Certifications',
  };
  
  return (
    <div className="min-h-screen w-full bg-slate-900 text-white font-sans overflow-hidden">
      <div className="absolute inset-0 -z-10 h-full w-full bg-slate-900 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"></div>
      </div>
      <div className="p-4 md:p-8 relative h-screen">
        <Header />
        
        {isMobile ? (
          <MobileView />
        ) : (
          <>
            {windows.filter(w => w.isOpen).map((win) => (
              <PortfolioWindow
                key={win.id}
                title={windowTitles[win.id]}
                defaultConfig={win.default}
                zIndex={win.zIndex}
                onFocus={() => bringToFront(win.id)}
                onClose={() => closeWindow(win.id)}
              >
                {renderWindowContent(win.id)}
              </PortfolioWindow>
            ))}
            <Taskbar windows={windows} onToggle={toggleWindow} titles={windowTitles} />
          </>
        )}
      </div>
    </div>
  );
};

export default App;
