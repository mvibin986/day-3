let a=prompt("enter your monthly income");
b=Number(a);
c=prompt("Rent:");
d=prompt("Groceries:");
e=prompt("Transport:");
x=Number(c);
y=Number(d);
z=Number(e);
t=x+y+z;
l=a-t;
p=(t/a)*100;
if(t<a){
    alert("monthly income: "+a +"\nRemaining amount: "+l+"\nPercentage: "+p+"%" +"\nMessage: You are within budget");
}else{
    alert("You are over spending");
}