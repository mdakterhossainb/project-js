const calculateTip = () => {
    const billamount = document.querySelector("#billamount").value;
    const percentage = document.querySelector("#percentage").value;
    if (isNaN(billamount) || isNaN(percentage)) {
        document.querySelector(".result").innerHTML = "<h1>write a valid number</h1>";
        return;
    }
    const discount = (billamount * percentage) / 100;
    //++++++++++ positive no work
    const total = billamount - discount;
    document.querySelector(".result").innerHTML = `
 <p>TIP AMOUNT : $ ${discount.toFixed(2)} </p>
   <p>total amount : $ ${total.toFixed(2)} </p>
  `;
};
