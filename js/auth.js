
/* =========================================
   ENTRANCE EXAM PREPARATION SYSTEM
   STUDENT AUTHENTICATION SCRIPT
   File: js/auth.js
========================================= */

// 1. Get logged-in student information
function getCurrentStudent() {

    const studentData = localStorage.getItem("currentStudent");

    if (studentData === null) {
        return null;
    }

    try {
        return JSON.parse(studentData);
    } catch (error) {
        console.error("Error reading student information:", error);
        return null;
    }
}

// 2. Check whether student is logged in
function checkStudentLogin() {

    const student = getCurrentStudent();

    if (!student) {
        
        window.location.href = "login.html";
        return false;
    }

    return true;
}

// 3. Logout student
function logoutStudent() {

    const confirmation = confirm("Are you sure you want to logout?");

    if (confirmation) {
        localStorage.removeItem("currentStudent");
        window.location.href = "login.html";
    }
}

// 4. Display student name
function displayStudentName(elementId) {

    const student = getCurrentStudent();
    const element = document.getElementById(elementId);

    if (student && element) {
        element.textContent =
            student.fullName ||
            student.name ||
            "Student";
    }
}

// 5. Display student email
function displayStudentEmail(elementId) {

    const student = getCurrentStudent();
    const element = document.getElementById(elementId);

    if (student && element) {
        element.textContent = student.email || "";
    }
}

// 6. Display student stream
function displayStudentStream(elementId) {

    const student = getCurrentStudent();
    const element = document.getElementById(elementId);

    if (student && element) {
        element.textContent = student.stream || "Not specified";
    }
}

// 7. Protect student pages
checkStudentLogin();
