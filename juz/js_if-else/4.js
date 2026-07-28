const prompt = require("prompt-sync")();
let grade = Number(prompt("enter numerical grade : "));

switch(grade)
{
    case 10 :
        console.log("A");
        break;
    case 9 :
        console.log("B");
        break;
    case 8 :
        console.log("C");
        break;
    case 7 :
        console.log("siu");
        break;
}
