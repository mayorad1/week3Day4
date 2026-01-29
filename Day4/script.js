const footer = document.querySelector('footer');
let clickCount = 0;

footer.addEventListener('click', function () {
    clickCount++;
    console.log(`click number ${clickCount}`);
});

const hamburger = document.querySelector('.navbar-toggler');
const navbarHeader = document.getElementById('navbarHeader');

hamburger.addEventListener('click', function () {
    navbarHeader.classList.toggle('collapse');
});

const cards = document.querySelectorAll('.card');
const firstCardText = cards[0].querySelector('.card-text');
const firstEditBtn = cards[0].querySelector('.btn-outline-secondary');

firstEditBtn.addEventListener('click', function () {
    firstCardText.style.color = 'red';
});

const secondCardText = cards[1].querySelector('.card-text');
const secondEditBtn = cards[1].querySelector('.btn-outline-secondary');

secondEditBtn.addEventListener('click', function () {
    if (secondCardText.style.color === 'green') {
        secondCardText.style.color = '';
    } else {
        secondCardText.style.color = 'green';
    }
});

const navbar = document.querySelector('.navbar');
const bootstrapLink = document.querySelector('link[href*="bootstrap"]');

navbar.addEventListener('dblclick', function () {
    bootstrapLink.disabled = !bootstrapLink.disabled;
});

const viewButtons = document.querySelectorAll('.btn-success');

viewButtons.forEach(btn => {
    btn.addEventListener('mouseenter', function () {
        const card = btn.closest('.card');
        const img = card.querySelector('img');
        const text = card.querySelector('.card-text');

        text.style.display = 'none';
        img.style.width = '20%';
    });

    btn.addEventListener('mouseleave', function () {
        const card = btn.closest('.card');
        const img = card.querySelector('img');
        const text = card.querySelector('.card-text');

        text.style.display = '';
        img.style.width = '';
    });
});

const rightArrow = document.querySelector('.btn-secondary.my-2'); // the one in jumbotron
const cardRow = document.querySelector('.album .row');

rightArrow.addEventListener('click', function () {
    const lastCardColumn = cardRow.lastElementChild;
    cardRow.insertBefore(lastCardColumn, cardRow.firstElementChild);
});

const leftArrow = document.querySelector('.btn-primary.my-2');

leftArrow.addEventListener('click', function (e) {
    e.preventDefault();
    const firstCardColumn = cardRow.firstElementChild;
    cardRow.appendChild(firstCardColumn);
});

const logo = document.querySelector('.navbar-brand');
logo.tabIndex = 0;

const mainContainer = document.querySelector('.album .container');

logo.addEventListener('keypress', function (e) {
    mainContainer.classList.remove('col-4', 'offset-md-4', 'offset-md-8');

    const key = e.key.toLowerCase();

    if (key === 'a') {
        mainContainer.classList.add('col-4');
    } else if (key === 'y') {
        mainContainer.classList.add('col-4', 'offset-md-4');
    } else if (key === 'p') {
        mainContainer.classList.add('col-4', 'offset-md-8');
    } else if (key === 'b') {
    }
});