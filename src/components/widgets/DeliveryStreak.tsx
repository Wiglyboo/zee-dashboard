import React from 'react';
import { Flame, Medal, Coins } from 'lucide-react';

const DeliveryStreak = () => {
  return (
    <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
      {/* Background glow */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-24 h-24 bg-neon-orange/20 blur-[40px] rounded-full group-hover:bg-neon-orange/30 transition-all duration-500"></div>
      
      <div className="flex justify-between items-start mb-2">
        <h2 className="text-lg font-semibold flex items-center">
          <Medal className="w-5 h-5 mr-2 text-neon-orange" />
          Delivery Streak
        </h2>
        
        <div className="flex space-x-2">
          <div className="flex items-center text-xs bg-white/5 px-2 py-1 rounded border border-white/10">
            <Coins className="w-3 h-3 text-yellow-500 mr-1" />
            <span>Coins</span>
          </div>
          <div className="flex items-center text-xs bg-white/5 px-2 py-1 rounded border border-white/10">
            <span className="text-blue-400 font-bold mr-1">XP</span>
            <span>Badges</span>
          </div>
        </div>
      </div>

      <div className="flex items-center mt-4">
        <div className="relative">
          <Flame className="w-16 h-16 text-neon-orange drop-shadow-[0_0_15px_rgba(249,115,22,0.8)] fill-neon-orange/20 animate-pulse" />
        </div>
        
        <div className="ml-6 flex-1">
          <div className="flex items-end space-x-2 mb-1">
            <h3 className="text-3xl font-bold tracking-tight">STREAK:</h3>
            <span className="text-3xl font-black text-neon-orange drop-shadow-[0_0_10px_rgba(249,115,22,0.5)]">14 DAYS</span>
          </div>
          
          <div className="flex justify-between items-center text-xs text-text-dim mb-2 mt-2">
            <span>Next Milestone: 20 Days <span className="text-white/60">(Unlocks: Legendary Badge)</span></span>
          </div>
          
          <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/10 relative">
            <div className="absolute top-0 bottom-0 left-0 w-[70%] bg-gradient-to-r from-neon-purple to-neon-orange rounded-full shadow-[0_0_10px_rgba(249,115,22,0.6)]"></div>
          </div>
        </div>
        
        <div className="ml-10 flex space-x-8 text-center mr-4">
          <div>
            <div className="text-xs text-text-dim mb-1">Total Projects</div>
            <div className="text-2xl font-bold leading-none">8</div>
          </div>
          <div>
            <div className="text-xs text-text-dim mb-1">Avg. Health</div>
            <div className="text-2xl font-bold text-neon-green drop-shadow-[0_0_8px_rgba(34,197,94,0.5)] leading-none">81%</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryStreak;
