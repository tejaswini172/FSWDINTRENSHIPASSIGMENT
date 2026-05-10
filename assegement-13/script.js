let passwordInput = document.getElementById("password");

passwordInput.addEventListener("input", function(){

    let password = passwordInput.value;

    let strengthText = document.getElementById("strength");

    if(password.length < 5){
        strengthText.innerText = "Weak Password";
        strengthText.style.color = "red";
    }
    else if(password.length < 8){
        strengthText.innerText = "Medium Password";
        strengthText.style.color = "orange";
    }
    else{
        strengthText.innerText = "Strong Password";
        strengthText.style.color = "green";
    }

});

document.getElementById("signupForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("passwordError").innerText = "";
    document.getElementById("success").innerText = "";

    let valid = true;

    if(name === ""){
        document.getElementById("nameError").innerText =
        "Name is required";
        valid = false;
    }

    if(email === ""){
        document.getElementById("emailError").innerText =
        "Email is required";
        valid = false;
    }

    if(password === ""){
        document.getElementById("passwordError").innerText =
        "Password is required";
        valid = false;
    }

    if(valid){
        document.getElementById("success").innerText =
        "Signup Successful!";
    }

});