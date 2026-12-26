// Opens .zoom links in a full-screen viewer. Without JavaScript they open the image itself.
(() => {
    const links = document.querySelectorAll('a.zoom');
    if (!links.length || typeof HTMLDialogElement === 'undefined') return;

    const viewer = document.createElement('dialog');
    viewer.className = 'viewer';
    viewer.setAttribute('aria-label', 'Image viewer');
    viewer.innerHTML = `
        <div class="viewer-controls">
            <button type="button" data-action="zoom">Actual size</button>
            <button type="button" data-action="close">Close</button>
        </div>
        <div class="viewer-scroll" tabindex="0"><img alt=""></div>`;
    document.body.appendChild(viewer);

    const scroller = viewer.querySelector('.viewer-scroll');
    const image = viewer.querySelector('img');
    const zoomButton = viewer.querySelector('[data-action="zoom"]');

    const setZoom = (zoomed) => {
        viewer.classList.toggle('is-zoomed', zoomed);
        zoomButton.textContent = zoomed ? 'Fit to screen' : 'Actual size';
    };

    links.forEach((link) => {
        link.addEventListener('click', (event) => {
            // Leave "open in new tab" shortcuts alone
            if (event.metaKey || event.ctrlKey || event.shiftKey) return;
            event.preventDefault();
            image.src = link.href;
            image.alt = link.querySelector('img').alt;
            setZoom(false);
            viewer.showModal();
            scroller.scrollTo(0, 0);
            document.body.classList.add('viewer-open');
        });
    });

    zoomButton.addEventListener('click', () => setZoom(!viewer.classList.contains('is-zoomed')));
    image.addEventListener('click', () => setZoom(!viewer.classList.contains('is-zoomed')));
    viewer.querySelector('[data-action="close"]').addEventListener('click', () => viewer.close());
    scroller.addEventListener('click', (event) => {
        if (event.target === scroller) viewer.close();
    });
    // Also fires when Escape closes the dialog
    viewer.addEventListener('close', () => {
        document.body.classList.remove('viewer-open');
        image.removeAttribute('src');
    });
})();
