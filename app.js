function openResume() {
    const resumePath = 'data/Daniella-Akpoguma-Resume.pdf';
    
    // Open the resume in a new tab
    window.open(resumePath, '_blank');
}

// Projects slider: arrows move it one project at a time, filters pick by tech
(function () {
    const slider = document.querySelector('.proj-slider');
    if (!slider) return;

    const arrows = document.querySelector('.proj-arrows');
    const prev = document.querySelector('.proj-prev');
    const next = document.querySelector('.proj-next');
    const cards = Array.from(slider.querySelectorAll('.proj-list > li'));
    const filters = document.querySelectorAll('.proj-filters button');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

    function slide(direction) {
        const shown = cards.filter(card => !card.hidden);
        if (shown.length < 2) return;
        const step = shown[1].offsetLeft - shown[0].offsetLeft;
        slider.scrollBy({ left: direction * step, behavior: calm.matches ? 'auto' : 'smooth' });
    }

    function update() {
        const end = slider.scrollWidth - slider.clientWidth;
        prev.disabled = slider.scrollLeft <= 2;
        next.disabled = slider.scrollLeft >= end - 2;
        // no arrows needed when everything already fits
        arrows.style.visibility = end <= 2 ? 'hidden' : '';
    }

    filters.forEach(button => {
        button.addEventListener('click', () => {
            const tech = button.dataset.filter;
            filters.forEach(other => other.setAttribute('aria-pressed', other === button));
            cards.forEach(card => {
                card.hidden = tech !== '' && !card.dataset.tech.split(',').includes(tech);
            });
            slider.scrollLeft = 0;
            update();
        });
    });

    prev.addEventListener('click', () => slide(-1));
    next.addEventListener('click', () => slide(1));
    slider.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();
