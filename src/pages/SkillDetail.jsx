import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Play } from 'lucide-react';
import { getSkill, methodsForSkill, problemsForSkill, getMethod } from '../data/curriculum';
import { useProgress } from '../context/ProgressContext';
import { methodCompletion, skillCompletion } from '../services/ProgressService';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { cn } from '../lib/utils';

export default function SkillDetail() {
  const { skillId } = useParams();
  const skill = getSkill(skillId);
  const { progress } = useProgress();

  if (!skill) {
    return (
      <div className="p-8 text-[var(--text-muted)]">
        Skill not found. <Link to="/path" className="text-[var(--accent)]">Back to path</Link>
      </div>
    );
  }

  const methods = methodsForSkill(skill.id);
  const skillProblems = problemsForSkill(skill.id);
  const { pct } = skillCompletion(skill.id, progress);

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        <Link to="/path" className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-white">
          <ArrowLeft size={14} /> Skill path
        </Link>

        <header className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full" style={{ background: skill.color }} />
            <h1 className="font-display text-3xl font-bold text-white">{skill.name}</h1>
          </div>
          <p className="text-[var(--text-muted)] max-w-2xl">{skill.summary}</p>
          <p className="text-sm italic text-[var(--accent)]">Form cue: {skill.formCue}</p>
          <div className="h-2 max-w-sm rounded-full bg-white/5 overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: skill.color }} />
          </div>
        </header>

        <section className="space-y-3">
          <h2 className="font-semibold text-white">Methods under this skill</h2>
          <p className="text-sm text-[var(--text-muted)]">
            Click a method to open the higher-level technique card — intuition, checklist, and what it builds into.
          </p>
          <div className="space-y-2">
            {methods.map((m) => {
              const mc = methodCompletion(m.id, progress);
              return (
                <Link
                  key={m.id}
                  to={`/method/${m.id}`}
                  className="flex items-center gap-4 p-4 rounded-xl border border-white/8 bg-[var(--bg-panel)] hover:border-[var(--accent)]/30 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-white">{m.name}</h3>
                      <span className="text-[10px] font-mono uppercase text-[var(--text-muted)] border border-white/10 px-1.5 py-0.5 rounded">
                        {m.level}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--text-muted)] mt-1 line-clamp-1">{m.summary}</p>
                    <div className="mt-2 text-[11px] font-mono text-[var(--text-muted)]">
                      {mc.solved}/{mc.total} problems · {mc.pct}%
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-[var(--accent)] shrink-0" />
                </Link>
              );
            })}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-white">Problems</h2>
          <div className="grid gap-2">
            {skillProblems.map((p) => {
              const done = !!progress.completedProblems?.[p.id];
              const method = getMethod(p.primaryMethodId);
              return (
                <Card
                  key={p.id}
                  className={cn('p-4 flex items-center gap-4', done && 'border-[var(--accent)]/25')}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs text-[var(--text-muted)]">#{p.number}</span>
                      <span className="font-semibold text-white">{p.title}</span>
                      <span
                        className={cn(
                          'text-[10px] font-mono px-1.5 py-0.5 rounded border',
                          p.difficulty === 'Easy' && 'text-emerald-400 border-emerald-500/30',
                          p.difficulty === 'Medium' && 'text-amber-400 border-amber-500/30',
                          p.difficulty === 'Hard' && 'text-red-400 border-red-500/30'
                        )}
                      >
                        {p.difficulty}
                      </span>
                      {done && <span className="text-[10px] text-[var(--accent)] font-mono">SOLVED</span>}
                    </div>
                    <Link
                      to={`/method/${p.primaryMethodId}`}
                      className="text-xs text-[var(--accent)] hover:underline mt-1 inline-block"
                    >
                      Method: {method?.name}
                    </Link>
                  </div>
                  <Button
                    to={`/practice/${p.id}`}
                    size="sm"
                    variant={done ? 'outline' : 'default'}
                    className="gap-1.5"
                  >
                    <Play size={12} /> {done ? 'Retry' : 'Solve'}
                  </Button>
                </Card>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
