
import React from 'react';
import { Menu, QrCode, User as UserIcon } from 'lucide-react';

interface HeaderProps {
  onScanClick: () => void;
  onMenuClick: () => void;
  onLoginClick: () => void;
  user: any | null; 
  theme: 'dark' | 'light'; // Added theme prop
}

const Header: React.FC<HeaderProps> = ({ onScanClick, onMenuClick, onLoginClick, user, theme }) => {
  
  const isDark = theme === 'dark';
  
  // Determine display name
  const displayName = user?.firstName && user?.lastName 
    ? `${user.firstName} ${user.lastName}`
    : user?.phone?.substring(user.phone.length - 4) + '***';

  return (
    <header className={`flex items-center justify-between px-5 py-3 sticky top-0 z-30 shadow-lg transition-colors duration-300 ${isDark ? 'bg-[#181818] text-white shadow-black/20 border-b border-white/5' : 'bg-white text-gray-900 shadow-gray-200 border-b border-gray-200'}`}>
      
      {/* Visual Right (in RTL): Login/User Action */}
      <div className="flex items-center">
        {user ? (
            <div 
                className={`flex items-center gap-2 pr-1 pl-3 py-1 rounded-full border cursor-pointer transition-colors group ${isDark ? 'bg-[#2C2C2E] border-white/10 hover:bg-[#3a3a3c]' : 'bg-gray-100 border-gray-200 hover:bg-gray-200'}`}
            >
                {user.avatar ? (
                     <img src={user.avatar} alt="Profile" className={`w-8 h-8 rounded-full object-cover border transition-colors ${isDark ? 'border-white/20 group-hover:border-white/40' : 'border-gray-300'}`} />
                ) : (
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${isDark ? 'bg-gradient-to-br from-gray-700 to-gray-600 border-white/10' : 'bg-gray-200 border-gray-300'}`}>
                         <UserIcon className={`w-4 h-4 ${isDark ? 'text-gray-300' : 'text-gray-500'}`} />
                     </div>
                )}
                <div className="flex flex-col items-start justify-center">
                    <span className={`text-xs font-medium leading-none ${isDark ? 'text-white' : 'text-gray-800'}`}>{displayName}</span>
                </div>
            </div>
        ) : (
            <button 
                onClick={onLoginClick}
                className="bg-red-600 hover:bg-red-700 text-white text-[10px] sm:text-xs px-4 py-2 rounded-full font-bold transition-colors shadow-lg shadow-red-900/20 active:scale-95"
            >
                ورود / ثبت نام
            </button>
        )}
      </div>

      {/* Center Logo Section */}
      <div className="flex items-center gap-2 select-none transform translate-x-1">
         {/* Cute Golden W Icon */}
         <div className="w-10 h-10 relative drop-shadow-[0_4px_6px_rgba(0,0,0,0.4)]">
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="goldBody" x1="20%" y1="0%" x2="80%" y2="100%">
                  <stop offset="0%" stopColor="#FDE047" /> {/* yellow-300 */}
                  <stop offset="40%" stopColor="#EAB308" /> {/* yellow-500 */}
                  <stop offset="100%" stopColor="#A16207" /> {/* yellow-700 */}
                </linearGradient>
              </defs>
              
              <path 
                d="M20,35 Q20,85 38,85 Q48,85 50,55 Q52,85 62,85 Q80,85 80,35" 
                fill="none" 
                stroke="url(#goldBody)" 
                strokeWidth="22" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              
              <ellipse cx="32" cy="55" rx="3.5" ry="5" fill="#1a0b00" />
              <ellipse cx="68" cy="55" rx="3.5" ry="5" fill="#1a0b00" />
              
              <circle cx="33.5" cy="53" r="1.5" fill="white" />
              <circle cx="69.5" cy="53" r="1.5" fill="white" />

              <path 
                d="M40 68 Q50 75 60 68" 
                fill="none" 
                stroke="#1a0b00" 
                strokeWidth="2.5" 
                strokeLinecap="round"
              />
            </svg>
         </div>

         {/* Text Logo */}
         <div className="flex flex-col justify-center items-start h-full pt-1">
             <div className="relative">
                 <h1 className="text-xl font-black italic leading-none tracking-tighter"
                     style={{
                         background: 'linear-gradient(180deg, #FCD34D 0%, #F59E0B 50%, #D97706 100%)',
                         WebkitBackgroundClip: 'text',
                         WebkitTextFillColor: 'transparent',
                         filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.5))'
                     }}
                 >
                    WIN WIN
                 </h1>
                 {/* Lightning Bolt Underline */}
                 <svg className="absolute -bottom-1.5 -left-1 w-[110%] h-4 pointer-events-none" viewBox="0 0 100 20" preserveAspectRatio="none">
                     <path 
                        d="M5,8 L55,8 L45,15 L95,5" 
                        fill="none" 
                        stroke="#F59E0B" 
                        strokeWidth="3" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        filter="drop-shadow(0 0 2px rgba(245, 158, 11, 0.6))"
                     />
                 </svg>
             </div>
         </div>
      </div>

      {/* Visual Left (in RTL): Actions (QR + Menu) */}
      <div className="flex items-center gap-1">
        <button onClick={onScanClick} className={`p-2 rounded-full transition-colors active:scale-95 ${isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}>
          <QrCode className={`w-6 h-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`} />
        </button>
        <button onClick={onMenuClick} className={`p-2 rounded-full transition-colors active:scale-95 ${isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}>
          <Menu className={`w-7 h-7 ${isDark ? 'text-gray-300' : 'text-gray-600'}`} />
        </button>
      </div>
    </header>
  );
};

export default Header;
