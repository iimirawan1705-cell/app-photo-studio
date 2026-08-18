document.addEventListener('DOMContentLoaded', function () {
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    if (navToggle && mainNav) {
        navToggle.addEventListener('click', function () {
            mainNav.classList.toggle('open');
        });
        mainNav.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') {
                mainNav.classList.remove('open');
            }
        });
    }

    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('[data-category]');
    if (filterBtns.length) {
        filterBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                filterBtns.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                galleryItems.forEach(function (item) {
                    const cat = item.getAttribute('data-category');
                    const show = filter === 'all' || cat === filter;
                    item.style.display = show ? '' : 'none';
                });
            });
        });
    }
});