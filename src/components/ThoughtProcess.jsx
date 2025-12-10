import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, FileCode2, Lightbulb, BookOpen, PenTool } from 'lucide-react';
import { cn } from '../lib/utils';
import { Card } from './ui/Card';
import { LLMService } from '../services/LLMService';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import 'highlight.js/styles/atom-one-dark.css'; // Import highlight.js styles

const ThoughtProcess = ({ problem }) => {
    if (!problem) return null;

    const [activeSection, setActiveSection] = useState('desc');
    const [aiContent, setAiContent] = useState({});
    const [loading, setLoading] = useState(false);
    const requestInProgress = React.useRef(false);

    const sections = [
        { id: 'desc', label: 'Problem Description', icon: FileCode2 },
        { id: 'hints', label: 'Hints', icon: Lightbulb },
        { id: 'solution', label: 'Solution Approach', icon: BookOpen },
        { id: 'pseudocode', label: 'Pseudocode', icon: PenTool }
    ];

    const loadContent = async (sectionId) => {
        // If description is missing, we allow loading 'desc' via AI
        if (sectionId === 'desc' && problem.content && problem.content.length > 0) return;
        if (sectionId === 'hints' && problem.hints && problem.hints.length > 0) return;

        if (aiContent[sectionId]) return; // Already loaded
        if (requestInProgress.current) return; // Prevent double firing

        setLoading(true);
        requestInProgress.current = true;

        try {
            const apiKey = await LLMService.getApiKey();
            if (!apiKey) {
                setAiContent(prev => ({ ...prev, [sectionId]: "⚠️ Please configure your Google Gemini API Key in Settings." }));
                return;
            }

            const promptMap = {
                desc: `Provide a detailed problem description for "${problem.title}". 
                      Include specific examples, input/output formats, and constraints. 
                      Format clearly with Markdown.`,
                solution: `Provide a clear, high-level solution approach for "${problem.title}". 
                          Compare at least two approaches (brute force vs optimal). 
                          Do NOT provide full code, just logic and time/space complexity.
                          Use Markdown lists and headers.`,
                pseudocode: `Write clean, language-agnostic pseudocode for the optimal solution to "${problem.title}".
                            YOU MUST USE A MARKDOWN CODE BLOCK (\`\`\`).
                            DO NOT write any conversational text before or after the code block.
                            JUST THE CODE BLOCK.`
            };

            // Generate context from problem description to help the AI
            const context = `Problem: ${problem.title}\nDifficulty: ${problem.difficulty}\n\nDescription: ${problem.content?.substring(0, 1000) || "No description available."}`;

            const text = await LLMService.generateResponse([], promptMap[sectionId], context);
            setAiContent(prev => ({ ...prev, [sectionId]: text }));
        } catch (e) {
            console.error(e);
            let msg = "Failed to generate content.";
            if (e.message.includes('429') || e.message.includes('Quota')) {
                msg = "⚠️ API Rate Limit Exceeded. Please wait a moment or check your API key quota.";
            }
            setAiContent(prev => ({ ...prev, [sectionId]: msg }));
        } finally {
            setLoading(false);
            requestInProgress.current = false;
        }
    };

    useEffect(() => {
        loadContent(activeSection);
    }, [activeSection]);

    // Parse HTML content safely
    const createMarkup = (html) => ({ __html: html });

    return (
        <div className="flex flex-col h-full w-full bg-[#000] text-white font-sans overflow-hidden">
            {/* Tab Navigation */}
            <div className="flex items-center gap-1 p-2 bg-black border-b border-white/10 no-drag shrink-0 relative z-20">
                {sections.map(section => (
                    <button
                        key={section.id}
                        onClick={() => setActiveSection(section.id)}
                        className={cn(
                            "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                            activeSection === section.id
                                ? "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20"
                                : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                        )}
                    >
                        <section.icon size={14} />
                        {section.label}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="flex-1 min-h-0 w-full h-full overflow-y-auto custom-scrollbar p-5 no-drag bg-black relative z-10 overscroll-contain">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeSection}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {/* Description (Static OR AI) */}
                        {activeSection === 'desc' && (
                            <div className="prose prose-invert prose-sm max-w-none prose-p:text-gray-300 prose-headings:text-white prose-strong:text-emerald-400/90 prose-code:text-emerald-300 prose-pre:bg-white/5 prose-pre:border prose-pre:border-white/10">
                                <h1 className="text-xl font-bold mb-4 flex items-center gap-3">
                                    {problem.title}
                                    <span className={cn(
                                        "text-xs px-2 py-0.5 rounded-full border",
                                        problem.difficulty === "Easy" ? "border-green-500/20 text-green-400 bg-green-500/10" :
                                            problem.difficulty === "Medium" ? "border-yellow-500/20 text-yellow-400 bg-yellow-500/10" :
                                                "border-red-500/20 text-red-400 bg-red-500/10"
                                    )}>{problem.difficulty}</span>
                                </h1>
                                {problem.content && problem.content.length > 0 ? (
                                    <div dangerouslySetInnerHTML={createMarkup(problem.content)} />
                                ) : (
                                    /* Fallback to AI content if missing */
                                    <div>
                                        {loading && !aiContent['desc'] ? (
                                            <div className="flex items-center gap-2 text-emerald-500/50">
                                                <div className="w-3 h-3 rounded-full border-2 border-current border-t-transparent animate-spin" />
                                                <span className="text-xs">Retrieving problem details...</span>
                                            </div>
                                        ) : (
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                rehypePlugins={[rehypeHighlight]}
                                            >
                                                {aiContent['desc'] || "Problem description unavailable."}
                                            </ReactMarkdown>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Static Hints */}
                        {activeSection === 'hints' && (
                            <div className="space-y-3">
                                {Array.isArray(problem.hints) && problem.hints.length > 0 ? (
                                    problem.hints.map((hint, i) => (
                                        <Card key={i} className="p-4 bg-[#111] border-white/5 hover:border-emerald-500/20 transition-colors">
                                            <div className="flex gap-3">
                                                <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5">
                                                    <span className="text-[10px] font-bold text-emerald-500">{i + 1}</span>
                                                </div>
                                                <p className="text-sm text-gray-400 leading-relaxed">{hint}</p>
                                            </div>
                                        </Card>
                                    ))
                                ) : (
                                    <div className="text-center py-10 text-gray-500">
                                        <Lightbulb size={32} className="mx-auto mb-3 opacity-20" />
                                        <p className="text-sm">No official hints available.</p>
                                        <button
                                            onClick={() => { setActiveSection('solution'); }}
                                            className="mt-2 text-xs text-emerald-500 hover:text-emerald-400 underline"
                                        >
                                            Ask AI for a hint?
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* AI Generated Content (Markdown) */}
                        {(activeSection === 'solution' || activeSection === 'pseudocode') && (
                            <div className="space-y-4">
                                {loading && !aiContent[activeSection] ? (
                                    <div className="flex flex-col items-center justify-center py-12 gap-3 text-gray-500">
                                        <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                                        <span className="text-xs font-medium tracking-wide">GENERATING WITH GEMINI...</span>
                                    </div>
                                ) : (
                                    <div className="prose prose-invert prose-sm max-w-none prose-p:text-gray-300 prose-pre:bg-[#151515] prose-pre:border prose-pre:border-white/10 prose-headings:text-emerald-400 overflow-x-auto">
                                        <ReactMarkdown
                                            remarkPlugins={[remarkGfm]}
                                            rehypePlugins={[rehypeHighlight]}
                                            components={{
                                                code({ node, inline, className, children, ...props }) {
                                                    const match = /language-(\w+)/.exec(className || '')
                                                    return !inline && match ? (
                                                        <code className={className} {...props}>
                                                            {children}
                                                        </code>
                                                    ) : (
                                                        <code className="text-emerald-300 bg-emerald-500/10 px-1 py-0.5 rounded font-mono text-xs" {...props}>
                                                            {children}
                                                        </code>
                                                    )
                                                }
                                            }}
                                        >
                                            {aiContent[activeSection]}
                                        </ReactMarkdown>
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default ThoughtProcess;
