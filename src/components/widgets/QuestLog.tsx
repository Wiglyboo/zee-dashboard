import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const tasks = [
  { id: 1, title: 'Fix V4 API Schema Delay', status: 'Active', bg: 'bg-neon-green/10', border: 'border-neon-green/30', iconColor: 'text-neon-green', xp: '90 XP' },
  { id: 2, title: 'Review Urgent UI Spec for Side Quest', status: 'Urgent', bg: 'bg-neon-orange/10', border: 'border-neon-orange/30', iconColor: 'text-neon-orange', xp: '150 XP' },
  { id: 3, title: 'Update Data Pipeline Documentation', status: 'Backlog', bg: 'bg-gray-500/10', border: 'border-gray-500/30', iconColor: 'text-gray-500', xp: '50 XP' }
];

const QuestLog = () => {
  return (
    <div className="glass-panel p-6 rounded-2xl mt-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Quest Log (Active Tasks)</h2>
        <div className="text-xs font-bold px-3 py-1 rounded-full bg-white/10 border border-white/20">
          Tasks: 24/50
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 text-xs font-semibold text-text-dim uppercase tracking-wider mb-3 px-4">
        <div className="col-span-6">Task</div>
        <div className="col-span-3 text-center">Status</div>
        <div className="col-span-3 text-right pr-4">Reward</div>
      </div>

      <div className="space-y-3">
        {tasks.map(task => (
          <div key={task.id} className={`flex items-center grid grid-cols-12 gap-4 ${task.bg} border ${task.border} rounded-xl px-4 py-3 transition-transform hover:scale-[1.01] cursor-pointer`}>
            <div className="col-span-6 flex items-center space-x-3">
              {task.status === 'Active' ? (
                <CheckCircle2 className={`w-5 h-5 ${task.iconColor}`} />
              ) : (
                <Circle className={`w-5 h-5 ${task.iconColor}`} />
              )}
              <span className="font-medium text-sm text-white">{task.title}</span>
            </div>
            <div className="col-span-3 flex justify-center">
              <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded bg-black/40 border ${task.border} ${task.iconColor}`}>
                {task.status}
              </span>
            </div>
            <div className="col-span-3 text-right font-bold text-white pr-2 flex items-center justify-end space-x-1">
              <span className="text-blue-400">XP</span>
              <span>{task.xp.split(' ')[0]}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestLog;
