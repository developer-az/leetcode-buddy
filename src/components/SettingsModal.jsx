import React from 'react';
import { X, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { LLMService } from '../services/LLMService';

const SettingsModal = ({ isOpen, onClose }) => {
    const [apiKey, setApiKey] = React.useState('');

    React.useEffect(() => {
        if (isOpen) {
            LLMService.getApiKey().then(key => setApiKey(key || ''));
        }
    }, [isOpen]);

    const handleSaveKey = async () => {
        await LLMService.setApiKey(apiKey);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.95, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-sm"
                    >
                        <Card className="p-6 bg-[#121212] border-white/10 shadow-2xl">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-semibold text-white">Settings</h2>
                                <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
                                    <X size={18} />
                                </Button>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">AI Configuration</label>
                                    <div className="space-y-1">
                                        <Input
                                            type="password"
                                            placeholder="Gemini API Key"
                                            value={apiKey}
                                            onChange={(e) => setApiKey(e.target.value)}
                                            onBlur={handleSaveKey}
                                        />
                                        <p className="text-[10px] text-gray-600">Key is saved locally on your device.</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Appearance</label>
                                    <div className="max-w-md bg-white/5 rounded-lg p-1.5 flex gap-1">
                                        {['System', 'Dark', 'Light'].map((theme) => (
                                            <button key={theme} className="flex-1 px-3 py-1.5 text-xs font-medium rounded hover:bg-white/5 text-gray-300 transition-colors">
                                                {theme}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Account</label>
                                    <Button variant="danger" className="w-full justify-start gap-2">
                                        <LogOut size={16} />
                                        Sign Out
                                    </Button>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-white/5 flex flex-col items-center gap-1">
                                <span className="text-xs text-gray-600 font-mono">LeetCode Buddy v0.1.0</span>
                            </div>
                        </Card>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SettingsModal;
