console.log("Hello world")
let a="Riya"
let b=1
console.log(a+b)
console.log(typeof a,typeof b,typeof(a+b))

const obj={
     name:"Riya",
     RollNo:10,
     address:"oodlabari"

}// const objcet creation 
obj['title']="saha"
console.log(obj)

age=prompt("enter youe age:")
if (age>=10 && age<=20){
    document.writeln("your age belong in this range")
}
else{
   document.writeln("you are not belong in this range")
}

function add(){
   let sum=2+5+6;
   return sum;
}
document.writeln(add())
document.getElementById("demo").innerHTML=` <div id="demo" style="color:white;background-color: black;height: 100px; width: 100px;">Hello</div>`




   