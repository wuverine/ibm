const prompt = require("prompt-sync")();
let pamt = Number(prompt("enter purchase amount : "));

if(pamt>=100)
{
    console.log("20% discount/n final cost = ",pamt*0.8);
}
else if(pamt>=50)
{
    console.log("10% discount/n final cost = ",pamt*0.9);
}
else
{
    console.log("no discount/n final cost = ",pamt);
}