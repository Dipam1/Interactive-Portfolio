import React, { useState, useEffect, ReactNode } from 'react';
// In a real project, you would install these dependencies:
// npm install react-rnd framer-motion
import { Rnd } from 'react-rnd'; 
import { motion, useAnimation } from 'framer-motion'; 

interface PortfolioWindowProps {
  children: ReactNode;
  title: string;
  defaultConfig: {
    x: number;
    y: number;
    width: number | string;
    height: number | string;
  };
  zIndex: number;
  onFocus: () => void;
  onClose: () => void;
}

const PortfolioWindow: React.FC<PortfolioWindowProps> = ({ children, title, defaultConfig, zIndex, onFocus, onClose }) => {
  const controls = useAnimation();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    controls.start({
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 260, damping: 20, delay: Math.random() * 0.4 },
    });
  }, [controls]);

  return (
    <Rnd
      default={defaultConfig}
      minWidth={300}
      minHeight={200}
      dragHandleClassName="handle"
      onDragStart={onFocus}
      onMouseDown={onFocus}
      style={{ zIndex }}
      className="!overflow-visible"
      dragGrid={[10, 10]}
      resizeGrid={[10, 10]}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={controls}
        className="w-full h-full bg-slate-800/50 backdrop-blur-xl rounded-lg shadow-2xl shadow-black/30 border border-slate-700 flex flex-col overflow-hidden"
      >
        <header className="handle h-10 bg-slate-900/80 flex-shrink-0 flex items-center justify-between px-4 cursor-move text-slate-300">
          <div className="flex items-center gap-2">
            <span onClick={onClose} className="w-3 h-3 bg-red-500 rounded-full cursor-pointer hover:bg-red-400 transition-colors"></span>
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          </div>
          <h2 className="text-sm font-semibold whitespace-nowrap overflow-hidden text-ellipsis">{title}</h2>
          <div className="w-12"></div>
        </header>
        <main className="p-4 overflow-y-auto flex-grow h-full scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
          {children}
        </main>
      </motion.div>
    </Rnd>
  );
};

// A fallback component in case react-rnd is not available in the environment
const FallbackPortfolioWindow: React.FC<PortfolioWindowProps> = ({ children, title, onClose }) => (
    <div className="w-full h-full bg-slate-800/50 backdrop-blur-xl rounded-lg shadow-2xl shadow-black/30 border border-slate-700 flex flex-col overflow-hidden">
        <header className="h-10 bg-slate-900/80 flex-shrink-0 flex items-center justify-between px-4 text-slate-300">
          <div className="flex items-center gap-2">
            <span onClick={onClose} className="w-3 h-3 bg-red-500 rounded-full cursor-pointer hover:bg-red-400 transition-colors"></span>
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          </div>
          <h2 className="text-sm font-semibold">{title}</h2>
          <div className="w-12"></div>
        </header>
        <main className="p-4 overflow-y-auto flex-grow h-full">{children}</main>
    </div>
);


// In a real environment, you'd only export PortfolioWindow. 
// We check for Rnd to avoid crashing if the dependency isn't loaded.
export default Rnd ? PortfolioWindow : FallbackPortfolioWindow;
