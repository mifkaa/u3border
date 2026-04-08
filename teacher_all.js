
const header = document.querySelector('header');
const headerBurger = document.querySelector('header .burger');
const headerMenuBurger = document.querySelector('header .menuBurger');
const headerMenuBurgerA = document.querySelectorAll('header .menuBurger');

headerBurger.addEventListener('click', () => {
    headerBurger.classList.toggle("open");
    headerMenuBurger.classList.toggle("open");
    body.classList.toggle("noScroll");
})

headerMenuBurgerA.forEach(element => {
    element.addEventListener('click', () => {
        headerBurger.classList.toggle("open");
        headerMenuBurger.classList.toggle("open");
        body.classList.toggle("noScroll");
    })
});

window.addEventListener('resize', function () {
    if (window.innerWidth >= 1280) {
        if (headerBurger.classList.contains("open")) {

            headerBurger.classList.remove("open");
            headerMenuBurger.classList.remove("open");
            body.classList.remove("noScroll");
        }
    }
});