// Service to interact with Electron Store via IPC
export const StoreService = {
    async get(key) {
        if (window.require) {
            const { ipcRenderer } = window.require('electron');
            const val = await ipcRenderer.invoke('get-store-value', key);
            console.log(`[StoreService] GET ${key} =`, val); // Careful with sensitive data logs in prod
            return val;
        }
        return null;
    },

    async set(key, value) {
        console.log(`[StoreService] SET ${key} ...`);
        if (window.require) {
            const { ipcRenderer } = window.require('electron');
            await ipcRenderer.invoke('set-store-value', key, value);
        }
    },

    async getHistory() {
        return (await this.get('history')) || [];
    },

    async addToHistory(problem) {
        const history = (await this.get('history')) || [];
        // Check if already exists, update if so
        const index = history.findIndex(p => p.id === problem.id);
        const entry = {
            id: problem.id,
            title: problem.title,
            difficulty: problem.difficulty,
            tags: problem.tags || [],
            timestamp: new Date().toISOString(),
            status: 'completed' // or attempted
        };

        if (index >= 0) {
            history[index] = entry;
        } else {
            history.unshift(entry);
        }

        await this.set('history', history);
        await this.updateStreak();
    },

    async updateStreak() {
        const lastStreakDate = await this.get('lastStreakDate');
        let streak = (await this.get('streak')) || 0;
        const today = new Date().toDateString();

        if (lastStreakDate !== today) {
            // Simple logic: if last streak was yesterday, increment. If older, reset.
            // For now, just increment if it's a new day.
            // Real logic would check if lastStreakDate == yesterday.
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);

            if (lastStreakDate === yesterday.toDateString()) {
                streak++;
            } else if (lastStreakDate !== today) {
                streak = 1; // Reset or start new
            }

            await this.set('streak', streak);
            await this.set('lastStreakDate', today);
        }
        return streak;
    }
};
