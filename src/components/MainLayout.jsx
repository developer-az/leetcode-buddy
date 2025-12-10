import React, { useState, useEffect } from 'react';
import { Search, BrainCircuit, X, Settings2, Sparkles, ChevronDown } from 'lucide-react';
import { LeetCodeService } from '../services/LeetCodeService';
import { StoreService } from '../services/StoreService';
import { cn } from '../lib/utils';
import { Button } from './ui/Button';
import ThoughtProcess from './ThoughtProcess';
import SettingsModal from './SettingsModal';

const MainLayout = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [activeProblem, setActiveProblem] = useState(null);
    const [streak, setStreak] = useState(0);
    const [showSettings, setShowSettings] = useState(false);

    useEffect(() => {
        loadStreak();
    }, []);

    const loadStreak = async () => {
        const s = await StoreService.get('streak');
        setStreak(s || 0);
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;

        setLoading(true);
        setError(null);

        try {
            const data = await LeetCodeService.getProblemById(searchQuery.trim());
            if (data) {
                const details = await LeetCodeService.getProblemDetails(data.titleSlug);
                setActiveProblem({ ...data, ...details });
                setSearchQuery('');
            } else {
                throw new Error('Problem not found');
            }
        } catch (err) {
            setError('Problem not found');
            setTimeout(() => setError(null), 3000);
        } finally {
            setLoading(false);
        }
    };

    const closeSession = () => {
        setActiveProblem(null);
    };

    return (
        <div className="flex flex-col w-full h-screen bg-[#000000] text-white font-sans overflow-hidden">
            {/* Header */}
            <header className="h-16 flex items-center px-6 gap-4 border-b border-white/10 shrink-0 bg-[#000000]">
                {/* Logo */}
                <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300",
                    activeProblem ? "bg-emerald-500/10 text-emerald-400" : "bg-white/5 text-white/50"
                )}>
                    {activeProblem ? <Sparkles size={20} /> : <BrainCircuit size={24} />}
                </div>

                {/* Main Bar Content */}
                <div className="flex-1 max-w-2xl">
                    {!activeProblem ? (
                        <form onSubmit={handleSearch} className="relative w-full group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4 group-focus-within:text-emerald-500/50 transition-colors" />
                            <input
                                className="w-full bg-white/5 border border-transparent focus:border-emerald-500/30 rounded-xl outline-none text-sm text-white placeholder:text-white/20 pl-10 h-10 transition-all"
                                placeholder="Search LeetCode (e.g. 1, Two Sum)..."
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                disabled={loading}
                            />
                            {loading && (
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-emerald-500/50 border-t-emerald-500 rounded-full animate-spin" />
                            )}
                            {error && (
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-red-500 font-medium animate-pulse">
                                    {error}
                                </span>
                            )}
                        </form>
                    ) : (
                        <div className="flex items-center justify-between bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                            <span className="font-semibold text-white truncate">{activeProblem.title}</span>
                            <Button variant="danger" size="sm" onClick={closeSession} className="ml-4 h-8 px-3">
                                End Session
                            </Button>
                        </div>
                    )}
                </div>

                {/* Right Actions */}
                <div className="ml-auto flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                        <span className="text-sm font-mono text-emerald-400 font-bold">{streak}</span>
                        <span className="text-emerald-500/50 text-xs">STREAK</span>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setShowSettings(true)}>
                        <Settings2 size={20} />
                    </Button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 overflow-hidden relative">
                {activeProblem ? (
                    <ThoughtProcess problem={activeProblem} />
                ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white/20 gap-4">
                        <BrainCircuit size={64} strokeWidth={1} />
                        <p className="text-lg font-light">Select a problem to begin thinking.</p>
                    </div>
                )}
            </main>

            <SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />
        </div>
    );
};

export default MainLayout;
