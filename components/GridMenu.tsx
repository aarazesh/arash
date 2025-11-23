
import React from 'react';
import { MAIN_SERVICES } from '../constants';
import { MenuItem } from '../types';
import { TrendingUp } from 'lucide-react';

interface GridMenuProps {
    onNavigate?: (id: string) => void;
    theme?: 'dark' | 'light';
}

const GridMenu: React.FC<GridMenuProps> = ({ onNavigate, theme = 'dark' }) => {
  const isDark = theme === 'dark';

  return (
    <div className="px-2 mt-6 mb-32">
      <div className="grid grid-cols-4 gap-y-6 gap-x-2">
        {MAIN_SERVICES.map((item: MenuItem) => (
          <div 
            key={item.id} 
            onClick={() => onNavigate && onNavigate(item.id)}
            className="flex flex-col items-center gap-2 group cursor-pointer active:scale-95 transition-transform"
          >
            <div className="relative">
              {/* Icon Container - Optimized: Removed backdrop-blur, used refined gradients */}
              <div className={`w-14 h-14 rounded-[18px] flex items-center justify-center transition-transform transform group-hover:scale-105 shadow-inner relative overflow-hidden
                  ${isDark 
                    ? 'bg-[#2C2C2E] border border-white/5' 
                    : 'bg-gradient-to-br from-white to-gray-100 border border-white shadow-[0_4px_15px_rgba(234,179,8,0.25)]'
                  }
              `}>
                 {/* Simple Shine using Gradient instead of extra DOM element */}
                 {!isDark && (
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-yellow-100/20 pointer-events-none"></div>
                 )}

                 {getIconStyle(item, isDark)}
              </div>
              
              {/* Badge */}
              {item.badge && (
                <div className="absolute -top-2 -right-1 bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-md font-bold shadow-sm z-10">
                  {item.badge}
                </div>
              )}
            </div>
            
            <span className={`text-[10px] text-center font-bold whitespace-nowrap leading-tight ${isDark ? 'text-gray-300' : 'text-black'}`}>
              {item.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const getIconStyle = (item: MenuItem, isDark: boolean) => {
    const Icon = item.icon || TrendingUp;
    
    // Base color classes
    let colorClass = isDark ? "text-gray-300" : "text-gray-800";
    
    if (!isDark) {
        switch(item.id) {
            case 'store': colorClass = "text-red-600"; break;
            case 'account': colorClass = "text-cyan-700"; break;
            case 'cooperation': colorClass = "text-orange-600"; break;
            case 'game': colorClass = "text-purple-700"; break; 
            case 'charity': colorClass = "text-red-700"; break;
            case 'puzzle': colorClass = "text-purple-600"; break;
            case 'investment': colorClass = "text-yellow-700"; break; 
            case 'mine': colorClass = "text-blue-700"; break;
            case 'insurance': colorClass = "text-emerald-700"; break;
            case 'travel': colorClass = "text-sky-600"; break;
            case 'car': colorClass = "text-slate-700"; break;
            case 'club': colorClass = "text-amber-600"; break;
        }
    } else {
         switch(item.id) {
            case 'store': colorClass = "text-red-400"; break;
            case 'account': colorClass = "text-cyan-400"; break;
            case 'cooperation': colorClass = "text-orange-400"; break;
            case 'game': colorClass = "text-purple-500"; break; 
            case 'charity': colorClass = "text-red-500"; break;
            case 'puzzle': colorClass = "text-purple-400"; break;
            case 'investment': colorClass = "text-yellow-400"; break;
            case 'mine': colorClass = "text-blue-500"; break;
            case 'insurance': colorClass = "text-green-500"; break;
            case 'travel': colorClass = "text-sky-400"; break;
            case 'car': colorClass = "text-slate-400"; break;
            case 'club': colorClass = "text-amber-400"; break;
            default: colorClass = "text-gray-300";
        }
    }

    if (item.id === 'investment') {
        return (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={colorClass}>
                 <path d="M6 12h12" />
                 <path d="M6 8h12" />
                 <path d="M6 16h12" />
                 <path d="M4 20h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" />
            </svg>
        );
    }

    return <Icon className={`w-7 h-7 ${colorClass}`} strokeWidth={1.5} />;
};

export default GridMenu;
