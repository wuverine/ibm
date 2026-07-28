const prompt = require("prompt-sync")();
let num1 = Number(prompt("enter no 1"));
let num2 = Number(prompt("enter no 2"));

if(num1>num2)
{
    console.log("no1 is greater")
}
else{console.log("num2 is greater")}