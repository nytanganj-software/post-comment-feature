// console.log("Dom",document)

// let headTags = document.getElementsByTagName("h1")
// console.log(headTags)

// for (let head of headTags){
//     head.style.color = "teal",
//     head.style.backgroundColor = "tomato",
//     head.style.border = "2px solid green"
//     head.style.margin = "10px"
//     head.style.padding = "20px"
//     head.style.textAlign = "center",
//     head.style.borderRadius = "10px"
//     head.innerText = "new text from js"
// }





console.log(document.getElementById("textHeading").getAttribute("title")  )

let passField = document.getElementById("passwordField")

function input(){
    console.log(passField.value)  

}

function textChange(){
    let head =   document.getElementById("textHeading")
    head.innerText = "controled by js",
    head.style.background = "green",
    head.style.textAlign = "center",
    head.style.padding = "20px"
    head.style.color = "white"

}