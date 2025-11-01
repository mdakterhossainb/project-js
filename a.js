// const timerdisplay = document.querySelector(".timer");
// const start = document.querySelector(".start");
// const stop = document.querySelector(".stop");

// function starttimer(timer) {
//     const timerinterval = setInterval(() => {
//         const minute = parseInt(timer / 60, 10);
//         const second = parseInt(timer % 60, 10);
//         timerdisplay.innerHTML = `${minute}:${second}`;
//         if (--timer < 0) {
//             clearInterval(timerinterval);
//             timerdisplay.innerHTML = "breath out";
//         }
//     }, 1000);
// }

// start.addEventListener("click", () => {
//     const timeleft = 90;
//     starttimer(timeleft);
// });
// stop.addEventListener("click", () => {
//     starttimer();
// });
