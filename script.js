/*====================================
    SKILLS ANIMATION
=====================================*/

window.addEventListener("load", function () {

    const bars = document.querySelectorAll(".progress");
    const counters = document.querySelectorAll(".counter");

    if (bars.length > 0) {

        bars.forEach(function (bar, index) {

            const target = parseInt(bar.dataset.width);
            const counter = counters[index];

            let current = 0;

            setTimeout(function () {

                const timer = setInterval(function () {

                    if (current >= target) {

                        clearInterval(timer);

                    } else {

                        current++;

                        bar.style.width = current + "%";

                        if(counter){
                            counter.textContent = current;
                        }

                    }

                }, 20);

            }, index * 500);

        });

    }


    /*====================================
            ARTWORK SLIDER
    =====================================*/

    const slides = document.querySelector(".slides");
    const images = document.querySelectorAll(".slides img");
    const prev = document.querySelector(".prev");
    const next = document.querySelector(".next");

    if (slides && images.length > 0) {

        let index = 0;

        function showSlide() {

            slides.style.transform =
                "translateX(-" + (index * 100) + "%)";

        }

        next.addEventListener("click", function () {

            index++;

            if (index >= images.length) {

                index = 0;

            }

            showSlide();

        });

        prev.addEventListener("click", function () {

            index--;

            if (index < 0) {

                index = images.length - 1;

            }

            showSlide();

        });

    }

});/*=========================
        SLIDER
==========================*/

const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");

const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

if(slides){

let current = 0;

function slide(){

    slides.style.transform =
    "translateX(-"+ current * 100 +"%)";

}

next.onclick=function(){

    current++;

    if(current>=images.length){

        current=0;

    }

    slide();

}

prev.onclick=function(){

    current--;

    if(current<0){

        current=images.length-1;

    }

    slide();

}

}