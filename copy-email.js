// The button stays hidden when the browser cannot copy; the mailto link always works.
(() => {
    const button = document.getElementById('copy-email');
    const status = document.getElementById('copy-status');
    if (!button || !navigator.clipboard) return;

    const label = button.textContent;
    let timer;
    button.hidden = false;

    const show = (message) => {
        button.textContent = message;
        status.textContent = message;
        clearTimeout(timer);
        timer = setTimeout(() => {
            button.textContent = label;
            status.textContent = '';
        }, 2000);
    };

    button.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(button.dataset.email);
            show('Email copied');
        } catch (e) {
            show('Could not copy');
        }
    });
})();
