const result = document.querySelector(".result");
const calculatebmi = () => {
    const age = document.querySelector(".age").value;
    const weight = parseFloat(document.querySelector(".weight").value);
    const height = parseFloat(document.querySelector(".height").value) / 100;
    if (isNaN(age) || age <= 0) {
        result.innerHTML = "please enter a number";
        return;
    } else if (isNaN(weight) || weight <= 0 || isNaN(height === 0)) {
    }
};
  