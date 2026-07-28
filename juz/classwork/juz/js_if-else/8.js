function greet()
{
    const hour = new Date().getHours();

    if (hour < 12 ) console.log("gm");
    else if (hour <18) console.log("ge");
    else console.log("gn");
}

greet();