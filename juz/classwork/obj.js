const obj =
{
    a:"chanel" ,
    key : function()
    {
        const f = ()=>{
            console.log('${this.a}')
        }
    },
    key2 : function(){
        console.log("ji")
    }
}

console.log((this.a))
this.key2();