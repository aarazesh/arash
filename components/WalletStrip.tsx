import React from 'react';
import { ChevronRight, Wallet } from 'lucide-react';

interface WalletStripProps {
  onClick: () => void;
}

const WalletStrip: React.FC<WalletStripProps> = ({ onClick }) => {
  return (
    <div className="px-4 mt-2">
      <div 
        onClick={onClick}
        className="bg-[#2C2C2E] rounded-2xl h-14 flex items-center justify-between px-4 cursor-pointer hover:bg-[#3a3a3c] transition-colors active:scale-[0.98]"
      >
        <ChevronRight className="w-5 h-5 text-gray-400" />
        
        <div className="flex items-center gap-2">
          <span className="text-white font-medium text-sm">کیف پول</span>
          <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center">
             <Wallet className="w-4 h-4 text-red-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletStrip;