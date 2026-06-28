"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const loader = document.getElementById("loader");
    const themeBtn = document.getElementById("darkMode");
    const menuBtn = document.getElementById("menuBtn");
    const navMenu = document.querySelector(".nav-menu");
    const searchOpen = document.getElementById("searchOpen");
    const searchModal = document.getElementById("searchModal");
    const closeSearch = document.querySelector(".close-search");

    const savedTheme = localStorage.getItem("theme") || "light";
    body.classList.toggle("dark", savedTheme === "dark");
    if (themeBtn) themeBtn.className = savedTheme === "dark" ? "fas fa-sun" : "fas fa-moon";

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const isDark = body.classList.toggle("dark");
            localStorage.setItem("theme", isDark ? "dark" : "light");
            themeBtn.className = isDark ? "fas fa-sun" : "fas fa-moon";
        });
    }

    if (menuBtn && navMenu) {
        menuBtn.addEventListener("click", () => navMenu.classList.toggle("active"));
    }

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", e => {
            const target = document.querySelector(link.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
                if (navMenu) navMenu.classList.remove("active");
            }
        });
    });

    if (searchOpen && searchModal) {
        searchOpen.addEventListener("click", () => searchModal.style.display = "flex");
    }
    if (closeSearch && searchModal) {
        closeSearch.addEventListener("click", () => searchModal.style.display = "none");
    }
    window.addEventListener("click", (e) => {
        if (e.target === searchModal) searchModal.style.display = "none";
    });

    if (loader) {
        loader.style.display = "none";
    }
});