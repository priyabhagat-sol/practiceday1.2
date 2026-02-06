// What are the differences between var, let, and const?
// ----------------------------------------------------------
var a =10;
var a= 20;
c= 30;
console.log(a,c);
// old methos hai ,and this is functions scope , and ishe hm re declear aur re assing bhi kr sakte hai
let b = 10;
// let a =20;  ye line me error denga because let keyword ki help se difine kiya gya veriable re assing nhi ho sakta  hai let ke sath
 b=30;
 console.log(b);
 
  const x =3.14; 
//    const me hm fix value ko lete hai ihme value chnage nhi kr sakte hai hm(can not change value) 
//  const x =20; 
//  na ishme hm re- declare kr sakte na re -assing
 a =30;
// ----------------------------------------------------------------------------------
//  What are JavaScript's primitive data types?

let nume = "priya"
// this is string double cout inside 
let age = 21; 
// this is number          
let isStudent = true; 
// this is boolean value ture ya false me hoti hai
let z;   
// undefined hai hm veraible define kr dete hai lekin value nhi dete hai              
let y = null; 
// null js janbhuchke rakhta hai         
let big = 12355666n;   
   
// bigInt hai ye kyunki  ishme bde bde  number lete hai aur last me n lgate hai calculate me use karte hai
let id = Symbol("id");

// symbol unic hota hai that,s sit done
// ------------------------------------------------------------------------------------------------
// What's the difference between null and undefined?
let e;
console.log(e);
// undefined isheliye bolte hai because hmne variable to defined ke diye but vaule nhi diye hn
let d =null;
console.log(d);
// jan buchh ke js rakhta hai empty
// -------------------------------------------------------------------------------------------------------
// How do you check the type of a variable?
typeof "Hello";   //  ishka type string hai 
typeof 10;        //  this is type of number
typeof true;      //  this is type of boolean
typeof undefined; // undefined
typeof null;      // object 




