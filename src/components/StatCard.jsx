import React from 'react';

const StatCard = ({ title, value, icon, trend, color = 'primary' }) => {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    blue: 'bg-blue-500/10 text-blue-500',
    green: 'bg-green-500/10 text-green-500',
    warning: 'bg-warning/10 text-warning',
  };

  return (
    <div className="glass-card p-6 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${colorClasses[color]}`}>
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        {trend && (
          <div className={`text-[10px] font-bold px-2 py-1 rounded-full ${trend > 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-widest text-text-secondary font-semibold mb-1">{title}</p>
        <h3 className="text-xl font-bold text-text-primary">{value}</h3>
      </div>
    </div>
  );
};

export default StatCard;
