import React from 'react';

const ChaosMeter = () => {
  // Using simple SVG for the gauge
  return (
    <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background glow based on the meter */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-green/10 via-transparent to-transparent opacity-50"></div>

      <div className="w-full flex justify-between items-center mb-4 relative z-10">
        <h2 className="text-lg font-semibold">Chaos vs. Stability</h2>
        <div className="flex space-x-1">
          <div className="w-1.5 h-1.5 rounded-full bg-white/30"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/30"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/30"></div>
        </div>
      </div>

      <div className="relative w-48 h-28 mt-4">
        {/* SVG Gauge */}
        <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
          {/* Background Arc */}
          <path
            d="M 10 50 A 40 40 0 0 1 90 50"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Stable Arc (Green) */}
          <path
            d="M 10 50 A 40 40 0 0 1 90 50"
            fill="none"
            stroke="#22c55e"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="125"
            strokeDashoffset="31.25" /* 75% filled */
            className="drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]"
          />
          {/* Needle */}
          <g transform="translate(50, 48) rotate(20)">
            <line x1="0" y1="0" x2="-35" y2="0" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <circle cx="-35" cy="0" r="2" fill="white" />
            <circle cx="0" cy="0" r="4" fill="#09080e" stroke="white" strokeWidth="2" />
          </g>
        </svg>

        <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center">
          <span className="text-[10px] text-text-dim tracking-widest uppercase mb-1">Current Vibe</span>
          <span className="text-xl font-bold tracking-widest text-neon-green drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]">STABLE</span>
        </div>
      </div>

      <div className="flex justify-between w-full mt-6 px-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-neon-green">74%</div>
          <div className="text-xs text-text-dim">Stability (Planned)</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-neon-orange">26%</div>
          <div className="text-xs text-text-dim">Chaos (Ad-hoc)</div>
        </div>
      </div>
    </div>
  );
};

export default ChaosMeter;
