const params = new URLSearchParams(window.location.search);
let currentLang = params.get('lang') === 'fa' ? 'fa' : 'en';

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'fa' : 'en';
    updateLanguage();
}

function updateLanguage() {
    const elements = document.querySelectorAll('[data-en][data-fa]');
    const langButton = document.getElementById('langText');
    const body = document.body;
    const isFa = currentLang === 'fa';

    document.documentElement.lang = currentLang;
    document.documentElement.dir = isFa ? 'rtl' : 'ltr';
    body.classList.toggle('rtl', isFa);

    document.title = isFa
        ? 'محسن رضایی - مهندس ارشد بک‌اند و تیم‌لید فنی'
        : 'Mohsen Rezaei - Senior Backend Engineer & Tech Lead';

    elements.forEach(element => {
        element.textContent = element.getAttribute(isFa ? 'data-fa' : 'data-en');
    });

    if (langButton) {
        langButton.textContent = isFa ? 'English' : 'فارسی';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateLanguage();
});
