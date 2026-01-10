console.log("comment page js")

//applying dark mood here
// let dark = document.getElementById("darkMood")
// dark.addEventListener("click", () => {

//     document.getElementById("body").classList.toggle("dark-mood")
// })
let pickName = localStorage.getItem("userName")
let userName = document.getElementById("user-name")

document.addEventListener("DOMContentLoaded", () => {

    userName.innerText = pickName

})

document.getElementById("post").placeholder = `what's on your mind? ${pickName}`


let post = document.getElementById("post")
post.addEventListener("click",()=>{
    document.getElementById("popup").style.display = "flex"
})

document.getElementById("close").addEventListener("click",()=>{
    document.getElementById("popup").style.display = "none"
})



let postButton = document.getElementById("post-button")
let postText = document.getElementById("post-text")

if(!postText.value){
    postButton.classList.add("errorHover")
}
    

postText.addEventListener("keyup",(event)=>{
    let postWriting = event.target.value

    if(postWriting){
        postButton.removeAttribute("disabled")
        postButton.classList.remove("errorHover")

        postButton.addEventListener("mouseenter",()=>{
        postButton.classList.add("successHover")
})
    }else{
        
        postButton.setAttribute("disabled",true)
        postButton.classList.add("errorHover")
        postButton.addEventListener("mouseenter",()=>{
        postButton.classList.remove("successHover")
})
    }
 
   
})

    










postButton.addEventListener("click",()=>{
    
    console.log("post button",postText)
})

// console.log(postButton)