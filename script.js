
// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}


// ===============================
// LOGIN MODAL
// ===============================

const loginModal = document.getElementById("loginModal");
const openLogin = document.getElementById("openLogin");
const closeLogin = document.getElementById("closeLogin");

function openLoginModal() {
    loginModal.classList.add("active");
}

function closeLoginModal() {
    loginModal.classList.remove("active");
}

closeLogin.addEventListener("click", closeLoginModal);

loginModal.addEventListener("click", (event) => {
    if (event.target === loginModal) {
        closeLoginModal();
    }
});


// ===============================
// LOGIN AND REGISTER ELEMENTS
// ===============================

const authForm = document.getElementById("authForm");
const authTitle = document.getElementById("authTitle");
const authName = document.getElementById("authName");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const authSubmit = document.getElementById("authSubmit");
const switchAuth = document.getElementById("switchAuth");
const switchText = document.getElementById("switchText");

let isRegister = false;


// ===============================
// SWITCH LOGIN / REGISTER
// ===============================

switchAuth.addEventListener("click", () => {

    isRegister = !isRegister;

    authTitle.textContent = isRegister
        ? "REGISTER"
        : "LOGIN";

    authSubmit.textContent = isRegister
        ? "CREATE ACCOUNT"
        : "LOGIN";

    authName.hidden = !isRegister;
    authName.required = isRegister;

    switchText.textContent = isRegister
        ? "Already have an account?"
        : "Don't have an account?";

    switchAuth.textContent = isRegister
        ? "Login"
        : "Register";

    authForm.reset();

});


// ===============================
// GET USERS FROM LOCAL STORAGE
// ===============================

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem("gymUsers")) || [];
    } catch (error) {
        return [];
    }
}


// ===============================
// LOGIN AND REGISTER SYSTEM
// ===============================

authForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const email = authEmail.value.trim().toLowerCase();
    const password = authPassword.value;
    const users = getUsers();

    // REGISTER

    if (isRegister) {

        const name = authName.value.trim();

        if (!name) {
            alert("Please enter your name!");
            return;
        }

        const existingUser = users.find(
            user => user.email === email
        );

        if (existingUser) {
            alert("This email is already registered!");
            return;
        }

        const newUser = {
            name: name,
            email: email,
            password: password
        };

        users.push(newUser);

        localStorage.setItem(
            "gymUsers",
            JSON.stringify(users)
        );

        alert("Account created successfully! Please login.");

        // Return to Login

        isRegister = false;

        authTitle.textContent = "LOGIN";
        authSubmit.textContent = "LOGIN";

        authName.hidden = true;
        authName.required = false;

        switchText.textContent = "Don't have an account?";
        switchAuth.textContent = "Register";

        authForm.reset();

    }

    // LOGIN

    else {

        const user = users.find(
            user =>
                user.email === email &&
                user.password === password
        );

        if (user) {

            // Save Current User

            const currentUser = {
                name: user.name,
                email: user.email
            };

            localStorage.setItem(
                "currentGymUser",
                JSON.stringify(currentUser)
            );

            alert("Welcome " + user.name + " to IRON GYM!");

            closeLoginModal();

            authForm.reset();

            updateLoginButton();

        } else {

            alert("Invalid email or password!");

        }

    }

});


// ===============================
// UPDATE LOGIN BUTTON
// ===============================

function updateLoginButton() {

    let currentUser = null;

    try {
        currentUser = JSON.parse(
            localStorage.getItem("currentGymUser") || "null"
        );
    } catch (error) {
        currentUser = null;
    }

    if (currentUser) {

        // Show Username

        openLogin.textContent = currentUser.name;

        openLogin.classList.add("user-logged");

    } else {

        // Show Login

        openLogin.textContent = "Login";

        openLogin.classList.remove("user-logged");

    }

}


// ===============================
// LOGIN BUTTON CLICK
// ===============================

openLogin.addEventListener("click", () => {

    const currentUser = JSON.parse(
        localStorage.getItem("currentGymUser") || "null"
    );

    if (currentUser) {

        const confirmLogout = confirm(
            "Hello " + currentUser.name +
            "\nDo you want to logout?"
        );

        if (confirmLogout) {

            localStorage.removeItem("currentGymUser");

            alert("You have logged out successfully!");

            updateLoginButton();

        }

    } else {

        openLoginModal();

    }

});


// ===============================
// CHECK LOGIN WHEN PAGE LOADS
// ===============================

updateLoginButton();


// ===============================
// MEMBERSHIP PLANS
// ===============================

const planButtons = document.querySelectorAll(".plan-btn");

planButtons.forEach(button => {

    button.addEventListener("click", () => {

        const currentUser = localStorage.getItem("currentGymUser");

        if (!currentUser) {

            alert("Please login first!");

            openLoginModal();

            return;
        }

        const plan = button.dataset.plan;

        const confirmPlan = confirm(
            "Do you want to choose the " + plan + " plan?"
        );

        if (confirmPlan) {

            alert(
                "Congratulations! You selected the " +
                plan + " plan."
            );

        }

    });

});


// ===============================
// CONTACT FORM
// ===============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("contactName").value;

    alert(
        "Thank you " + name +
        "! Your message was received successfully."
    );

    contactForm.reset();

});


// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

