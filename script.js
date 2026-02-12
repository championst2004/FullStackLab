const form = document.getElementById("signupForm");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");
const successMessage = document.getElementById("successMessage");

function showError(input, message) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector(".error");
    error.textContent = message;
}

function clearError(input) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector(".error");
    error.textContent = "";
}

function validateEmail(emailValue) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(emailValue);
}

function validatePassword(passwordValue) {
    // Minimum 8 chars, 1 uppercase, 1 lowercase, 1 number
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return regex.test(passwordValue);
}

form.addEventListener("submit", function(e) {
    e.preventDefault();
    let isValid = true;

    // Full name validation
    if (fullname.value.trim() === "") {
        showError(fullname, "Full name is required");
        isValid = false;
    } else {
        clearError(fullname);
    }

    // Email validation
    if (email.value.trim() === "") {
        showError(email, "Email is required");
        isValid = false;
    } else if (!validateEmail(email.value.trim())) {
        showError(email, "Invalid email format");
        isValid = false;
    } else {
        clearError(email);
    }

    // Password validation
    if (password.value === "") {
        showError(password, "Password is required");
        isValid = false;
    } else if (!validatePassword(password.value)) {
        showError(password, 
            "Password must be 8+ chars, include uppercase, lowercase & number");
        isValid = false;
    } else {
        clearError(password);
    }

    // Confirm password
    if (confirmPassword.value === "") {
        showError(confirmPassword, "Please confirm your password");
        isValid = false;
    } else if (confirmPassword.value !== password.value) {
        showError(confirmPassword, "Passwords do not match");
        isValid = false;
    } else {
        clearError(confirmPassword);
    }

    // Terms checkbox
    if (!terms.checked) {
        showError(terms, "You must agree to the terms");
        isValid = false;
    } else {
        clearError(terms);
    }

    if (isValid) {
        successMessage.textContent = "Signup successful!";
        form.reset();
    }
});
