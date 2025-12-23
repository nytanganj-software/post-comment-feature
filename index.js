// variable

// vary + able
// boolean
// operators

// jodi omor saheber age 20 hoy ba tar boro hoy tahole take biye debo nahole na

// let age_of_omor = 20;

// let salary = "20k"

// if(age_of_omor >= 20){
//     if(salary >= "50k"){
//         console.log("omor dour daw tomar biye hobe")
//         console.log("biyer jonno ready how")
//     }
// }else{
//     console.log("tomar biye hobena")
// }

// omor saheb apnake punishment deya holo apni mathe 5 bar douraben

// let complete_run = 10

// for (let start = 1; start <= 5; start++){
//     console.log("total run: ",start)

//     let omorer_elements = ["water pot","jursey","dori"]
//     let omorer_elements_information = {
//         color : "yellow",
//         hadle : true
//     }

//     if(complete_run >= 10){
//         console.log("good boy, ebar dori naw")

//         console.log(`omorer dorir information: dorir color: ${omorer_elements_information.color} handle ache kina: ${omorer_elements_information.hadle}`)


//         for(let laf = 1; laf <= 100; laf++){
//             console.log(`good boy howar por omor ${omorer_elements[2]} nilo, laf er time: ${laf}`)
//         }
    
//     }else{
//         console.log("omor bad boy")
//     }
// }

//intialization condition increment/decrement

// for(){

// }



// Problem Statement:

// Let xyz denote the 3-digit integer whose digits are x, y, z from left to right. 316 = 3 1 6
// Given a 3-digit integer abc none of whose digits is 0, find abc + bca + cab.

// Sample input: 123
// Sample output: 666


let user_given_number = prompt("please give a number: ")

let c = user_given_number % 10 ; // number = 369 = 9
    user_given_number = parseInt( user_given_number / 10 ); // 36
let b = user_given_number % 10 ; // 6
    user_given_number = parseInt( user_given_number / 10) ; // 3
let a = user_given_number % 10 ; // 3

let abc = a * 10 ; // 30
    abc = (abc + b) * 10 // 360
    abc = abc + c
let bca = b * 10 ; // 60
    bca = (bca + c) * 10 // 
    bca = bca + a;
let cab = c * 10 ; // 90
    cab = (cab + a) * 10 // 930
    cab = cab + b;
let final_result = abc + bca + cab
console.log(final_result)







