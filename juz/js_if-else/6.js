const prompt = require("prompt-sync")();
let yr = Number(prompt("enter year : "));

if(yr%4==0 && yr%100!=0) console.log("leap year");
else if(yr%400==0) console.log("leap year");
else console.log("not a leap year");