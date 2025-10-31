const botonTema = document.getElementById('btn');
const body = document.body;

const STORAGE_KEY = 'user-theme-preference';

function loadThemePreference() {
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    } 
}

function toggleTheme() {
    body.classList.toggle('dark-mode');
    const currentTheme = body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem(STORAGE_KEY, currentTheme);
}

loadThemePreference();

botonTema.addEventListener('click', toggleTheme);