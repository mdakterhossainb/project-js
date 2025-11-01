function extracttext() {
    const fileinput = document.querySelector("#imginput");
    const output = document.querySelector(".output");
    const imagesfile = fileinput.files[0];
    if (!imagesfile) {
        output.innerHTML = "please select an images file";
        return;
    }
    Tesseract.recognize(imagesfile, "eng");
}
