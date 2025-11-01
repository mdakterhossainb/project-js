let timeleft;
let timerinterval;
let isrunning = false;
const timerdisplay = document.querySelector(".timer");
const start = document.querySelector(".start");
const stop = document.querySelector(".stop");
function starttimer(timer) {
    timerinterval = setInterval(() => {
        const minute = parseInt(timer / 60, 10);
        const second = parseInt(timer % 60, 10);

        const displayminute = minute < 10 ? "0" + minute : minute;
        const displaysecond = second < 10 ? "0" + second : second;
        timerdisplay.innerHTML = `${displayminute}:${displaysecond}`;
        if (--timer < 0) {
            clearInterval(timerinterval);
            timerdisplay.innerHTML = "breath out";
            setTimeout(() => {
                timerdisplay.innerHTML = "breath in";
                starttimer(timeleft);
            }, 2000);
        }
    }, 1000);
}
const stoptimer = () => {
    clearInterval(timerinterval);
    timerdisplay.innerHTML = "breath in";
    isrunning = false;
};
start.addEventListener("click", function name(params) {
    if (!isrunning) {
        timeleft = 5;
        starttimer(timeleft);
        isrunning = true;
    }
});
stop.addEventListener("click", function name(params) {
    stoptimer();
    isrunning = false;
});
