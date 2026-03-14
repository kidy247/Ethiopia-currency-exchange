const rates = {
ETB:1,
USD:0.018,
EUR:0.016,
GBP:0.014
};

function ConvertCurrency(){

let amount = document.getElementById("amount").value;
let from = document.getElementById("fromCurrency").value;
let to = document.getElementById("toCurrency").value;

let amountInETB = amount / rates[from];
let converted = amountInETB * rates[to];

document.getElementById("result").innerHTML =
amount + " " + from + " = " + converted.toFixed(2) + " " + to;







}




















