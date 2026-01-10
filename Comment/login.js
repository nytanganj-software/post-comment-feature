

document.getElementById("login-button").addEventListener("click", () => {
    console.log("work for click")
    loginAccess()

})

document.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        loginAccess()
    }

})



function loginAccess() {
    const inputEmail = document.getElementById("input-email")
    const emailValue = inputEmail.value

    const inputPassword = document.getElementById("input-password")
    const passwordValue = inputPassword.value


    const inputName = document.getElementById("user-name")
    const nameValue = inputName.value

    let nameError = document.getElementById("name-error")
    let emailError = document.getElementById("email-error")
    let passwordError = document.getElementById("password-error")

    if (nameValue) {
        localStorage.setItem("userName", nameValue)

    }




    if (!nameValue) {
        nameError.innerText = "please provide your name!"
        return
    } else {
        nameError.innerText = ""
    }

    if (emailValue === "omor@gmail.com" && passwordValue === "123456" || emailValue === "sumon@gmail.com" && passwordValue === "456789") {
        console.log(emailValue)
        emailError.innerText = ""
        window.location.href = "comment-page.html"
    } else {
        if (emailValue) {
            if (emailValue !== "omor@gmail.com" && emailValue !== "sumon@gmail.com") {
                console.log(emailValue)
                emailError.innerText = "email not matched!"
                return;
            } else {
                emailError.innerText = ""
            }
        } else {
            emailError.innerText = "please write your email here!"
            return;
        }

        if (passwordValue) {
            if (passwordValue !== "123456" && passwordValue !== "456789") {
                passwordError.innerText = "password not matched!"
                return
            }
        } else {
            passwordError.innerText = "enter your password!"
            return
        }

    }



    console.log(emailValue, passwordValue)
}