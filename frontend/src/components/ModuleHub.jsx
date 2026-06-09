import React from 'react';
import { ArrowUpRight, ChevronLeft } from 'lucide-react';

// Premium color themes cycling through brand colors
const cardThemes = [
  { gradient: 'from-blue-600/10 to-blue-500/5',   border: 'rgba(59,130,246,0.18)',  icon: '#60a5fa', iconBg: 'rgba(59,130,246,0.1)',   accent: '#93c5fd', glow: 'rgba(59,130,246,0.15)' },
  { gradient: 'from-violet-600/10 to-violet-500/5', border: 'rgba(139,92,246,0.18)', icon: '#fbbf24', iconBg: 'rgba(139,92,246,0.1)',  accent: '#fcd34d', glow: 'rgba(139,92,246,0.15)' },
  { gradient: 'from-emerald-600/10 to-emerald-500/5', border: 'rgba(16,185,129,0.18)', icon: '#34d399', iconBg: 'rgba(16,185,129,0.1)', accent: '#6ee7b7', glow: 'rgba(16,185,129,0.15)' },
  { gradient: 'from-amber-600/10 to-amber-500/5',  border: 'rgba(245,158,11,0.18)',  icon: '#fbbf24', iconBg: 'rgba(245,158,11,0.1)', accent: '#fcd34d', glow: 'rgba(245,158,11,0.15)' },
  { gradient: 'from-rose-600/10 to-rose-500/5',    border: 'rgba(244,63,94,0.18)',   icon: '#fb7185', iconBg: 'rgba(244,63,94,0.1)',  accent: '#fda4af', glow: 'rgba(244,63,94,0.15)' },
  { gradient: 'from-cyan-600/10 to-cyan-500/5',    border: 'rgba(6,182,212,0.18)',   icon: '#22d3ee', iconBg: 'rgba(6,182,212,0.1)',  accent: '#67e8f9', glow: 'rgba(6,182,212,0.15)' },
  { gradient: 'from-orange-600/10 to-orange-500/5', border: 'rgba(249,115,22,0.18)', icon: '#fb923c', iconBg: 'rgba(249,115,22,0.1)', accent: '#fdba74', glow: 'rgba(249,115,22,0.15)' },
  { gradient: 'from-teal-600/10 to-teal-500/5',    border: 'rgba(20,184,166,0.18)',  icon: '#2dd4bf', iconBg: 'rgba(20,184,166,0.1)', accent: '#5eead4', glow: 'rgba(20,184,166,0.15)' },
  { gradient: 'from-indigo-600/10 to-indigo-500/5', border: 'rgba(99,102,241,0.18)', icon: '#818cf8', iconBg: 'rgba(99,102,241,0.1)', accent: '#a5b4fc', glow: 'rgba(99,102,241,0.15)' },
  { gradient: 'from-yellow-600/10 to-yellow-500/5',    border: 'rgba(236,72,153,0.18)',  icon: '#f472b6', iconBg: 'rgba(236,72,153,0.1)', accent: '#f9a8d4', glow: 'rgba(236,72,153,0.15)' },
];

/**
 * ModuleHub — Premium card grid showing all sub-modules
 */
export default function ModuleHub({
  moduleName,
  moduleDesc,
  subModules = [],
  activeSubModule,
  onSelectSubModule,
  children,
}) {
  // Sub-module detail view with breadcrumb
  if (activeSubModule && children) {
    const current = subModules.find(s => s.id === activeSubModule);
    const idx = subModules.findIndex(s => s.id === activeSubModule);
    const theme = cardThemes[idx % cardThemes.length];

    return (
      <div className="space-y-5">
        {/* Premium breadcrumb */}
        <div
          className="flex items-center gap-3 py-3 px-4 rounded-xl"
          style={{
            background: 'var(--bg-overlay)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <button
            onClick={() => onSelectSubModule(null)}
            className="flex items-center gap-2 text-xs font-semibold transition-all group"
            style={{ color: '#fbbf24' }}
          >
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center transition-all group-hover:scale-110"
              style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.25)' }}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </div>
            {moduleName}
          </button>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <div
            className="flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-semibold"
            style={{ background: theme.iconBg, color: theme.icon, border: `1px solid ${theme.border}` }}
          >
            {current?.icon && React.createElement(current.icon, { className: 'w-3 h-3' })}
            {current?.label || activeSubModule}
          </div>
        </div>
        {children}
      </div>
    );
  }

  // Hub Grid
  return (
    <div className="space-y-6">
      {/* Hub header */}
      <div
        className="pb-5 border-b"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <h2
          className="text-xl font-extrabold tracking-tight"
          style={{ color: 'var(--text-primary)', letterSpacing: '-0.02em' }}
        >
          {moduleName}
        </h2>
        <p className="text-xs mt-1.5" style={{ color: 'var(--text-muted)' }}>
          {moduleDesc || `Explore and manage all sub-modules within ${moduleName}.`}
        </p>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {subModules.map((mod, index) => {
          const theme = cardThemes[index % cardThemes.length];
          const Icon = mod.icon;
          return (
            <button
              key={mod.id}
              onClick={() => onSelectSubModule(mod.id)}
              className="group text-left rounded-2xl p-5 flex flex-col justify-between transition-all duration-300"
              style={{
                background: 'var(--bg-overlay)',
                border: `1px solid ${theme.border}`,
                minHeight: '165px',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = `0 8px 30px rgba(0,0,0,0.15), 0 0 30px ${theme.glow}`;
                e.currentTarget.style.borderColor = theme.border.replace('0.18', '0.4');
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = theme.border;
              }}
            >
              {/* Background gradient */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 80% 20%, ${theme.glow} 0%, transparent 60%)`,
                }}
              />

              {/* Top row: icon + index */}
              <div className="relative flex justify-between items-start mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ background: theme.iconBg, border: `1px solid ${theme.border}` }}
                >
                  {Icon && <Icon className="w-4.5 h-4.5" style={{ color: theme.icon }} />}
                </div>
                <span
                  className="text-[10px] font-bold font-mono"
                  style={{ color: 'var(--text-muted)', opacity: 0.7 }}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Label + desc */}
              <div className="relative flex-1">
                <h3
                  className="text-sm font-bold mb-1.5 leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {mod.label}
                </h3>
                <p
                  className="text-[11px] leading-relaxed truncate-2"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {mod.desc || `Manage ${mod.label} records in the system.`}
                </p>
              </div>

              {/* Footer */}
              <div
                className="relative flex items-center justify-between mt-4 pt-3 border-t"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <span className="text-[11px] font-semibold" style={{ color: theme.accent }}>
                  Open {mod.label}
                </span>
                <div
                  className="w-6 h-6 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ background: theme.iconBg, border: `1px solid ${theme.border}` }}
                >
                  <ArrowUpRight className="w-3 h-3" style={{ color: theme.icon }} />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
