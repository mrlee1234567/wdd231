const burger = document.querySelector('#hamburger');
const pics = burger.querySelector('img');
const nav = document.querySelector('#main-nav');



export function burgerActivation() {
    burger.addEventListener('click', () => {

        const isOpen = burger.classList.toggle('show');

        burger.setAttribute('aria-expanded', isOpen);
        if (isOpen) {
            pics.setAttribute('src','images/close.svg')
        } else {
            pics.setAttribute('src', 'images/menu.svg')

        };

        nav.classList.toggle('show');
    });

    return burger;
};