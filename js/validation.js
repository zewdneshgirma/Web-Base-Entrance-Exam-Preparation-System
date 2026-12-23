
/* =====================================================
   ENTRANCE EXAM PREPARATION SYSTEM
   FORM VALIDATION SCRIPT
   File: js/validation.js
===================================================== */


/* =====================================================
   1. SHOW ERROR MESSAGE
===================================================== */

function showError(input, message) {

    const formGroup = input.closest(".form-group");

    if (!formGroup) {
        return;
    }

    let error = formGroup.querySelector(".validation-error");

    if (!error) {

        error = document.createElement("small");

        error.className = "validation-error";

        error.style.color = "red";

        error.style.display = "block";

        error.style.marginTop = "5px";

        formGroup.appendChild(error);
    }

    error.textContent = message;

    input.style.borderColor = "red";
}


/* =====================================================
   2. CLEAR ERROR MESSAGE
===================================================== */

function clearError(input) {

    const formGroup = input.closest(".form-group");

    if (!formGroup) {
        return;
    }

    const error = formGroup.querySelector(".validation-error");

    if (error) {
        error.remove();
    }

    input.style.borderColor = "#D5DCE8";
}


/* =====================================================
   3. VALIDATE FULL NAME
===================================================== */

function validateFullName(input) {

    const value = input.value.trim();

    if (value === "") {

        showError(input, "Full name is required.");

        return false;
    }

    if (value.length < 3) {

        showError(input, "Name must contain at least 3 characters.");

        return false;
    }

    clearError(input);

    return true;
}


/* =====================================================
   4. VALIDATE EMAIL
===================================================== */

function validateEmail(input) {

    const value = input.value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {

        showError(input, "Email address is required.");

        return false;
    }

    if (!emailPattern.test(value)) {

        showError(input, "Please enter a valid email address.");

        return false;
    }

    clearError(input);

    return true;
}


/* =====================================================
   5. VALIDATE PASSWORD
===================================================== */

function validatePassword(input) {

    const value = input.value;

    if (value === "") {

        showError(input, "Password is required.");

        return false;
    }

    if (value.length < 6) {

        showError(input, "Password must contain at least 6 characters.");

        return false;
    }

    clearError(input);

    return true;
}


/* =====================================================
   6. VALIDATE CONFIRM PASSWORD
===================================================== */

function validateConfirmPassword(password, confirmPassword) {

    if (confirmPassword.value === "") {

        showError(
            confirmPassword,
            "Please confirm your password."
        );

        return false;
    }

    if (password.value !== confirmPassword.value) {

        showError(
            confirmPassword,
            "Passwords do not match."
        );

        return false;
    }

    clearError(confirmPassword);

    return true;
}


/* =====================================================
   7. VALIDATE PHONE NUMBER
===================================================== */

function validatePhone(input) {

    const value = input.value.trim();

    const phonePattern = /^[0-9+\-\s]{9,15}$/;

    if (value === "") {

        showError(input, "Phone number is required.");

        return false;
    }

    if (!phonePattern.test(value)) {

        showError(input, "Please enter a valid phone number.");

        return false;
    }

    clearError(input);

    return true;
}


/* =====================================================
   8. VALIDATE REQUIRED SELECT
===================================================== */

function validateSelect(input) {

    if (input.value === "") {

        showError(input, "Please select an option.");

        return false;
    }

    clearError(input);

    return true;
}


/* =====================================================
   9. CHECK INPUTS WHEN USER LEAVES A FIELD
===================================================== */

document.addEventListener("DOMContentLoaded", function() {

    const inputs = document.querySelectorAll(
        "input, select"
    );

    inputs.forEach(function(input) {

        input.addEventListener("blur", function() {

            if (input.value.trim() === "" && !input.required) {
                return;
            }

            switch (input.id) {

                case "fullName":
                    validateFullName(input);
                    break;

                case "email":
                    validateEmail(input);
                    break;

                case "password":
                    validatePassword(input);
                    break;

                case "confirmPassword":

                    const password =
                        document.getElementById("password");

                    if (password) {
                        validateConfirmPassword(
                            password,
                            input
                        );
                    }

                    break;

                case "phone":
                    validatePhone(input);
                    break;

                case "stream":
                    validateSelect(input);
                    break;

            }

        });

        input.addEventListener("input", function() {

            clearError(input);

        });

    });

});


/* =====================================================
   10. FORM VALIDATION SCRIPT COMPLETED
===================================================== */

console.log(
    "Entrance Exam Preparation System: Validation loaded."
);
