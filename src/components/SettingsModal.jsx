import React from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { LLMService } from '../services/LLMService';
import { StoreService } from '../services/StoreService';
import { useProgress } from '../context/ProgressContext';

const SettingsModal = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = React.useState('');
  const { refresh, setProgress } = useProgress();

  React.useEffect(() => {
    if (isOpen) {
      LLMService.getApiKey().then((key) => setApiKey(key || ''));
    }
  }, [isOpen]);

  const handleSaveKey = async () => {
    await LLMService.setApiKey(apiKey);
  };

  const handleResetProgress = async () => {
    if (!confirm('Reset all XP, solved problems, and keep notes?')) return;
    await StoreService.saveProgress({
      xp: 0,
      streak: 0,
      lastActiveDate: null,
      completedProblems: {},
      methodMastery: {},
      skillXp: {},
      preferredLanguage: 'javascript',
    });
    setProgress(await StoreService.getProgress());
    await refresh();
  };

  const handleClearNotes = async () => {
    if (!confirm('Delete all harvested notes?')) return;
    await StoreService.saveNotes([]);
    await refresh();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md px-4"
          >
            <Card className="p-6 bg-[var(--bg-elevated)] border-white/10 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white font-display">Settings</h2>
                <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
                  <X size={18} />
                </Button>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                    Optional AI (Gemini)
                  </label>
                  <Input
                    type="password"
                    placeholder="Gemini API Key"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    onBlur={handleSaveKey}
                  />
                  <p className="text-[10px] text-[var(--text-muted)]">
                    Optional. The gym works offline with curated problems, the IDE, and notes. Key stays on this device.
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                    Data
                  </label>
                  <div className="flex flex-col gap-2">
                    <Button variant="outline" onClick={handleResetProgress}>
                      Reset progress
                    </Button>
                    <Button variant="danger" onClick={handleClearNotes}>
                      Clear notes library
                    </Button>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/5 flex flex-col items-center gap-1">
                <span className="text-xs text-[var(--text-muted)] font-mono">Coding Gym v1.0</span>
                <span className="text-[10px] text-[var(--text-muted)]">Train on your machine · interview conditions</span>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SettingsModal;
