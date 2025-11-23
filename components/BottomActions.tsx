
import React from 'react';
import { BOTTOM_SERVICES } from '../constants';

interface BottomActionsProps {
  onNavigate: (id: string) => void;
  theme?: 'dark' | 'light';
}

const BottomActions: React.FC<BottomActionsProps> = ({ onNavigate, theme = 'dark' }) => {
  const isDark = theme === 'dark';

  return (
    <div className="fixed bottom-6 left-0 right-0 mx-auto w-full max-w-[360px] px-6 z-20">
      {/* Optimized: Reduced backdrop-blur-xl to md. Removed hover shadow transition for smoother scrolling. */}
      <div className={`backdrop-blur-md rounded-2xl px-2 py-4 border transition-colors duration-300 
          ${isDark 
            ? 'bg-[#181818]/95 border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.6)]' 
            : 'bg-white/75 border-white/50 shadow-[0_8px_25px_rgba(234,179,8,0.25)]'
          }`}>
        
        <div className="flex items-center justify-center gap-6">
          {BOTTOM_SERVICES.map((item) => (
             <div 
                key={item.id} 
                onClick={() => onNavigate(item.id)}
                className="flex flex-col items-center gap-1.5 cursor-pointer group active:scale-95 transition-transform min-w-[50px]"
             >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.bgGradient} flex items-center justify-center shadow-md`}>
                   <item.icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                
                <span className={`text-[11px] text-center font-bold whitespace-nowrap ${isDark ? 'text-gray-300' : 'text-black'}`}>
                  {item.title}
                </span>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BottomActions;
