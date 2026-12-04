// ======================================
// AGRISMART AI - MAIN JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    // Highlight the currently active sidebar page

    const currentPath = window.location.pathname;

    const menuItems = document.querySelectorAll(".menu-item");

    menuItems.forEach(function (item) {

        const itemPath = new URL(item.href).pathname;

        item.classList.remove("active");

        if (itemPath === currentPath) {
            item.classList.add("active");
        }

    });

});