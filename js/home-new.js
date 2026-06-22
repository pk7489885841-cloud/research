// Home page filter chips — body-type filtering for vehicle cards
(function () {
    const filterBar = document.getElementById('filterBar');
    if (!filterBar) return;

    const chips = filterBar.querySelectorAll('.fr-chip');
    const cards = document.querySelectorAll('.fr-card[data-body]');

    chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
            chips.forEach(function (c) { c.classList.remove('is-active'); });
            chip.classList.add('is-active');

            const body = chip.getAttribute('data-body');
            cards.forEach(function (card) {
                if (body === 'all') {
                    card.style.display = '';
                } else if (body === 'ev') {
                    const model = card.querySelector('.name-model');
                    const name = model ? model.textContent.toLowerCase() : '';
                    card.style.display = (name.includes('mach-e') || name.includes('lightning') || name.includes('hybrid') || name.includes('e-transit')) ? '' : 'none';
                } else {
                    card.style.display = card.getAttribute('data-body') === body ? '' : 'none';
                }
            });
        });
    });
})();
