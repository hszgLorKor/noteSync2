import { DB } from './db.js';

const form = document.getElementById('editorForm');
const urlParams = new URLSearchParams(window.location.search);
const noteId = urlParams.get('id');

// Setup page state
DB.applyTheme();

if (noteId) {
    const note = DB.getNotes().find(n => n.id == noteId);
    if (note) {
        document.getElementById('title').value = note.title;
        document.getElementById('tag').value = note.tag;
        document.getElementById('content').value = note.content;
    }
}

form.onsubmit = (e) => {
    e.preventDefault();
    const data = {
        id: noteId || null,
        title: document.getElementById('title').value,
        tag: document.getElementById('tag').value,
        content: document.getElementById('content').value
    };

    DB.saveNote(data);
    window.location.href = 'index.html';
};