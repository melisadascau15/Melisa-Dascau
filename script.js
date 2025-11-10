document.addEventListener('DOMContentLoaded', function() {
    const langButton = document.getElementById('lang-btn');
    // Verifică ultima limbă salvată, altfel folosește 'ro'
    let currentLang = localStorage.getItem('lang') || 'ro'; 

    function updateContent(lang) {
        const roElements = document.querySelectorAll('.ro');
        const enElements = document.querySelectorAll('.en');

        if (lang === 'en') {
            roElements.forEach(el => el.style.display = 'none');
            enElements.forEach(el => el.style.display = 'inline'); 
            langButton.textContent = 'Switch to RO';
            document.documentElement.lang = 'en';
        } else {
            roElements.forEach(el => el.style.display = 'inline');
            enElements.forEach(el => el.style.display = 'none');
            langButton.textContent = 'Switch to EN';
            document.documentElement.lang = 'ro';
        }
    }

    function toggleLanguage() {
        // Schimbă limba și salvează noua limbă
        currentLang = (currentLang === 'ro') ? 'en' : 'ro';
        localStorage.setItem('lang', currentLang);
        updateContent(currentLang);
    }
    
    // Aplică limba salvată la încărcarea paginii (esențial pentru multi-pagină)
    updateContent(currentLang);

    // Atașează funcția la click-ul butonului
    langButton.addEventListener('click', toggleLanguage);
});