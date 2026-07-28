const prompt = require("prompt-sync")();
var age = Number(prompt("enter age : "));

if(age>18) console.log("adult");
else console.log("minor");