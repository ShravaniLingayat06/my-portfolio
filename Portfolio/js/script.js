
// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });


    // Close menu after clicking a navigation link

    const navigationItems = navLinks.querySelectorAll("a");

    navigationItems.forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", (event) => {

        const clickedInsideMenu =
            navLinks.contains(event.target);

        const clickedToggle =
            menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        }

    });


    // Close menu using Escape key

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        }

    });

}


// ==========================================
// 2. SCROLL REVEAL ANIMATIONS
// ==========================================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-text, .about-stats, " +
    ".stat-card, .skill-card, .project-card, " +
    ".timeline-item, .contact-box"
);

revealElements.forEach((element) => {

    element.classList.add("reveal");

});


const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach((element) => {

    revealObserver.observe(element);

});


// ==========================================
// 3. ACTIVE NAVIGATION ON SCROLL
// ==========================================

const pageSections = document.querySelectorAll(
    "main section[id]"
);

const navItems = document.querySelectorAll(
    ".nav-links a"
);


const sectionObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navItems.forEach((link) => {

                    link.classList.toggle(
                        "active-link",
                        link.getAttribute("href") === "#" + currentId
                    );

                });

            }

        });

    },

    {
        rootMargin: "-25% 0px -65% 0px"
    }

);


pageSections.forEach((section) => {

    sectionObserver.observe(section);

});


// ==========================================
// 4. CURRENT YEAR IN FOOTER
// ==========================================

const footerYear = document.querySelector(".footer p:last-child");

if (footerYear) {

    footerYear.textContent =
        `© ${new Date().getFullYear()} Shravani Lingayat. All Rights Reserved.`;

}


// ==========================================
// 5. IMAGE LOADING FALLBACK
// ==========================================

const portfolioImages = document.querySelectorAll(
    ".project-image img, .profile-glow img"
);

portfolioImages.forEach((img) => {

    img.addEventListener("error", () => {

        img.style.display = "none";

        console.warn(
            "Image could not be loaded:",
            img.getAttribute("src")
        );

    });

});


console.log("Shravani's Portfolio Loaded Successfully!");
