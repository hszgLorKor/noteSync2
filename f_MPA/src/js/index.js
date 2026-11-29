import { DB } from './db.js';

const grid = document.getElementById('notesGrid');
const searchInput = document.getElementById('searchInput');

function render(filter = '') {
    DB.applyTheme();
    const notes = DB.getNotes();
    grid.innerHTML = '';

    const filteredNotes = notes.filter(n => 
        n.title.toLowerCase().includes(filter.toLowerCase()) || 
        n.content.toLowerCase().includes(filter.toLowerCase()) ||
        n.tag.toLowerCase().includes(filter.toLowerCase())
    );

    if (filteredNotes.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center;">No notes found matching your search.</p>';
        return;
    }

    filteredNotes.forEach(note => {
        const card = document.createElement('div');
        card.className = 'note-card';
        card.innerHTML = `
            <div>
                <span class="tag">${note.tag}</span>
                <h3 style="margin: 10px 0">${note.title}</h3>
                <p style="font-size: 0.9rem; opacity: 0.8">${note.content.substring(0, 120)}...</p>
            </div>
            <div style="margin-top: 20px; display: flex; gap: 10px;">
                <a href="editor.html?id=${note.id}" class="btn btn-secondary" style="padding: 8px 15px; font-size: 0.8rem;">Edit</a>
                <button class="btn btn-secondary delete-btn" data-id="${note.id}" style="padding: 8px 15px; font-size: 0.8rem; color: var(--danger-color);">Delete</button>
            </div>
        `;
        grid.appendChild(card);
    });

    // Delete Event Listeners
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.onclick = (e) => {
            if(confirm('Are you sure?')) {
                DB.deleteNote(e.target.dataset.id);
                render(searchInput.value);
            }
        };
    });
}

searchInput.addEventListener('input', (e) => render(e.target.value));
render();