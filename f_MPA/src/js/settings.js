import { DB } from './db.js';

const themeSelect = document.getElementById('themeSelect');
const userName = document.getElementById('userName');
const saveBtn = document.getElementById('saveSettings');

// Load current
const current = DB.getSettings();
themeSelect.value = current.theme;
userName.value = current.user;
DB.applyTheme();

saveBtn.onclick = () => {
    DB.updateSettings({
        theme: themeSelect.value,
        user: userName.value
    });
    alert('Settings Updated!');
};

document.getElementById('clearAll').onclick = () => {
    if(confirm('This will delete EVERY note permanently.')) {
        localStorage.clear();
        window.location.href = 'index.html';
    }
};