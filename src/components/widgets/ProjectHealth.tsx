import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, AlertOctagon } from 'lucide-react';

const projects = [
  { id: 1, name: 'Project Apollo', hp: 85, maxHp: 100, icon: Zap, color: 'purple', status: 'Active' },
  { id: 2, name: 'Project Nexus', hp: 92, maxHp: 100, icon: Shield, color: 'green', status: 'Active' },
  { id: 3, name: 'Project Void', hp: 45, maxHp: 100, icon: AlertOctagon, color: 'orange', status: 'Warning' },
];

const getColorClasses = (color) => {
  switch (color) {
    case 'purple': return { bg: 'bg-neon-purple', text: 'text-neon-purple', shadow: 'shadow-[0_0_12px_rgba(168,85,247,0.7)]', gradient: 'from-blue-500 to-neon-purple', border: 'border-neon-purple/30' };
    case 'green': return { bg: 'bg-neon-green', text: 'text-neon-green', shadow: 'shadow-[0_0_12px_rgba(34,197,94,0.7)]', gradient: 'from-accent-green to-neon-green', border: 'border-neon-green/30' };
    case 'orange': return { bg: 'bg-neon-orange', text: 'text-neon-orange', shadow: 'shadow-[0_0_12px_rgba(249,115,22,0.7)]', gradient: 'from-red-500 to-neon-orange', border: 'border-neon-orange/30' };
    default: return { bg: 'bg-gray-500', text: 'text-gray-500', shadow: '', gradient: '', border: 'border-gray-500/30' };
  }
};

const ProjectHealth = () => {
  return (
    <div className="glass-panel p-6 rounded-2xl flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Main Quest Health</h2>
      </div>

      <div className="space-y-4 flex-1">
        {projects.map((p) => {
          const colors = getColorClasses(p.color);
          const Icon = p.icon;
          return (
            <div key={p.id} className={`p-4 rounded-xl border bg-black/20 ${colors.border} relative overflow-hidden`}>
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center space-x-3">
                  <Icon className={`w-5 h-5 ${colors.text}`} />
                  <span className="font-medium text-sm">{p.name}</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className={`text-xs font-bold ${colors.text}`}>{p.hp}% HP</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded border border-white/10 uppercase font-bold ${p.status === 'Warning' ? 'bg-orange-500/20 text-orange-400' : 'bg-green-500/20 text-green-400'}`}>
                    {p.status}
                  </span>
                </div>
              </div>
              
              <div className="h-2.5 w-[80%] bg-black/50 rounded-full border border-white/5 relative overflow-hidden ml-8">
                 <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${p.hp}%` }}
                   transition={{ duration: 1, ease: "easeOut" }}
                   className={`absolute top-0 left-0 bottom-0 bg-gradient-to-r ${colors.gradient} ${colors.shadow}`}
                 />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectHealth;
