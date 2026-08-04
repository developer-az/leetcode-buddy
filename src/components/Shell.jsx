import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Dumbbell, GitBranch, NotebookPen, Settings2, Flame, Zap } from 'lucide-react';
import { cn } from '../lib/utils';
import { useProgress } from '../context/ProgressContext';
import SettingsModal from './SettingsModal';

const nav = [
  { to: '/', label: 'Train', icon: Dumbbell, end: true },
  { to: '/path', label: 'Skill Path', icon: GitBranch },
  { to: '/notes', label: 'Notes', icon: NotebookPen },
];

export default function Shell() {
  const { progress } = useProgress();
  const [showSettings, setShowSettings] = React.useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden">
      <header className="h-14 shrink-0 flex items-center gap-6 px-5 border-b border-white/8 bg-[var(--bg-panel)]/80 backdrop-blur-md z-30">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2.5 group cursor-pointer bg-transparent border-0 p-0"
        >
          <div className="w-8 h-8 rounded-lg bg-[var(--accent)] text-[#0a0c10] flex items-center justify-center pulse-accent">
            <Dumbbell size={18} strokeWidth={2.5} />
          </div>
          <div className="text-left leading-tight">
            <div className="font-display font-bold text-sm tracking-tight text-white group-hover:text-[var(--accent)] transition-colors">
              Coding Gym
            </div>
            <div className="text-[10px] text-[var(--text-muted)] font-mono tracking-wider uppercase">
              Interview Form
            </div>
          </div>
        </button>

        <nav className="flex items-center gap-1 ml-2">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[var(--accent-dim)] text-[var(--accent)]'
                    : 'text-[var(--text-muted)] hover:text-white hover:bg-white/5'
                )
              }
            >
              <item.icon size={15} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-3 font-mono text-xs">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-300">
              <Flame size={13} />
              <span className="font-semibold">{progress.streak || 0}</span>
              <span className="opacity-60">day</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--accent-dim)] border border-[var(--accent)]/20 text-[var(--accent)]">
              <Zap size={13} />
              <span className="font-semibold">{progress.xp || 0}</span>
              <span className="opacity-60">XP</span>
            </div>
          </div>
          <button
            onClick={() => setShowSettings(true)}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/5 border-0 bg-transparent cursor-pointer"
            aria-label="Settings"
          >
            <Settings2 size={18} />
          </button>
        </div>
      </header>

      <main className="flex-1 min-h-0 overflow-hidden">
        <Outlet />
      </main>

      <SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </div>
  );
}
