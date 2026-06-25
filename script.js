// Elements
const container = document.getElementById("container");

const desktopRegisterBtn = document.getElementById("desktopRegisterBtn");
const desktopLoginBtn = document.getElementById("desktopLoginBtn");

const mobileRegisterBtn = document.getElementById("mobileRegisterBtn");
const mobileLoginBtn = document.getElementById("mobileLoginBtn");

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

const registerMessage = document.getElementById("registerMessage");
const loginMessage = document.getElementById("loginMessage");

// ---------------------
// Panel Switching
// ---------------------

function showRegister() {
    container.classList.add("active");

    if (mobileRegisterBtn) {
        mobileRegisterBtn.classList.add("active");
    }

    if (mobileLoginBtn) {
        mobileLoginBtn.classList.remove("active");
    }

    clearMessages();
}

function showLogin() {
    container.classList.remove("active");

    if (mobileLoginBtn) {
        mobileLoginBtn.classList.add("active");
    }

    if (mobileRegisterBtn) {
        mobileRegisterBtn.classList.remove("active");
    }

    clearMessages();
}

desktopRegisterBtn?.addEventListener("click", showRegister);
desktopLoginBtn?.addEventListener("click", showLogin);

mobileRegisterBtn?.addEventListener("click", showRegister);
mobileLoginBtn?.addEventListener("click", showLogin);

// ---------------------
// Password Toggle
// ---------------------

function togglePassword(inputId, icon) {

    const input = document.getElementById(inputId);

    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    }
}

// ---------------------
// Utility Functions
// ---------------------

function clearMessages() {
    registerMessage.textContent = "";
    loginMessage.textContent = "";
}

function showMessage(element, text, success = true) {

    element.textContent = text;

    if (success) {
        element.style.color = "#16a34a";
    } else {
        element.style.color = "#dc2626";
    }
}

function validateEmail(email) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);
}

function setLoading(button, text) {

    button.disabled = true;

    button.innerHTML =
        `<i class="fa-solid fa-spinner fa-spin"></i> ${text}`;
}

function resetButton(button, text) {

    button.disabled = false;
    button.textContent = text;
}

// ---------------------
// Register Form
// ---------------------

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    clearMessages();

    const name =
        document.getElementById("registerName").value.trim();

    const email =
        document.getElementById("registerEmail").value.trim();

    const password =
        document.getElementById("registerPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const registerBtn =
        document.getElementById("registerBtn");

    if (name.length < 3) {
        showMessage(
            registerMessage,
            "Name must contain at least 3 characters.",
            false
        );
        return;
    }

    if (!validateEmail(email)) {
        showMessage(
            registerMessage,
            "Please enter a valid email address.",
            false
        );
        return;
    }

    if (password.length < 6) {
        showMessage(
            registerMessage,
            "Password must be at least 6 characters.",
            false
        );
        return;
    }

    if (password !== confirmPassword) {
        showMessage(
            registerMessage,
            "Passwords do not match.",
            false
        );
        return;
    }

    setLoading(registerBtn, "Creating Account...");

    setTimeout(() => {

        const userData = {
            name: name,
            email: email,
            password: password
        };

        localStorage.setItem(
            "authflowUser",
            JSON.stringify(userData)
        );

        resetButton(registerBtn, "Create Account");

        showMessage(
            registerMessage,
            "Account created successfully."
        );

        registerForm.reset();

        setTimeout(() => {
            showLogin();
        }, 1200);

    }, 1500);
});

// ---------------------
// Login Form
// ---------------------

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    clearMessages();

    const email =
        document.getElementById("loginEmail").value.trim();

    const password =
        document.getElementById("loginPassword").value;

    const loginBtn =
        document.getElementById("loginBtn");

    const savedUser =
        JSON.parse(
            localStorage.getItem("authflowUser")
        );

    if (!savedUser) {

        showMessage(
            loginMessage,
            "No account found. Please sign up first.",
            false
        );

        return;
    }

    setLoading(loginBtn, "Signing In...");

    setTimeout(() => {

        if (
            email === savedUser.email &&
            password === savedUser.password
        ) {

            resetButton(loginBtn, "Sign In");

            showMessage(
                loginMessage,
                `Welcome back, ${savedUser.name}!`
            );

            loginForm.reset();

        } else {

            resetButton(loginBtn, "Sign In");

            showMessage(
                loginMessage,
                "Invalid email or password.",
                false
            );
        }

    }, 1200);
});

// ---------------------
// Forgot Password
// ---------------------

document
.getElementById("forgotPassword")
.addEventListener("click", function (event) {

    event.preventDefault();

    const savedUser =
        JSON.parse(
            localStorage.getItem("authflowUser")
        );

    if (!savedUser) {

        alert(
            "No registered account found."
        );

        return;
    }

    alert(
        `Demo Password Hint:\n\n${savedUser.password}`
    );
});

// ---------------------
// Social Buttons
// ---------------------

const socialButtons =
document.querySelectorAll(".social-btn");

socialButtons.forEach(button => {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        const provider =
            this.dataset.provider;

        alert(
            `${provider} login will be added in future updates.`
        );
    });
});