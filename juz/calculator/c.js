const num1=document.getElementById("num2")
const num2=document.getElementById("num1")
const btn1=document.getElementById("add")
const btn2=document.getElementById("sub")
const btn3=document.getElementById("div")
const btn4=document.getElementById("mul")
const res = document.getElementById("result")
function add()
{
    return res.textContent = Number(num1.value)+Number(num2.value)
}
function sub(){
    return res.textContent = Number(num1.value)-Number(num2.value)
}
function div(){
    return res.textContent = Number(num1.value)/Number(num2.value)
}
function mul(){
    return res.textContent = Number(num1.value)*Number(num2.value)
}
btn1.addEventListener("click",add)

