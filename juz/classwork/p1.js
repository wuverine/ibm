const prompt=require("prompt-sync")();
let s1 = String(prompt("enter string1"));
let s2 = String(prompt("enter string2"));

if(s1.length!=s2.length) console.log("not anagram");

let arr1 = s1.split("");
let arr2 = s2.split("");

let x = 0 ;

for(let i = 0 ; i < s1.length;i++)
{
    if(arr2.includes(arr1[i]))
    {
        let index = arr2.indexOf(arr1[i]);
        arr2[index]="*";
    }
    else x=1;break;
}
x==0?console.log("anagram yes"):console.log("anagram no")