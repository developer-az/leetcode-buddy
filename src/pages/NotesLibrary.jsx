import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Trash2, Filter } from 'lucide-react';
import { getMethod, getSkill } from '../data/curriculum';
import { useProgress } from '../context/ProgressContext';
import { StoreService } from '../services/StoreService';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

const KINDS = ['all', 'method', 'why', 'pattern', 'note', 'tip', 'invariant', 'complexity'];

export default function NotesLibrary() {
  const { notes, setNotes } = useProgress();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('all');
  const [groupBy, setGroupBy] = useState('method'); // method | problem

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((n) => {
      if (kind !== 'all' && n.kind !== kind) return false;
      if (!q) return true;
      return (
        n.text.toLowerCase().includes(q) ||
        (n.problemTitle || '').toLowerCase().includes(q) ||
        (n.methodId || '').toLowerCase().includes(q)
      );
    });
  }, [notes, query, kind]);

  const groups = useMemo(() => {
    const map = new Map();
    for (const n of filtered) {
      const key =
        groupBy === 'method'
          ? n.methodId || 'unscoped'
          : n.problemId || 'general';
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(n);
    }
    return [...map.entries()];
  }, [filtered, groupBy]);

  const removeNote = async (id) => {
    const next = notes.filter((n) => n.id !== id);
    await StoreService.saveNotes(next);
    setNotes(next);
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        <header className="space-y-2 rise-in">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
            Technique journal
          </p>
          <h1 className="font-display text-3xl font-bold text-white">Notes</h1>
          <p className="text-[var(--text-muted)] max-w-xl">
            Comments you write in the IDE — especially <code className="text-[var(--accent)]">METHOD</code>,{' '}
            <code className="text-[var(--accent)]">WHY</code>, and{' '}
            <code className="text-[var(--accent)]">PATTERN</code> — harvest into this library so you can
            review form the way athletes review film.
          </p>
        </header>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <Input
              className="pl-9"
              placeholder="Search notes, problems, methods…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-[var(--text-muted)]" />
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value)}
              className="h-9 rounded-md bg-[var(--bg-elevated)] border border-white/10 text-sm text-white px-2 cursor-pointer"
            >
              {KINDS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
            <select
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value)}
              className="h-9 rounded-md bg-[var(--bg-elevated)] border border-white/10 text-sm text-white px-2 cursor-pointer"
            >
              <option value="method">Group by method</option>
              <option value="problem">Group by problem</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 && (
          <Card className="p-8 text-center space-y-2">
            <p className="text-white font-semibold">No notes yet</p>
            <p className="text-sm text-[var(--text-muted)]">
              Open a problem, write tagged comments in your solution or notepad, then hit{' '}
              <strong className="text-white">Harvest notes</strong> or pass the tests.
            </p>
            <Link to="/">
              <Button className="mt-3">Start training</Button>
            </Link>
          </Card>
        )}

        <div className="space-y-8">
          {groups.map(([key, list]) => {
            const method = groupBy === 'method' ? getMethod(key) : null;
            const skill = method ? getSkill(method.skillId) : null;
            const title =
              groupBy === 'method'
                ? method?.name || key
                : list[0]?.problemTitle || key;

            return (
              <section key={key} className="space-y-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <h2 className="font-semibold text-white text-lg">{title}</h2>
                  {method && (
                    <Link
                      to={`/method/${method.id}`}
                      className="text-xs text-[var(--accent)] hover:underline"
                    >
                      Open method →
                    </Link>
                  )}
                  {skill && (
                    <span className="text-[10px] font-mono text-[var(--text-muted)]">{skill.name}</span>
                  )}
                  <span className="text-[10px] font-mono text-[var(--text-muted)] ml-auto">
                    {list.length} notes
                  </span>
                </div>
                <div className="space-y-2">
                  {list.map((n) => (
                    <Card key={n.id} className="p-4 group">
                      <div className="flex items-start gap-3">
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={cn(
                                'text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border',
                                n.kind === 'method' && 'border-[var(--accent)]/40 text-[var(--accent)]',
                                n.kind === 'why' && 'border-teal-500/40 text-teal-300',
                                n.kind === 'pattern' && 'border-amber-500/40 text-amber-300',
                                !['method', 'why', 'pattern'].includes(n.kind) &&
                                  'border-white/15 text-[var(--text-muted)]'
                              )}
                            >
                              {n.kind}
                            </span>
                            {groupBy === 'method' && (
                              <Link
                                to={`/practice/${n.problemId}`}
                                className="text-[11px] text-[var(--text-muted)] hover:text-white"
                              >
                                {n.problemTitle}
                              </Link>
                            )}
                            <span className="text-[10px] text-[var(--text-muted)] font-mono">
                              {n.source}
                            </span>
                          </div>
                          <p className="text-sm text-white/90 leading-relaxed">{n.text}</p>
                        </div>
                        <button
                          onClick={() => removeNote(n.id)}
                          className="opacity-0 group-hover:opacity-100 text-[var(--text-muted)] hover:text-red-400 bg-transparent border-0 cursor-pointer p-1"
                          aria-label="Delete note"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
