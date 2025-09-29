let z=0;
let b=prompt("q1: what is 100+10?\n1. 123\n2. 110\n3. 115");
switch(b){
    case "1":
        z--;
        break;
    case "2":
        z++;
        break;
    case "3":
        z--;
        break;
}
let c=prompt("q2: what is 2+2?\n1. 4\n2. 2\n3. 3");
switch(c){
    case "1":
        z++;
        break;
    case "2":
        z--;
        break;
    case "3":
        z--;
        break;
}
let d=prompt("q3: what is 10+10?\n1. 15\n2. 20\n3. 30");
switch(d){
    case "1":
        z--;
        break;
    case "2":
        z++;
        break;
    case "3":
        z--;
        break;
}
alert("total score  :" +z+"/3");