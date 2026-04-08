console.log(window.innerWidth)
const body = document.querySelector('body');



window.addEventListener('load', function () {
    const preloader = document.querySelector('#preloader')
    preloader.classList.add('close');

    setTimeout(function () {
        body.classList.remove("noScroll");

        setTimeout(function () {
            preloader.style.display = 'none';
        }, 600);
    }, 500);

    // Время полной загрузки страницы
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    console.log(`Страница загружена за ${loadTime} мс`);
});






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









const partsPriceNuv = document.querySelectorAll('#price .nav .part');
const classesPrice = document.querySelectorAll('#price .classes');

partsPriceNuv.forEach(element => {
    element.addEventListener('click', () => {
        partsPriceNuv.forEach(el => {
            el.classList.remove("open");
        })
        element.classList.add("open");

        if (element.classList.contains("part1")) {
            classesPrice.forEach(cl => {
                cl.classList.remove("open");
                if (cl.classList.contains("classes1")) {
                    cl.classList.add("open");
                }
            })
        }

        else if (element.classList.contains("part2")) {
            classesPrice.forEach(cl => {
                cl.classList.remove("open");
                if (cl.classList.contains("classes2")) {
                    cl.classList.add("open");
                }
            })
        }

        else if (element.classList.contains("part3")) {
            classesPrice.forEach(cl => {
                cl.classList.remove("open");
                if (cl.classList.contains("classes3")) {
                    cl.classList.add("open");
                }
            })
        }

        else if (element.classList.contains("part4")) {
            classesPrice.forEach(cl => {
                cl.classList.remove("open");
                if (cl.classList.contains("classes4")) {
                    cl.classList.add("open");
                }
            })
        }
    })
});





const partsRentNuv = document.querySelectorAll('#rent .nav .part');
const classesRent = document.querySelectorAll('#rent .classes');

partsRentNuv.forEach(element => {
    element.addEventListener('click', () => {
        partsRentNuv.forEach(el => {
            el.classList.remove("open");
        })
        element.classList.add("open");

        if (element.classList.contains("part1")) {
            classesRent.forEach(cl => {
                cl.classList.remove("open");
                if (cl.classList.contains("dayRent")) {
                    cl.classList.add("open");
                }
            })
        }

        else if (element.classList.contains("part2")) {
            classesRent.forEach(cl => {
                cl.classList.remove("open");
                if (cl.classList.contains("nightRent")) {
                    cl.classList.add("open");
                }
            })
        }
    })
});





const partQuestions = document.querySelectorAll('#questions .part .boxQuestions .partQuestions');

partQuestions.forEach(element => {
    // const answer = element.querySelector('.answer');

    element.addEventListener('click', () => {
        element.classList.toggle("open")
    })
});



