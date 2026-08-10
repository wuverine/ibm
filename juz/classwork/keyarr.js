const arr1 = [1,2,[3,true,4],5,67,98,"x"]
const res=[]
function filat(arr)
{    
    for(let i of arr)
    {
        if(Array.isArray(i))
        {
            filat(i)
        }
        else
        {
            res.push(i)
        }
    }
}
filat(arr1)
console.log(res)
