const DB_NAME = 'dimension3_notes';

export const NoteStorage = {
    getNotes() {
        const data = localStorage.getItem(DB_NAME);
        return data ? JSON.parse(data) : [];
    },

    saveNote(note) {
        const notes = this.getNotes();
        if (note.id) {
            const index = notes.findIndex(n => n.id === note.id);
            notes[index] = note;
        } else {
            note.id = Date.now().toString();
            note.date = new Date().toLocaleDateString();
            notes.push(note);
        }
        localStorage.setItem(DB_NAME, JSON.stringify(notes));
    },

    deleteNote(id) {
        let notes = this.getNotes();
        notes = notes.filter(n => n.id !== id);
        localStorage.setItem(DB_NAME, JSON.stringify(notes));
    },

    getNoteById(id) {
        return this.getNotes().find(n => n.id === id);
    }
};