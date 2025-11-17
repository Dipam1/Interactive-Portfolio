import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { WindowState } from '../types';

interface TaskbarProps {
    windows: WindowState[];
    onToggle: (id: string) => void;
    titles: { [key: string]: string };
}

const Taskbar: React.FC<TaskbarProps> = ({ windows, onToggle, titles }) => {
    const closedWindows = windows.filter(w => !w.isOpen);

    return (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 p-2 z-[9999]">
            <div className="flex items-center justify-center gap-2 bg-slate-900/50 backdrop-blur-xl rounded-lg shadow-2xl shadow-black/30 border border-slate-700 p-2">
                <AnimatePresence>
                    {closedWindows.map(window => (
                        <motion.button
                            key={window.id}
                            layout
                            initial={{ opacity: 0, y: 20, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.5, transition: { duration: 0.2 } }}
                            onClick={() => onToggle(window.id)}
                            className="text-xs font-semibold text-slate-200 bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-md transition-colors whitespace-nowrap"
                        >
                            {titles[window.id]}
                        </motion.button>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Taskbar;
