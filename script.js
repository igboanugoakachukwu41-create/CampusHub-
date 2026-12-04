
/* =========================
   1. MOBILE NAVIGATION
========================= */

const ham = document.querySelector('.ham');
const nav = document.querySelector('.nav');

ham.addEventListener('click', () => {

    nav.classList.toggle('active');

    const isOpen = nav.classList.contains('active');

    ham.textContent = isOpen ? '✕' : '☰';

    ham.setAttribute('aria-expanded', isOpen);

    ham.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation' : 'Open navigation'
    );

});


// Close navigation when a link is clicked

const navLinks = document.querySelectorAll('.nav a');

navLinks.forEach(link => {

    link.addEventListener('click', () => {

        nav.classList.remove('active');

        ham.textContent = '☰';

        ham.setAttribute('aria-expanded', 'false');

        ham.setAttribute('aria-label', 'Open navigation');

    });

});


// Close navigation with Escape key

document.addEventListener('keydown', event => {

    if (event.key === 'Escape') {

        nav.classList.remove('active');

        ham.textContent = '☰';

        ham.setAttribute('aria-expanded', 'false');

    }

});


/* =========================
   2. SEARCH FUNCTIONALITY
========================= */

const searchInput = document.querySelector('#search-input');

const searchableItems = document.querySelectorAll('.searchable');

const feedback = document.querySelector('#search-feedback');

searchInput.addEventListener('input', () => {

    const searchValue = searchInput.value.toLowerCase().trim();

    let visibleItems = 0;

    searchableItems.forEach(item => {

        const content = (
            item.textContent + ' ' +
            item.dataset.search
        ).toLowerCase();

        const matches = content.includes(searchValue);

        item.classList.toggle('hidden', !matches);

        if (matches) {
            visibleItems++;
        }

    });


    if (searchValue === '') {

        feedback.textContent = '';

    } else if (visibleItems === 0) {

        feedback.textContent = 'No matching resources found.';

    } else {

        feedback.textContent =
            visibleItems + ' matching result(s) found.';

    }

});


/* =========================
   3. AUTOMATIC COPYRIGHT YEAR
========================= */

const year = document.querySelector('#year');

year.textContent = new Date().getFullYear();
