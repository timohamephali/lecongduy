// The initial theme is set by the inline script in <head>, before first paint.
(() => {
    const root = document.documentElement;
    const switcher = document.getElementById('theme-switcher');

    const updateLabel = () => {
        const next = root.classList.contains('dark') ? 'light' : 'dark';
        switcher.setAttribute('aria-label', `Switch to ${next} theme`);
        switcher.title = `Switch to ${next} theme`;
    };

    switcher.addEventListener('click', () => {
        const isDark = root.classList.toggle('dark');
        try {
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        } catch (e) {
            // Storage can be blocked; the theme still changes for this page.
        }
        updateLabel();
    });

    updateLabel();
})();
