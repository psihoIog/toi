const form = document.getElementById('inquiry-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = form.elements['name'].value.trim();
    const phone = form.elements['phone'].value.trim();
    const message = form.elements['message'].value.trim();

    if (!name || !phone) {
        status.textContent = 'Аты және телефон нөмірі міндетті.';
        status.style.color = '#b33b3b';
        return;
    }

    status.textContent = 'Сіздің сұрауыңыз қабылданды. Біз сізбен хабарласамыз!';
    status.style.color = '#3a5f3b';
    form.reset();
});

const navToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

navToggle.addEventListener('click', () => {
    siteNav.classList.toggle('visible');
});
