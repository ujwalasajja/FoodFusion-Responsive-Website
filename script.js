
/* =================================
   1. SELECT THEME BUTTON
================================= */

const themeToggle = document.getElementById("themeToggle");

/* =================================
   2. LOAD SAVED THEME
================================= */

const savedTheme = localStorage.getItem("campus-theme");

if (savedTheme === "dark" || savedTheme === "light") {

    document.documentElement.setAttribute(
        "data-theme",
        savedTheme
    );

} else {

    document.documentElement.setAttribute(
        "data-theme",
        "light"
    );
}

/* =================================
   3. UPDATE BUTTON APPEARANCE
================================= */

function updateThemeButton(theme) {

    if (theme === "dark") {

        themeToggle.textContent = "☀️ Light Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

        themeToggle.setAttribute(
            "aria-pressed",
            "true"
        );

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

        themeToggle.setAttribute(
            "aria-pressed",
            "false"
        );
    }
}

/* =================================
   4. APPLY INITIAL THEME
================================= */

updateThemeButton(
    document.documentElement.getAttribute("data-theme")
);

/* =================================
   5. THEME TOGGLE FUNCTIONALITY
================================= */

themeToggle.addEventListener("click", function() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute(
        "data-theme",
        newTheme
    );

    /* Save selected theme */

    localStorage.setItem("campus-theme", newTheme);

    /* Update button */

    updateThemeButton(newTheme);

});
