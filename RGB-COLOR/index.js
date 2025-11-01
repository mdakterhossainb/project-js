function rgbcolor(params) {
    const r = Math.floor(Math.random() * 255);
    const g = Math.floor(Math.random() * 255);
    const b = Math.floor(Math.random() * 255);
    return `rgb(${r},${g},${b})`;
}
function updatecolor(params) {
    const color = rgbcolor();
    const box = document.querySelector(".colorBox");
    const colorcode = document.querySelector(".colorcode");

    box.style.backgroundColor = color;
    colorcode.innerHTML = color;
}
const copycolorcode = () => {
    const colorcode = document.querySelector(".colorcode");
};
document.querySelector(".btn").addEventListener("click", function name(params) {
    copycolorcode();
});
updatecolor();
