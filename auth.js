// LOGIN FORM

const loginForm = document.getElementById("loginForm");
const loginStatus = document.getElementById("loginStatus");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        if (!email || !password) {
            showLoginMessage("Please fill in all fields.", "error");
            return;
        }

        if (password.length < 6) {
            showLoginMessage("Password must contain at least 6 characters.", "error");
            return;
        }

        showLoginMessage(
            "Demo login successful! Real account authentication is not connected yet.",
            "success"
        );

    });

}


// SHOW / HIDE PASSWORD

const togglePassword = document.getElementById("toggleLoginPassword");

if (togglePassword) {

    togglePassword.addEventListener("click", function () {

        const passwordInput = document.getElementById("loginPassword");
        const icon = togglePassword.querySelector("i");

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");

        } else {

            passwordInput.type = "password";
            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");

        }

    });

}


// LOGIN MESSAGE

function showLoginMessage(message, type) {

    if (!loginStatus) return;

    loginStatus.textContent = message;

    if (type === "success") {
        loginStatus.style.color = "#16834A";
        loginStatus.style.background = "#E9F8EF";
    } else {
        loginStatus.style.color = "#D93636";
        loginStatus.style.background = "#FFF0F0";
    }

    loginStatus.style.padding = "12px";
    loginStatus.style.marginTop = "15px";
    loginStatus.style.borderRadius = "8px";

}


// GOOGLE LOGIN DEMO

const googleLogin = document.getElementById("googleLogin");

if (googleLogin) {

    googleLogin.addEventListener("click", function () {

        showLoginMessage(
            "Google authentication will be available after backend integration.",
            "error"
        );

    });

}
// REGISTER FORM

const registerForm = document.getElementById("registerForm");
const registerStatus = document.getElementById("registerStatus");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const firstName = document.getElementById("firstName").value.trim();
        const lastName = document.getElementById("lastName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const terms = document.getElementById("terms");

        if (!firstName || !lastName || !email || !password || !confirmPassword) {
            showRegisterMessage("Please fill in all fields.", "error");
            return;
        }

        if (password.length < 8) {
            showRegisterMessage("Password must contain at least 8 characters.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showRegisterMessage("Passwords do not match.", "error");
            return;
        }

        if (!terms.checked) {
            showRegisterMessage("Please accept the Terms and Conditions.", "error");
            return;
        }

        showRegisterMessage(
            "Registration demo completed! Real account creation requires backend integration.",
            "success"
        );

    });

}


// REGISTER PASSWORD VISIBILITY

function setupPasswordToggle(buttonId, inputId) {

    const button = document.getElementById(buttonId);
    const input = document.getElementById(inputId);

    if (!button || !input) return;

    button.addEventListener("click", function () {

        const icon = button.querySelector("i");

        if (input.type === "password") {

            input.type = "text";
            icon.classList.replace("fa-eye", "fa-eye-slash");

        } else {

            input.type = "password";
            icon.classList.replace("fa-eye-slash", "fa-eye");

        }

    });

}

setupPasswordToggle("toggleRegisterPassword", "registerPassword");

setupPasswordToggle("toggleConfirmPassword", "confirmPassword");


// REGISTER STATUS

function showRegisterMessage(message, type) {

    if (!registerStatus) return;

    registerStatus.textContent = message;

    if (type === "success") {
        registerStatus.style.color = "#16834A";
        registerStatus.style.background = "#E9F8EF";
    } else {
        registerStatus.style.color = "#D93636";
        registerStatus.style.background = "#FFF0F0";
    }

    registerStatus.style.padding = "12px";
    registerStatus.style.marginTop = "15px";
    registerStatus.style.borderRadius = "8px";

}
// FORGOT PASSWORD FORM

const forgotPasswordForm = document.getElementById("forgotPasswordForm");
const recoveryStatus = document.getElementById("recoveryStatus");

if (forgotPasswordForm) {

    forgotPasswordForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("recoveryEmail").value.trim();

        if (!email) {
            showRecoveryMessage("Please enter your email address.", "error");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            showRecoveryMessage("Please enter a valid email address.", "error");
            return;
        }

        showRecoveryMessage(
            "Demo request received! No reset email was sent. Email recovery will work after backend integration.",
            "success"
        );

    });

}


// RECOVERY STATUS MESSAGE

function showRecoveryMessage(message, type) {

    if (!recoveryStatus) return;

    recoveryStatus.textContent = message;

    if (type === "success") {
        recoveryStatus.style.color = "#16834A";
        recoveryStatus.style.background = "#E9F8EF";
    } else {
        recoveryStatus.style.color = "#D93636";
        recoveryStatus.style.background = "#FFF0F0";
    }

    recoveryStatus.style.padding = "12px";
    recoveryStatus.style.marginTop = "15px";
    recoveryStatus.style.borderRadius = "8px";

}
