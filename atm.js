let a=prompt("enter your pin code");
let z=1000;

if(a==="1234"){
    let b=confirm("1-withdraw\n2-deposit\n3-cheak balance");
    c=prompt("enter your option");
    
    if(c==="1"){
      let d=prompt("enter the amount");
      if(d<=z){
        z=z-d;
        alert("your withdraw is success\nthe balance is" +z);
      }else{
        alert("insufficient balance");
      }
    }else if(c==="2"){
        let d=prompt("enter the amount");
        f=Number(d);
        z=z+f;
        alert("deposit is success \n the balance is" +z);
    }else if(c==="3"){
        alert("your balance is" +z);
    }else{
        alert("invalid choice");
    }

}else{
    alert("inccorrect password");
}
