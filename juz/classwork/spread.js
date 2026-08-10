function inf(...num)
{
    return num.reduce((total,num) => total+num,0)
}

console.log(inf(1,2,3,4,5))