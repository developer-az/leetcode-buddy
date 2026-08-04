import React, { useCallback, useEffect, useMemo, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView } from '@codemirror/view';
import {
  Play,
  Save,
  StickyNote,
  BookMarked,
  ChevronLeft,
  CheckCircle2,
  XCircle,
  Layers,
  Timer,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { LANGUAGES, getProblem, getMethod, getSkill } from '../data/curriculum';
import { StoreService } from '../services/StoreService';
import { extractNotesFromCode, extractNotesFromNotepad } from '../services/CommentNotes';
import { runJavaScriptTests, canRunInBrowser } from '../services/CodeRunner';
import { useProgress } from '../context/ProgressContext';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

const langExt = {
  javascript: javascript({ jsx: false }),
  python: python(),
  java: java(),
  cpp: java(), // closest highlight for C-like
};

function useDebounced(value, ms) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

export default function PracticeWorkspace() {
  const { problemId } = useParams();
  const problem = getProblem(problemId);
  const { progress, markSolved, setNotes, refresh } = useProgress();

  const [language, setLanguage] = useState(progress.preferredLanguage || 'javascript');
  const [code, setCode] = useState('');
  const [notepad, setNotepad] = useState('');
  const [panel, setPanel] = useState('prompt'); // prompt | notepad | results
  const [runResult, setRunResult] = useState(null);
  const [saving, setSaving] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const primaryMethod = problem ? getMethod(problem.primaryMethodId) : null;
  const skill = problem ? getSkill(problem.skillId) : null;
  const debouncedCode = useDebounced(code, 600);
  const debouncedNote = useDebounced(notepad, 600);

  // Load drafts
  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!problem) return;
      setLoaded(false);
      setRunResult(null);
      setSeconds(0);
      const lang = progress.preferredLanguage || 'javascript';
      setLanguage(lang);
      const [draft, pad] = await Promise.all([
        StoreService.getCode(problem.id, lang),
        StoreService.getNotepad(problem.id),
      ]);
      if (cancelled) return;
      setCode(draft ?? problem.starters[lang] ?? problem.starters.javascript);
      setNotepad(
        pad ||
          `# ${problem.title} — scratch pad\n\nMETHOD: ${primaryMethod?.name || ''}\nWHY: \nPATTERN: \n\n## Approach\n\n`
      );
      setLoaded(true);
    }
    load();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [problemId]);

  // Timer
  useEffect(() => {
    if (!loaded) return undefined;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [loaded, problemId]);

  // Autosave code
  useEffect(() => {
    if (!loaded || !problem) return;
    StoreService.saveCode(problem.id, language, debouncedCode);
  }, [debouncedCode, language, problem, loaded]);

  // Autosave notepad
  useEffect(() => {
    if (!loaded || !problem) return;
    StoreService.saveNotepad(problem.id, debouncedNote);
  }, [debouncedNote, problem, loaded]);

  const switchLanguage = async (lang) => {
    if (!problem || lang === language) return;
    await StoreService.saveCode(problem.id, language, code);
    const draft = await StoreService.getCode(problem.id, lang);
    setLanguage(lang);
    setCode(draft ?? problem.starters[lang] ?? '');
    setRunResult(null);
  };

  const harvestNotes = useCallback(async () => {
    if (!problem) return;
    const fromCode = extractNotesFromCode(code, language, problem.primaryMethodId);
    const fromPad = extractNotesFromNotepad(notepad, problem.primaryMethodId);
    const merged = [...fromCode, ...fromPad];
    if (!merged.length) return [];
    const notes = await StoreService.upsertNotesFromComments(
      problem.id,
      problem.title,
      problem.primaryMethodId,
      merged
    );
    setNotes(notes);
    return notes;
  }, [code, language, notepad, problem, setNotes]);

  const handleSaveNotes = async () => {
    setSaving(true);
    await harvestNotes();
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1600);
    setSaving(false);
  };

  const handleRun = async () => {
    if (!problem) return;
    await harvestNotes();
    if (!canRunInBrowser(language)) {
      setRunResult({
        passed: 0,
        total: 0,
        results: [],
        error: `In-browser runner supports JavaScript only. Your ${language} draft and comments are still saved as notes — switch to JS to verify tests here (interview keyboards are the same either way).`,
      });
      setPanel('results');
      return;
    }
    const result = runJavaScriptTests(code, problem);
    setRunResult(result);
    setPanel('results');
    if (result.passed === result.total && result.total > 0) {
      await markSolved(problem, language);
      await refresh();
    }
  };

  const extensions = useMemo(
    () => [langExt[language] || javascript(), oneDark, EditorView.lineWrapping],
    [language]
  );

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');
  const done = problem && !!progress.completedProblems?.[problem.id];

  if (!problem) {
    return (
      <div className="p-8 text-[var(--text-muted)]">
        Problem not found. <Link to="/" className="text-[var(--accent)]">Home</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Toolbar */}
      <div className="h-12 shrink-0 flex items-center gap-3 px-4 border-b border-white/8 bg-[var(--bg-panel)]">
        <Link
          to={`/skill/${problem.skillId}`}
          className="text-[var(--text-muted)] hover:text-white flex items-center gap-1 text-sm"
        >
          <ChevronLeft size={16} />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-xs text-[var(--text-muted)]">#{problem.number}</span>
            <h1 className="font-semibold text-white text-sm truncate">{problem.title}</h1>
            {done && (
              <span className="text-[10px] font-mono text-[var(--accent)] border border-[var(--accent)]/30 px-1.5 py-0.5 rounded">
                SOLVED
              </span>
            )}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
          <Timer size={13} />
          {mm}:{ss}
        </div>

        <select
          value={language}
          onChange={(e) => switchLanguage(e.target.value)}
          className="h-8 rounded-md bg-[var(--bg-elevated)] border border-white/10 text-xs text-white px-2 font-mono cursor-pointer"
        >
          {LANGUAGES.map((l) => (
            <option key={l.id} value={l.id}>
              {l.label}
            </option>
          ))}
        </select>

        <Button variant="outline" size="sm" onClick={handleSaveNotes} className="gap-1.5" disabled={saving}>
          <BookMarked size={13} />
          {savedFlash ? 'Notes saved' : 'Harvest notes'}
        </Button>
        <Button size="sm" onClick={handleRun} className="gap-1.5">
          <Play size={13} fill="currentColor" />
          Run tests
        </Button>
      </div>

      {/* Body: 3 columns on desktop */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[minmax(280px,1fr)_minmax(360px,1.4fr)_minmax(240px,0.85fr)]">
        {/* Left: prompt / results tabs */}
        <aside className="flex flex-col min-h-0 border-r border-white/8 bg-[var(--bg-void)]">
          <div className="flex items-center gap-1 p-2 border-b border-white/8 shrink-0">
            {[
              { id: 'prompt', label: 'Problem', icon: Layers },
              { id: 'results', label: 'Tests', icon: CheckCircle2 },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setPanel(t.id)}
                className={cn(
                  'flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border-0 cursor-pointer',
                  panel === t.id
                    ? 'bg-[var(--accent-dim)] text-[var(--accent)]'
                    : 'bg-transparent text-[var(--text-muted)] hover:text-white'
                )}
              >
                <t.icon size={12} />
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {panel === 'prompt' && (
              <>
                <div className="flex flex-wrap gap-2">
                  {problem.methodIds.map((mid) => {
                    const m = getMethod(mid);
                    return (
                      <Link
                        key={mid}
                        to={`/method/${mid}`}
                        className={cn(
                          'text-[11px] font-mono px-2 py-1 rounded-md border transition-colors',
                          mid === problem.primaryMethodId
                            ? 'border-[var(--accent)]/40 bg-[var(--accent-dim)] text-[var(--accent)]'
                            : 'border-white/10 text-[var(--text-muted)] hover:text-white'
                        )}
                      >
                        {m?.name || mid}
                      </Link>
                    );
                  })}
                </div>
                <p className="text-[11px] text-[var(--text-muted)]">
                  Skill:{' '}
                  <Link to={`/skill/${skill?.id}`} className="text-[var(--accent)] hover:underline">
                    {skill?.name}
                  </Link>
                  {' · '}click a method to climb to the higher-level technique
                </p>
                <div className="prose-problem whitespace-pre-wrap text-sm text-[var(--text-muted)] leading-relaxed">
                  {problem.prompt.split(/`([^`]+)`/g).map((part, i) =>
                    i % 2 === 1 ? (
                      <code key={i}>{part}</code>
                    ) : (
                      <span key={i}>{part}</span>
                    )
                  )}
                </div>
                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-white">Examples</h3>
                  {problem.examples.map((ex, i) => (
                    <div key={i} className="rounded-lg border border-white/8 bg-[var(--bg-panel)] p-3 font-mono text-xs space-y-1">
                      <div><span className="text-[var(--text-muted)]">Input:</span> <span className="text-white">{ex.input}</span></div>
                      <div><span className="text-[var(--text-muted)]">Output:</span> <span className="text-[var(--accent)]">{ex.output}</span></div>
                      {ex.explanation && (
                        <div className="text-[var(--text-muted)]">{ex.explanation}</div>
                      )}
                    </div>
                  ))}
                </div>
                {problem.constraints && (
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-white mb-2">Constraints</h3>
                    <ul className="text-xs text-[var(--text-muted)] space-y-1 list-disc pl-4">
                      {problem.constraints.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            {panel === 'results' && (
              <div className="space-y-3">
                {!runResult && (
                  <p className="text-sm text-[var(--text-muted)]">Hit Run tests to execute against curated cases.</p>
                )}
                {runResult?.error && (
                  <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-200">
                    {runResult.error}
                  </div>
                )}
                {runResult && !runResult.error && (
                  <>
                    <div
                      className={cn(
                        'rounded-lg p-3 font-mono text-sm border',
                        runResult.passed === runResult.total
                          ? 'border-[var(--accent)]/40 bg-[var(--accent-dim)] text-[var(--accent)]'
                          : 'border-red-500/30 bg-red-500/10 text-red-300'
                      )}
                    >
                      {runResult.passed}/{runResult.total} passed
                      {runResult.passed === runResult.total && ' — form locked in. Notes harvested.'}
                    </div>
                    {runResult.results.map((r) => (
                      <div
                        key={r.index}
                        className="rounded-lg border border-white/8 p-3 text-xs font-mono space-y-1"
                      >
                        <div className="flex items-center gap-2">
                          {r.passed ? (
                            <CheckCircle2 size={14} className="text-[var(--accent)]" />
                          ) : (
                            <XCircle size={14} className="text-red-400" />
                          )}
                          <span className="text-white">Case {r.index + 1}</span>
                        </div>
                        <div className="text-[var(--text-muted)] break-all">
                          args: {JSON.stringify(r.args)}
                        </div>
                        <div className="text-[var(--text-muted)]">
                          expected: {JSON.stringify(r.expected)}
                        </div>
                        <div className={r.passed ? 'text-[var(--accent)]' : 'text-red-300'}>
                          actual: {r.error ? `Error: ${r.error}` : JSON.stringify(r.actual)}
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>
        </aside>

        {/* Center: IDE */}
        <section className="flex flex-col min-h-0 min-w-0 bg-[#0b0e14]">
          <div className="h-9 shrink-0 flex items-center px-3 border-b border-white/8 text-[11px] font-mono text-[var(--text-muted)] gap-2">
            <span className="text-[var(--accent)]">{problem.id}.{LANGUAGES.find((l) => l.id === language)?.ext}</span>
            <span className="opacity-40">·</span>
            <span>Comments with METHOD / WHY / PATTERN become lasting notes</span>
          </div>
          <div className="flex-1 min-h-0">
            {loaded && (
              <CodeMirror
                value={code}
                height="100%"
                theme={oneDark}
                extensions={extensions}
                onChange={(v) => setCode(v)}
                basicSetup={{
                  lineNumbers: true,
                  foldGutter: true,
                  highlightActiveLine: true,
                }}
              />
            )}
          </div>
        </section>

        {/* Right: notepad + method chip */}
        <aside className="flex flex-col min-h-0 border-l border-white/8 bg-[var(--bg-panel)]">
          <div className="h-9 shrink-0 flex items-center gap-2 px-3 border-b border-white/8 text-xs font-medium text-white">
            <StickyNote size={13} className="text-[var(--accent)]" />
            Open notepad
          </div>
          <textarea
            value={notepad}
            onChange={(e) => setNotepad(e.target.value)}
            className="flex-1 min-h-[160px] w-full resize-none bg-transparent border-0 p-3 text-sm text-white/90 font-mono leading-relaxed focus:outline-none placeholder:text-[var(--text-muted)]"
            placeholder="Scratch your approach. Lines like METHOD: / WHY: / PATTERN: sync into your notes library."
            spellCheck={false}
          />
          <div className="shrink-0 border-t border-white/8 p-3 space-y-2">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
              Primary method
            </div>
            {primaryMethod && (
              <Link
                to={`/method/${primaryMethod.id}`}
                className="block rounded-lg border border-[var(--accent)]/25 bg-[var(--accent-dim)] p-3 hover:brightness-110 transition"
              >
                <div className="font-semibold text-sm text-[var(--accent)]">{primaryMethod.name}</div>
                <p className="text-xs text-[var(--text-muted)] mt-1 line-clamp-2">{primaryMethod.summary}</p>
                <p className="text-[10px] text-white/50 mt-2">Click → higher-level technique card</p>
              </Link>
            )}
            <Button
              variant="secondary"
              size="sm"
              className="w-full gap-1.5"
              onClick={handleSaveNotes}
            >
              <Save size={13} />
              Sync comments → notes
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
