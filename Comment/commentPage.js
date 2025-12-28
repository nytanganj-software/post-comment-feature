console.log("comment page js")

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
