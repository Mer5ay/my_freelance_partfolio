console.log("Скрипт успешно запустился на странице: ", window.location.pathname);

const modal = document.getElementById('modalOverlay');
const closeModalBtn = document.getElementById('closeModalBtn');
const orderButtons = document.querySelectorAll('.order-btn');

function openModal() {
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
}

if (orderButtons) {
    orderButtons.forEach(function(button) {
        button.addEventListener('click', openModal);
    });
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
}


const themeButton = document.getElementById('themeBtn');

const bodyElement = document.body;

if (localStorage.getItem('siteTheme') === 'dark') {
    bodyElement.classList.add('dark-mode');
    if (themeButton) themeButton.textContent = '☀️';
}

function toggleTheme() {
    bodyElement.classList.toggle('dark-mode');

    if (bodyElement.classList.contains('dark-mode')) {
        themeButton.textContent = '☀️';
        localStorage.setItem('siteTheme', 'dark');
    } else {
        themeButton.textContent = '🌙';
        localStorage.setItem('siteTheme', 'light');
    }
};

if (themeButton) {
    themeButton.addEventListener('click', toggleTheme);
}
