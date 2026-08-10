function vow(s)
{
    let x = s.split("");
    for(let i = 0 ; i < x.length ; i++)
    {
        if(["a","e","i","o","u"].includes(x[i]))  
        {
            console.log(x[i]);
        }
    }
}

const prompt = require("prompt-sync")();
let s = String(prompt("enter string : "));

vow(s);