const DB_KEY = 'notessync_v2_data';
const SETTINGS_KEY = 'notessync_v2_settings';

export const DB = {
    // Note Management
    getNotes() {
        return JSON.parse(localStorage.getItem(DB_KEY)) || [];
    },

    saveNote(noteData) {
        const notes = this.getNotes();
        if (noteData.id) {
            const idx = notes.findIndex(n => n.id == noteData.id);
            notes[idx] = { ...notes[idx], ...noteData, updated: new Date() };
        } else {
            const newNote = {
                ...noteData,
                id: Date.now(),
                created: new Date(),
                updated: new Date()
            };
            notes.push(newNote);
        }
        localStorage.setItem(DB_KEY, JSON.stringify(notes));
    },

    deleteNote(id) {
        const notes = this.getNotes().filter(n => n.id != id);
        localStorage.setItem(DB_KEY, JSON.stringify(notes));
    },

    // Settings Management
    getSettings() {
        return JSON.parse(localStorage.getItem(SETTINGS_KEY)) || { theme: 'light', user: 'Guest' };
    },

    updateSettings(newSettings) {
        const current = this.getSettings();
        localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...current, ...newSettings }));
        this.applyTheme();
    },

    applyTheme() {
        const settings = this.getSettings();
        document.documentElement.setAttribute('data-theme', settings.theme);
    }
};