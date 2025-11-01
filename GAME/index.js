const form = document.querySelector("form");
const cardbody = document.querySelector(".card-body");
const guessingNumber = form.querySelector("#guessingNumber");
const checkbtn = form.querySelector("#check");
const resulttext = cardbody.querySelector("#result");
const remainingtext = cardbody.querySelector("#remaining");
form.addEventListener("submit", function name(event) {
    event.preventDefault();
    checkresult(guessingNumber.value);
});

function checkresult(guessingNumber) {
    console.log(guessingNumber);
    const randomnumber = getrandom(5);
    console.log(randomnumber);
}
function getrandom(limit) {
    return Math.floor(Math.random() * limit) + 20;
}
