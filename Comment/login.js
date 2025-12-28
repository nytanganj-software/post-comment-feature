

document.getElementById("login-button").addEventListener("click",()=>{
    console.log("work for click")
    loginAccess()

})

document.addEventListener("keyup",(event)=>{
    if(event.key === "Enter"){
        loginAccess()
    }

})



function loginAccess (){
      const inputEmail = document.getElementById("input-email")
    const emailValue = inputEmail.value

    const inputPassword = document.getElementById("input-password")
    const passwordValue = inputPassword.value

    if(emailValue === "omor@gmail.com" && passwordValue === "123456"){
        window.location.href = "comment-page.html"
    }else{
        if(emailValue){
            if(emailValue != "omor@gmail.com"){
                console.log("email not matched!")
                return;
            }
        }else{
            console.log("please write your email here!")
            return;
        }

        if(passwordValue){
            if(passwordValue != "123456"){
                console.log("password not matched!")
                return
            }
        }else{
            console.log("enter your password!")
            return
        }
         
    }
    if(emailValue === "raihan@gmail.com" && passwordValue === "456789"){
        window.location.href = "comment-page.html"

    }

   console.log(emailValue,passwordValue)
}









