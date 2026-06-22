// Gallery lightbox: unified mixed gallery index (data-gal-idx).
(function () {
    'use strict';

    var modal = document.getElementById('galleryModal');
    var carouselEl = document.getElementById('galleryModalCarousel');
    if (!modal || !carouselEl) return;

    var currentIdx = 0;

    function slides() {
        return Array.prototype.slice.call(
            carouselEl.querySelectorAll('.carousel-inner .carousel-item')
        );
    }

    function showSlide(idx) {
        var items = slides();
        if (!items.length) return;

        currentIdx = Math.max(0, Math.min(idx, items.length - 1));

        items.forEach(function (el) {
            el.classList.remove('active');
        });
        items[currentIdx].classList.add('active');
    }

    function step(delta) {
        var items = slides();
        if (!items.length) return;
        currentIdx = (currentIdx + delta + items.length) % items.length;
        showSlide(currentIdx);
    }

    document.querySelectorAll('[data-bs-target="#galleryModal"]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            modal.setAttribute('data-gal-idx', btn.getAttribute('data-gal-idx') || '0');
        });
    });

    modal.addEventListener('shown.bs.modal', function () {
        showSlide(parseInt(modal.getAttribute('data-gal-idx'), 10) || 0);
    });

    var prevBtn = carouselEl.querySelector('.carousel-control-prev');
    var nextBtn = carouselEl.querySelector('.carousel-control-next');

    if (prevBtn) {
        prevBtn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopImmediatePropagation();
            step(-1);
        }, true);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopImmediatePropagation();
            step(1);
        }, true);
    }
})();
