const prompt = require("prompt-sync")();
let x = 0 ;
let secret_number = Math.floor(Math.random()*100)

while(x!=1)
{
    let guess = Number(prompt("take your guess : "))
    if (guess<secret_number) console.log("lesser than secret number");
    else if (guess>secret_number) console.log("greater than secret number");
    else 
    {
        console.log("bingo you win! ");
        x=1;
    } 
}