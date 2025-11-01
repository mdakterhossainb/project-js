const slideshowElements = document.querySelectorAll(".element");
let countelements = 1;
setInterval(() => {
    countelements++;
    let currentElement = document.querySelector(".current");
    currentElement.classList.remove("current");
    if (countelements > slideshowElements.length) {
        slideshowElements[0].classList.add("current");
        countelements = 1;
    } else {
        currentElement.nextElementSibling.classList.add("current");
    }
}, 2000);
