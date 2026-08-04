import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, CheckCircle2, ChevronRight } from 'lucide-react';
import { getSkillProgression, methodsForSkill, problemsForSkill } from '../data/curriculum';
import { useProgress } from '../context/ProgressContext';
import { isSkillUnlocked, skillCompletion } from '../services/ProgressService';
import { cn } from '../lib/utils';

const tierLabels = {
  1: 'Foundation — stand tall',
  2: 'Compound lifts',
  3: 'Advanced patterns',
  4: 'Peak strength',
};

export default function SkillPath() {
  const { progress } = useProgress();
  const tiers = getSkillProgression();

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto px-6 py-8 space-y-10">
        <header className="rise-in space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
            Progressive overload
          </p>
          <h1 className="font-display text-3xl font-bold text-white">Skill Path</h1>
          <p className="text-[var(--text-muted)] max-w-xl">
            Every skill unlocks when you earn the footing below it — the same way you learn form
            before you load the bar. Click a skill to see its methods; click a method to see the
            higher-level idea and the drills that build it.
          </p>
        </header>

        {tiers.map(({ tier, skills }, ti) => (
          <section key={tier} className="rise-in space-y-4" style={{ animationDelay: `${ti * 0.06}s` }}>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[var(--accent)]">T{tier}</span>
              <h2 className="font-semibold text-white">{tierLabels[tier]}</h2>
              <div className="flex-1 h-px bg-white/8" />
            </div>

            <div className="relative space-y-3 pl-2">
              {skills.map((skill, i) => {
                const unlocked = isSkillUnlocked(skill, progress);
                const { solved, total, pct } = skillCompletion(skill.id, progress);
                const methodCount = methodsForSkill(skill.id).length;
                const problemCount = problemsForSkill(skill.id).length;

                return (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="relative"
                  >
                    {i < skills.length - 1 && (
                      <div
                        className="absolute left-[15px] top-10 bottom-[-12px] w-px"
                        style={{ background: unlocked ? `${skill.color}33` : 'rgba(255,255,255,0.06)' }}
                      />
                    )}
                    <Link
                      to={unlocked ? `/skill/${skill.id}` : '#'}
                      onClick={(e) => !unlocked && e.preventDefault()}
                      className={cn(
                        'flex items-stretch gap-4 rounded-xl border p-4 transition-all',
                        unlocked
                          ? 'border-white/8 bg-[var(--bg-panel)] hover:border-white/20'
                          : 'border-white/5 bg-black/25 cursor-not-allowed opacity-60'
                      )}
                    >
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 border"
                        style={{
                          borderColor: unlocked ? skill.color : '#333',
                          background: unlocked ? `${skill.color}22` : 'transparent',
                          color: unlocked ? skill.color : '#666',
                        }}
                      >
                        {pct === 100 ? <CheckCircle2 size={16} /> : unlocked ? (
                          <span className="text-xs font-bold font-mono">{tier}</span>
                        ) : (
                          <Lock size={12} />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold text-white">{skill.name}</h3>
                          {skill.prerequisites?.length > 0 && (
                            <span className="text-[10px] font-mono text-[var(--text-muted)]">
                              needs {skill.prerequisites.join(', ')}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-[var(--text-muted)] mt-1">{skill.summary}</p>
                        <p className="text-xs text-[var(--accent)]/80 mt-1.5 italic">“{skill.formCue}”</p>
                        <div className="mt-3 flex items-center gap-4 text-[11px] font-mono text-[var(--text-muted)]">
                          <span>{methodCount} methods</span>
                          <span>{problemCount} problems</span>
                          <span>{solved}/{total} solved</span>
                        </div>
                        <div className="mt-2 h-1 rounded-full bg-white/5 max-w-xs overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${pct}%`, background: skill.color }}
                          />
                        </div>
                      </div>

                      {unlocked && (
                        <ChevronRight className="text-[var(--text-muted)] self-center shrink-0" size={18} />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
