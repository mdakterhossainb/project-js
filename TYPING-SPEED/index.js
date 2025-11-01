// document.addEventListener("DOMContentLoaded", () => {
//     const query = [
//         " Lorem ipsum, dolor sit amet",
//         "consectetur adipisicing elit. Omnis, mollitia? Impedit inventore, hic",
//         "consequatur soluta numquam quia perspiciatis sint dignissimos, totam error in! Odit totam dignissimos magnam",
//         "nam voluptas aperiam? Expedita, mollitia quis!",
//         "nam voluptas aperiam? Expedita, mollitia quis! dolor sit amet",
//         "nam voluptas aperiam? Expedita, mollitia quis!, dolor sit amet",
//     ];

//     const codedisplay = document.querySelector(".code");
//     const inputbox = document.querySelector(".inputbox");
//     const startbtn = document.querySelector(".startbtn");
//     const result = document.querySelector(".result");
//     let currentquery;
//     startbtn.addEventListener("click", starttest);
//     function starttest() {
//         const randomindex = Math.floor(Math.random() * query.length);
//         currentquery = query[randomindex];
//         codedisplay.innerHTML = currentquery;
//     }
// });
// document.addEventListener("DOMContentLoaded", () => {
//     const query = ["bismillah", "allah", "muhammad", "subhanalla", "allahu akbar", "arrahman"];
//     const code = document.querySelector(".code");
//     const inputbox = document.querySelector(".inputbox");
//     const startbtn = document.querySelector(".startbtn");
//     const result = document.querySelector(".result");
//     startbtn.addEventListener(
//         "click",

//         function start() {
//             const randomindex = Math.floor(Math.random() * query.length);
//             currentquery = query[randomindex];
//             code.innerHTML = currentquery;
//         }
//     );
// });
document.addEventListener("DOMContentLoaded", () => {
    const query = [
        "akter",
        "sssssssss",
        "aaaaa",
        "zzzzzzz",
        "wwww",
        "dd",
        "fffffff",
        "akter",
        "akter",
        "akter",
        "akter",
        "hhhhhhh",
        "gggggggg",
        "akter",
        "akter",
        "akter",
        "jamal",
    ];

    const code = document.querySelector(".code");
    const inputbox = document.querySelector(".inputbox");
    const startbtn = document.querySelector(".startbtn");
    const result = document.querySelector(".result");
    startbtn.addEventListener("click", function sint(params) {
        const random = Math.floor(Math.random() * query.length);
        const currentquery = query[random];
        code.innerHTML = currentquery;
    });
});
