function toggleForm() {
    document.getElementById('loginForm').classList.toggle('hidden');
    document.getElementById('signupForm').classList.toggle('hidden');
}

function signup() {
    const user = document.getElementById('regUser').value;
    const pass = document.getElementById('regPass').value;

    if (user && pass) {
        localStorage.setItem(user, pass);
        alert("Registration Successful!");
        toggleForm();
    } else {
        alert("Please fill all fields");
    }
}

function login() {
    const user = document.getElementById('loginUser').value;
    const pass = document.getElementById('loginPass').value;
    const storedPass = localStorage.getItem(user);

    if (storedPass === pass) {
        alert("Login Successful!");
    } else {
        alert("Invalid Username or Password");
    }
}