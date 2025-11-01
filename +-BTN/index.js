const counterelements = document.querySelector(".counter");
const plusbtn = document.querySelector(".plusbtn");
const minusbtn = document.querySelector(".minusbtn");
let counter = 0;
function updatee(params) {
    counter = counter + params;
    counterelements.innerHTML = counter;
    if (counter >= 11) {
        plusbtn.setAttribute("disabled", true);
    } else {
        plusbtn.removeAttribute("disabled", false);
    }
    if (counter <= 0) {
        minusbtn.setAttribute("disabled", true);
    } else {
        minusbtn.removeAttribute("disabled", false);
    }
}
plusbtn.addEventListener("click", function name(params) {
    updatee(1);
});
minusbtn.addEventListener("click", function name(params) {
    updatee(-1);
});
