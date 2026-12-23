// Disable all browser alert and confirm popups across the entire system
window.alert = function () {};
window.confirm = function () { return true; };

// Highlight active navigation link
document.addEventListener("DOMContentLoaded", function () {
    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-links a, .sidebar a");

    navLinks.forEach(function (link) {
        const linkHref = link.getAttribute("href");
        if (linkHref && linkHref === currentFile) {
            link.classList.add("active-page");
        }
    });
});
