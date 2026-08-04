import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUp, ArrowDown, Play, BookOpen } from 'lucide-react';
import { getMethod, getSkill, problemsForMethod, methods } from '../data/curriculum';
import { useProgress } from '../context/ProgressContext';
import { methodCompletion, relatedMethods } from '../services/ProgressService';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { cn } from '../lib/utils';

export default function MethodDetail() {
  const { methodId } = useParams();
  const method = getMethod(methodId);
  const { progress, notes } = useProgress();

  if (!method) {
    return (
      <div className="p-8 text-[var(--text-muted)]">
        Method not found. <Link to="/path" className="text-[var(--accent)]">Back</Link>
      </div>
    );
  }

  const skill = getSkill(method.skillId);
  const drills = problemsForMethod(method.id);
  const { upward, downward } = relatedMethods(method);
  const { solved, total, pct } = methodCompletion(method.id, progress);
  const methodNotes = notes.filter(
    (n) => n.methodId === method.id || method.buildsInto?.includes(n.methodId)
  );

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] flex-wrap">
          <Link to="/path" className="hover:text-white">Path</Link>
          <span>/</span>
          <Link to={`/skill/${skill?.id}`} className="hover:text-white">{skill?.name}</Link>
          <span>/</span>
          <span className="text-white">{method.name}</span>
        </div>

        <header className="space-y-4 rise-in">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
                Method · {method.level}
              </p>
              <h1 className="font-display text-3xl font-bold text-white">{method.name}</h1>
            </div>
            <Link to={`/skill/${skill?.id}`}>
              <Button variant="outline" size="sm" className="gap-1.5">
                <ArrowUp size={14} /> Higher skill: {skill?.name}
              </Button>
            </Link>
          </div>
          <p className="text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl">{method.summary}</p>
          <Card className="p-4 border-[var(--accent)]/20 bg-[var(--accent-dim)]">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] mb-1">Intuition</div>
            <p className="text-sm text-white/90">{method.intuition}</p>
          </Card>
          <div className="h-1.5 max-w-xs rounded-full bg-white/5 overflow-hidden">
            <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${pct}%` }} />
          </div>
          <p className="text-xs font-mono text-[var(--text-muted)]">{solved}/{total} drills complete</p>
        </header>

        <section className="grid md:grid-cols-2 gap-4">
          <Card className="p-5 space-y-3">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <BookOpen size={16} className="text-[var(--accent)]" /> Checklist
            </h2>
            <ul className="space-y-2">
              {method.checklist.map((c) => (
                <li key={c} className="flex gap-2 text-sm text-[var(--text-muted)]">
                  <span className="text-[var(--accent)] font-mono">✓</span>
                  {c}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5 space-y-4">
            <h2 className="font-semibold text-white">Builds like a chain</h2>
            {upward.length > 0 && (
              <div>
                <div className="text-[11px] font-mono uppercase text-[var(--text-muted)] mb-2 flex items-center gap-1">
                  <ArrowUp size={12} /> Built from
                </div>
                <div className="flex flex-wrap gap-2">
                  {upward.map((m) => (
                    <Link
                      key={m.id}
                      to={`/method/${m.id}`}
                      className="text-xs px-2.5 py-1 rounded-md border border-white/10 hover:border-[var(--accent)]/40 text-white"
                    >
                      {m.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {downward.length > 0 && (
              <div>
                <div className="text-[11px] font-mono uppercase text-[var(--text-muted)] mb-2 flex items-center gap-1">
                  <ArrowDown size={12} /> Builds into
                </div>
                <div className="flex flex-wrap gap-2">
                  {downward.map((m) => (
                    <Link
                      key={m.id}
                      to={`/method/${m.id}`}
                      className="text-xs px-2.5 py-1 rounded-md border border-[var(--accent)]/30 bg-[var(--accent-dim)] text-[var(--accent)] hover:brightness-110"
                    >
                      {m.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {!upward.length && !downward.length && (
              <p className="text-sm text-[var(--text-muted)]">This method is a leaf or foundation node.</p>
            )}
          </Card>
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-white">Drills using this method</h2>
          <div className="space-y-2">
            {drills.map((p) => {
              const done = !!progress.completedProblems?.[p.id];
              return (
                <Card key={p.id} className="p-4 flex items-center gap-3">
                  <div className="flex-1">
                    <div className="font-semibold text-white">
                      #{p.number} {p.title}
                    </div>
                    <div className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
                      {p.difficulty} · {p.xp} XP
                      {done ? ' · solved' : ''}
                    </div>
                  </div>
                  <Link to={`/practice/${p.id}`}>
                    <Button size="sm" className="gap-1.5">
                      <Play size={12} /> Practice
                    </Button>
                  </Link>
                </Card>
              );
            })}
            {drills.length === 0 && (
              <p className="text-sm text-[var(--text-muted)]">No curated drills yet — more coming.</p>
            )}
          </div>
        </section>

        {methodNotes.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-semibold text-white">Your notes on this method</h2>
            <div className="space-y-2">
              {methodNotes.slice(0, 12).map((n) => (
                <Card key={n.id} className="p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono uppercase text-[var(--accent)]">{n.kind}</span>
                    <span className="text-[10px] text-[var(--text-muted)]">{n.problemTitle}</span>
                  </div>
                  <p className="text-sm text-white/90">{n.text}</p>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Sibling methods in same skill */}
        <section className="space-y-3 pb-8">
          <h2 className="font-semibold text-white">Other methods in {skill?.name}</h2>
          <div className="flex flex-wrap gap-2">
            {methods
              .filter((m) => m.skillId === method.skillId && m.id !== method.id)
              .map((m) => (
                <Link
                  key={m.id}
                  to={`/method/${m.id}`}
                  className={cn(
                    'text-sm px-3 py-1.5 rounded-lg border border-white/10 text-[var(--text-muted)] hover:text-white hover:border-white/25'
                  )}
                >
                  {m.name}
                </Link>
              ))}
          </div>
          <Link to={`/skill/${skill?.id}`} className="inline-flex items-center gap-1 text-sm text-[var(--accent)] hover:underline">
            <ArrowLeft size={14} /> Back to skill
          </Link>
        </section>
      </div>
    </div>
  );
}
