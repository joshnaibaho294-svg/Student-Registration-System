const registerForm = document.getElementById("registerForm");
const resetBtn = document.getElementById("resetBtn");
const successBox = document.getElementById("successBox");

const fullNameInput = document.getElementById("fullName");
const nimInput = document.getElementById("nim");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const majorInput = document.getElementById("major");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");
const agreeInput = document.getElementById("agree");

function showError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    erorEl.textContent = message;
    errorEl.classList.remove("hidden");
    if (inputEl && inputEl.type !== "checkbox") {
        inputEl.classList.add("border-red-500");
        inputEl.classList.remove("border-[#E5E4DF]");
    }
}

function clearError(inputEl, errorId) {
    const errorEl = document.getElementById(errorId);
    errorEl.textContent = "";
    errorEl.classList.add("hidden");
    if (inputEl && inputEl.type !== "checkbox") {
        inputEl.classList.remove("border-red-500");
        inputEl.classList.add("border-[#E5E4DF]");
    }
}

function validateName() {
    const val = fullNameInput.value.trim();
    const nameRegex = /^[a-zA-Z\s'.-]{3,}$/;
    if (!val) {
        showError(fullNameInput, "errorName", "Full name is required.");
        return false;
    }
    if (!nameRegex.test(val)) {
        showError(fullNameInput, "errorName", "Enter a valid name (min. 3 letters, no numbers).");
        return false;
    }
    clearError(fullNameInput, "errorName");
    return true;
}

function validateNim() {
    const val = nimInput.value.trim();
    const nimRegex = /^\d{7,10}$/;
    if (!val) {
        showError(nimInput, "errorNim", "NIM is required.");
        return false;
    }
    if (!nimRegex.test(val)) {
        showError(nimInput, "errorNim", "NIM must be 7 to 10 digits.");
        return false;
    }
    clearError(nimInput, "errorNim");
    return true;
}

function validatePhone() {
    const val = phoneInput.value.trim();
    const phoneRegex = /^(08|62)\d{8,12}$/;
    if (!val) {
        showError(phoneInput, "errorPhone", "Phone number is required.");
        return false;
    }
    if (!phoneRegex.test(val)) {
        showError(phoneInput, "errorPhone", "Start with 08 or 62 (10-14 digits).");
        return false;
    }
    clearError(phoneInput, "errorPhone");
    return true;
}

function validateEmail() {
    const val = emailInput.value.trim();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@unai\.edu$/;
    if (!val) {
        showError(emailInput, "errorEmail", "UNAI email is required.");
        return false;
    }
    if (!emailRegex.test(val)) {
        showError(emailInput, "errorEmail", "Must use a valid @unai.edu email address.");
        return false;
    }
    clearError(emailInput, "errorEmail");
    return true;
}

function validateMajor() {
    if (!majorInput.value) {
    showError(majorInput, "errorMajor", "Please select your major.");
        return false;
    }
    clearError(majorInput, "errorMajor");
    return true;
}

function validatePassword() {
    const val = passwordInput.value;
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!val) {
        showError(passwordInput, "errorPassword", "Password is required.");
        return false;
    }
    if (!passRegex.test(val)) {
        showError(passwordInput, "errorPassword", "Min. 8 chars with uppercase, lowercase, and a number.");
        return false;
    }
    clearError(passwordInput, "errorPassword");
    return true;
}

function validateConfirm() {
    const val = confirmInput.value;
    if (!val) {
        showError(confirmInput, "errorConfirm", "Please confirm your password.");
        return false;
    }
    if (val !== passwordInput.value) {
        showError(confirmInput, "errorConfirm", "Passwords do not match.");
        return false;
    }
    clearError(confirmInput, "errorConfirm");
    return true;
}

function validateAgree() {
    if (!agreeInput.checked) {
        showError(agreeInput, "errorAgree", "You must confirm that your data is accurate.");
        return false;
    }
    clearError(agreeInput, "errorAgree");
    return true;
}

fullNameInput.addEventListener("input", validateName);
nimInput.addEventListener("input", validateNim);
phoneInput.addEventListener("input", validatePhone);
emailInput.addEventListener("input", validateEmail);
majorInput.addEventListener("change", validateMajor);
passwordInput.addEventListener("input", () => {
    validatePassword();
    if (confirmInput.value) validateConfirm();
});
confirmInput.addEventListener("input", validateConfirm);
agreeInput.addEventListener("change", validateAgree);

registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const isNameValid = validateName();
    const isNimValid = validateNim();
    const isPhoneValid = validatePhone();
    const isEmailValid = validateEmail();
    const isMajorValid = validateMajor();
    const isPassValid = validatePassword();
    const isConfirmValid = validateConfirm();
    const isAgreeValid = validateAgree();

    if (
        isNameValid &&
        isNimValid &&
        isPhoneValid &&
        isEmailValid &&
        isMajorValid &&
        isPassValid &&
        isConfirmValid &&
        isAgreeValid
    ) {
        document.getElementById("summaryName").textContent = fullNameInput.value.trim();
        document.getElementById("summaryNim").textContent = "NIM: " + nimInput.value.trim();
        document.getElementById("summaryEmail").textContent = "Email: " + emailInput.value.trim();
        document.getElementById("summaryPhone").textContent = "Phone: " + phoneInput.value.trim();
        document.getElementById("summaryMajor").textContent = "Major: " + majorInput.value;

        successBox.classList.remove("hidden");
        registerForm.reset();
    }
});

resetBtn.addEventListener("click", function () {
    clearError(fullNameInput, "errorName");
    clearError(nimInput, "errorNim");
    clearError(phoneInput, "errorPhone");
    clearError(emailInput, "errorEmail");
    clearError(majorInput, "errorMajor");
    clearError(passwordInput, "errorPassword");
    clearError(confirmInput, "errorConfirm");
    clearError(agreeInput, "errorAgree");
    successBox.classList.add("hidden");
});