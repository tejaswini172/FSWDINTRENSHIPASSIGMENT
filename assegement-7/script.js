document.getElementById("myForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("passwordError").innerText = "";
    document.getElementById("successMessage").innerText = "";

    let isValid = true;

    if(name === ""){
        document.getElementById("nameError").innerText = "Name is required";
        isValid = false;
    }

    if(email === ""){
        document.getElementById("emailError").innerText = "Email is required";
        isValid = false;
    }

    if(password.length < 6){
        document.getElementById("passwordError").innerText = "Password must be at least 6 characters";
        isValid = false;
    }

    if(isValid){
        document.getElementById("successMessage").innerText = "Form Submitted Successfully!";
    }

});