function checkUser() {
    let u = document.getElementById("user").value;
    if (u == "sathyabama") {
        document.getElementById("msg").innerText = "Valid Username";
    } else {
        document.getElementById("msg").innerText = "Invalid Username";
    }
}
function checkPass() {
    let p = document.getElementById("pass").value;
    if (p == "1234") {
        document.getElementById("msg").innerText = "Valid Password";
    } else {
        document.getElementById("msg").innerText = "Invalid Password";
    }
}
function validate() {
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;
    let age = document.getElementById("age").value;
    let phone = document.getElementById("phone").value;
    let college = document.getElementById("college").value;

    if (u != "rishi" || p != "1234") {
        alert("Invalid Username or Password");
        return false;
    }
    if (age >= 30) {
        alert("Age should be below 30");
        return false;
    }
    if (phone.length != 10) {
        alert("Phone should be 10 digits");
        return false;
    }
    alert("Registered Successfully");
    return true;
}
