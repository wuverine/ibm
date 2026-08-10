let x = document.querySelectorAll('ul li')

x.forEach((item,index) => {
    if(index%2===0){
        console.log("odd",item.textContent);
        item.style.color="red"
    }
    else{
        console.log("even",item.textContent)
    }
});
