// let a = 5
// let b = "2"

// ARTHIMATIC OPERATOR

// console.log("a + b = ",a+b)
// console.log("a - b = ",a-b)
// console.log("a * b = ",a*b)
// console.log("a / b = ",a/b)
// console.log("a % b = ",a*b)
 
// UNARY OPERATOR
//pre increment , decrement
// console.log("a = ",a , "b = ",b)
// console.log("a++ =", a++)   
// console.log(a)

// console.log("b-- = ", b--)
// console.log(b)

//post increment,decrement

// console.log("a-- =", a--)
// console.log(a)
// console.log("a++ =", b++)
// console.log(b)

console.log("5 kai upar power 4", 5**4) //625

// comparision opretor

// a==b; // equal to
// a===b// equal to & type
//  a!=b; // not equal to
//  a!==b; // not equal & type

//  console.log("a==b ",a==b); // false
//  console.log("a!=b", a!=b); // true

//  console.log("a===b =", a===b) // false



// console.log(cond1 && cond2);

// console.log(!(cond1 || cond2))

// conditional statement

// let name = prompt("enter your name");
// let rollno = prompt("enter your roll num",)

// if(rollno <= 10){
//     alert("you are succesfully pass you paper ")
     
//     let coursename = prompt("enter your course for marks")
//     if(coursename == physics){
//         alert("you are secured first position in physics")
//     }

// }
// else{
//     alert("you are fail")

// }


let marks1 = Number(prompt("enter your maths marks"))
let marks2 = Number(prompt("enter your physics marks"))
let marks3 = Number(prompt ("enter your english marks"))
let marks4 = Number(prompt("enter your chemistry marks"))

let totalmarks  = marks1 + marks2 + marks3 + marks4 
let persentage = (totalmarks/400)*100 

console.log(persentage)

if(persentage < 33){
    alert("you are fail")
}

if(persentage > 50 && persentage < 60){
    alert(
      "you are pass but you secured C GRADE "
    )
}

else if(persentage > 60 && persentage< 70){
    alert("good you secured B GRADE")
}

else if(persentage > 70 && persentage < 80){
    alert("VERY GOOD YOU SECURED A GRADE")
}

else if(persentage > 80 ){
    alert("EXCELENT YOU SECURED A+ GRADE ")
}
else{
    alert("you are fail")
}
 

