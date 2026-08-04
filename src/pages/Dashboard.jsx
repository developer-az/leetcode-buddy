import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Lock, CheckCircle2, Target } from 'lucide-react';
import { skills, problems, methods, getMethod } from '../data/curriculum';
import { useProgress } from '../context/ProgressContext';
import {
  isSkillUnlocked,
  skillCompletion,
  nextRecommendedProblem,
} from '../services/ProgressService';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { cn } from '../lib/utils';

function DifficultyBadge({ d }) {
  const color =
    d === 'Easy' ? 'text-[var(--easy)] border-emerald-500/30 bg-emerald-500/10' :
    d === 'Medium' ? 'text-[var(--medium)] border-amber-500/30 bg-amber-500/10' :
    'text-[var(--hard)] border-red-500/30 bg-red-500/10';
  return (
    <span className={cn('text-[10px] font-mono uppercase tracking-wide px-1.5 py-0.5 rounded border', color)}>
      {d}
    </span>
  );
}

export default function Dashboard() {
  const { progress, ready } = useProgress();
  const next = ready ? nextRecommendedProblem(progress) : problems[0];
  const nextMethod = next ? getMethod(next.primaryMethodId) : null;
  const solvedCount = Object.keys(progress.completedProblems || {}).length;

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-6xl mx-auto px-6 py-8 space-y-10">
        {/* Hero */}
        <section className="rise-in relative overflow-hidden rounded-2xl border border-white/8 bg-[var(--bg-panel)] px-8 py-10 md:px-12 md:py-14">
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 70% 80% at 85% 40%, rgba(200,245,66,0.18), transparent 55%), radial-gradient(ellipse 50% 60% at 0% 100%, rgba(94,234,212,0.1), transparent)',
            }}
          />
          <div className="relative max-w-xl space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              Train like the interview
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.05]">
              Coding Gym
            </h1>
            <p className="text-[var(--text-muted)] text-base md:text-lg leading-relaxed">
              Build interview form the way athletes build movement patterns — skills stack,
              methods drill down, and your code comments become concrete technique notes.
            </p>
            {next && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to={`/practice/${next.id}`}>
                  <Button size="lg" className="gap-2">
                    <Play size={16} fill="currentColor" />
                    Continue · {next.title}
                  </Button>
                </Link>
                <Link to="/path">
                  <Button variant="outline" size="lg">
                    View skill path
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Stats strip */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-3 rise-in" style={{ animationDelay: '0.08s' }}>
          {[
            { label: 'Problems solved', value: solvedCount, sub: `/ ${problems.length}` },
            { label: 'Total XP', value: progress.xp || 0, sub: 'earned' },
            { label: 'Streak', value: progress.streak || 0, sub: 'days' },
            { label: 'Methods touched', value: Object.keys(progress.methodMastery || {}).length, sub: `/ ${methods.length}` },
          ].map((s) => (
            <Card key={s.label} className="px-4 py-3">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">{s.label}</div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-2xl font-bold font-display text-white">{s.value}</span>
                <span className="text-xs text-[var(--text-muted)]">{s.sub}</span>
              </div>
            </Card>
          ))}
        </section>

        {/* Recommended */}
        {next && (
          <section className="rise-in" style={{ animationDelay: '0.12s' }}>
            <div className="flex items-center gap-2 mb-3">
              <Target size={16} className="text-[var(--accent)]" />
              <h2 className="font-display font-semibold text-lg">Up next</h2>
            </div>
            <Card className="p-5 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xs text-[var(--text-muted)]">#{next.number}</span>
                  <h3 className="font-semibold text-white text-lg">{next.title}</h3>
                  <DifficultyBadge d={next.difficulty} />
                </div>
                <p className="text-sm text-[var(--text-muted)]">
                  Primary method:{' '}
                  <Link
                    to={`/method/${next.primaryMethodId}`}
                    className="text-[var(--accent)] hover:underline"
                  >
                    {nextMethod?.name || next.primaryMethodId}
                  </Link>
                  {' · '}
                  {next.xp} XP · ~{next.timeLimitMin} min
                </p>
              </div>
              <Link to={`/practice/${next.id}`}>
                <Button className="gap-2 shrink-0">
                  Open IDE <ArrowRight size={16} />
                </Button>
              </Link>
            </Card>
          </section>
        )}

        {/* Skills overview */}
        <section className="rise-in space-y-4" style={{ animationDelay: '0.16s' }}>
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-lg">Your lifts</h2>
            <Link to="/path" className="text-sm text-[var(--accent)] hover:underline flex items-center gap-1">
              Full path <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {skills.map((skill, i) => {
              const unlocked = isSkillUnlocked(skill, progress);
              const { solved, total, pct } = skillCompletion(skill.id, progress);
              return (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <Link
                    to={unlocked ? `/skill/${skill.id}` : '/path'}
                    className={cn(
                      'block p-4 rounded-xl border transition-all',
                      unlocked
                        ? 'border-white/8 bg-[var(--bg-panel)] hover:border-[var(--accent)]/35 hover:bg-[var(--bg-elevated)]'
                        : 'border-white/5 bg-black/20 opacity-55'
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ background: unlocked ? skill.color : '#444' }}
                          />
                          <h3 className="font-semibold text-sm text-white">{skill.name}</h3>
                        </div>
                        <p className="mt-1.5 text-xs text-[var(--text-muted)] line-clamp-2">{skill.formCue}</p>
                      </div>
                      {unlocked ? (
                        pct === 100 ? (
                          <CheckCircle2 size={16} className="text-[var(--accent)] shrink-0" />
                        ) : null
                      ) : (
                        <Lock size={14} className="text-[var(--text-muted)] shrink-0" />
                      )}
                    </div>
                    <div className="mt-3">
                      <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)] mb-1">
                        <span>{solved}/{total}</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${pct}%`,
                            background: unlocked ? skill.color : '#333',
                          }}
                        />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
