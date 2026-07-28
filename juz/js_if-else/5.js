const prompt = require("prompt-sync")();
let age = Number(prompt("enter ur age : "));

if(age<12) console.log("ticket price is 5 ");
else if(age<18) console.log("ticket price is 10 ");
else if(age<60) console.log("ticket price is 20 ");
else console.log("ticket price is 15 ");