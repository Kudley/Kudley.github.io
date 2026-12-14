
document.addEventListener("DOMContentLoaded", () => {

    /* ========================================
       MOBILE NAVIGATION
    ======================================== */

    const navToggle = document.querySelector(".nav-toggle");
    const navigation = document.querySelector(".main-navigation");

    if (navToggle && navigation) {

        function closeNavigation() {
            navigation.classList.remove("is-open");
            navToggle.setAttribute("aria-expanded", "false");
        }

        function toggleNavigation() {
            const isOpen =
                navToggle.getAttribute("aria-expanded") === "true";

            navToggle.setAttribute("aria-expanded", String(!isOpen));
            navigation.classList.toggle("is-open", !isOpen);
        }

        navToggle.addEventListener("click", toggleNavigation);

        navigation.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeNavigation);
        });

        document.addEventListener("click", (event) => {
            const clickedInside =
                navigation.contains(event.target) ||
                navToggle.contains(event.target);

            if (!clickedInside) {
                closeNavigation();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeNavigation();
                navToggle.focus();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 650) {
                closeNavigation();
            }
        });
    }
});
