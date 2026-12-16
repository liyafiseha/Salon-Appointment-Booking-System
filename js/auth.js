// CREATE DEFAULT STAFF AND ADMIN ACCOUNTS
let users = JSON.parse(localStorage.getItem("users")) || [];

const defaultAccounts = [
    {
        name: "BeautyGlow Staff",
        email: "staff@gmail.com",
        phone: "0911111111",
        password: "staff123",
        role: "staff"
    },
    {
        name: "BeautyGlow Admin",
        email: "admin@gmail.com",
        phone: "0922222222",
        password: "admin123",
        role: "admin"
    }
];

defaultAccounts.forEach(account => {
    if (!users.some(user => user.email === account.email)) {
        users.push(account);
    }
});

localStorage.setItem("users", JSON.stringify(users));
// CUSTOMER REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        if (users.some(user => user.email === email)) {
            message.textContent = "This email is already registered!";
            return;
        }

        users.push({
            name, email, phone, password,
            role: "customer"
        });

        localStorage.setItem("users", JSON.stringify(users));
        message.textContent = "Registration successful! You can now login.";
        registerForm.reset();
    });
}

// USER LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("loginMessage");

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(function(item) {
            return item.email === email && item.password === password;
        });

        if (!user) {
            message.textContent = "Incorrect email or password!";
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify(user));

        if (user.role === "admin") {
            window.location.href = "admin-dashboard.html";
        } else if (user.role === "staff") {
            window.location.href = "staff-dashboard.html";
        } else {
            window.location.href = "customer-dashboard.html";
        }
    });
}