let inputName;

document.getElementById("login-button").addEventListener("click",()=>{
    const inputValue = document.getElementById("input-field")
    inputName = inputValue.value

    if(inputName){
        let headingName = document.getElementById("haeding-name")
        headingName.innerText = inputName
        inputValue.value = ""
    }
    

})

document.getElementById("comment-button").addEventListener("click",()=>{
    const commentSection = document.getElementById("comment-section")
    let commentText = commentSection.value

    if(commentText){
        let newComment = document.createElement("p")
    newComment.classList.add("comment")
    newComment.innerText = commentText

    const commentContainer = document.getElementById("commets-container")
    commentContainer.appendChild(newComment)

    commentSection.value = ""
    }

    // console.log(newComment)
    // console.log(commentContainer )
})









