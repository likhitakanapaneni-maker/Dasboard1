// REGISTER USER
function registerUser() {
    let name = document.getElementById("regName").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let pass = document.getElementById("regPass").value.trim();

    if (name === "" || email === "" || pass === "") {
        alert("All fields are required!");
        return false;
    }

    let user = {
        name: name,
        email: email,
        password: pass
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");
    window.location.href = "login.html";
    return false;
}


// LOGIN USER
function loginUser() {
    let email = document.getElementById("logEmail").value.trim();
    let pass = document.getElementById("logPass").value.trim();

    let storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
        alert("No user found! Register first.");
        return false;
    }

    if (email === storedUser.email && pass === storedUser.password) {
        localStorage.setItem("loggedUser", storedUser.name);
        window.location.href = "dashboard.html";
    } else {
        alert("Incorrect email or password!");
    }

    return false;
}


// LOAD USER ON HOME/DASHBOARD
function loadUser() {
    let name = localStorage.getItem("loggedUser");

    if (!name) {
        window.location.href = "login.html";
        return;
    }

    document.getElementById("usernameDisplay").innerText = name;
}


// LOGOUT
function logoutUser() {
    localStorage.removeItem("loggedUser");
    window.location.href = "login.html";
}
