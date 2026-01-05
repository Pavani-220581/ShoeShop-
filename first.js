alert("javascript is sucessfully completed");
let walletBalance = 1000;
document.getElementById("balance").innerText = walletBalance;
function addMoney() {
    let amount = prompt("Enter amount to add:");

    amount = Number(amount);

    if (amount > 0) {
        walletBalance += amount;
        document.getElementById("balance").innerText = walletBalance;
        alert("Money added successfully!");
    } else {
        alert("Invalid amount");
    }
}
function pay() {
    let confirmPay = confirm("Do you want to pay for the shoe?");

    if (confirmPay) {
        let payAmount = prompt("enter the amount you have to pay");
        if (walletBalance >= payAmount) {
            walletBalance -= payAmount;
            document.getElementById("balance").innerText = walletBalance;
            document.getElementById("message").innerText = "Payment successful";
        } else {
            document.getElementById("message").innerText = "Insufficient balance ";
        }
    }
}
