const prompt = require("prompt-sync")();
let wt=Number(prompt("enter weight in kg: "));
let ht=Number(prompt("enter height in meters: "));

let bmi = wt/(ht*ht);

if(bmi<18.5) console.log("underweight");
else if(bmi<24.9) console.log("NORMAL weight");
if(bmi<29.9) console.log("overweight");
else console.log("aap mote hai");