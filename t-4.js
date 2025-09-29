let a=prompt("Distance");
b=Number(a);
c=prompt("which type of transport you need");
switch(c){
    case "car":
        d=b*4;
        break;
    case "bike":
        d=b*3;
        break;
    case "train":
        d=b*5;
        break;
}
alert("Total fare: "+d);