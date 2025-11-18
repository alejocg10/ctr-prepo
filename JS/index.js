const marcas = document.querySelector('.brands__list');
const btnPrev = document.querySelector('.brands__button--prev');
const btnNext = document.querySelector('.brands__button--next');

btnNext.addEventListener('click', () => {
    marcas.scrollBy({ left: 300, behavior: 'smooth' });
});

btnPrev.addEventListener('click', () => {
    marcas.scrollBy({ left: -300, behavior: 'smooth' });
});
