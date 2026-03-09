document.addEventListener("DOMContentLoaded", function () {
    // Mobile menu toggle
    const menuBtn = document.getElementById("mobile-menu");
    const nav = document.querySelector(".navbar");

    menuBtn.onclick = () => {
        menuBtn.classList.toggle("active");
        nav.classList.toggle("active");
        document.body.classList.toggle("menu-open");
    };

    // Sticky header
    const header = document.querySelector(".site--header");

    window.addEventListener("scroll", () => {
        header.classList.toggle("sticky", window.scrollY > 100);
    });

    // Mobile submenu toggle

    const submenuItems = document.querySelectorAll(".has-submenu");

    submenuItems.forEach((item) => {
        item.addEventListener("click", function (e) {
            if (window.innerWidth <= 767) {
                const rect = item.getBoundingClientRect();

                if (e.clientX - rect.left > rect.width - 35) {
                    e.preventDefault();
                    e.stopPropagation();

                    // close same level menus
                    const siblings = item.parentElement.querySelectorAll(
                        ":scope > .has-submenu",
                    );

                    siblings.forEach((other) => {
                        if (other !== item) {
                            other.classList.remove("open");
                        }
                    });

                    // toggle current
                    item.classList.toggle("open");
                }
            }
        });
    });
});
