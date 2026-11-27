// =============================
// MOBILE NAVIGATION
// =============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    menuToggle.textContent = navLinks.classList.contains("show")
        ? "✕"
        : "☰";
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
    });
});


// =============================
// DARK / LIGHT MODE
// =============================

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light");
}

function updateThemeIcon() {
    themeToggle.textContent =
        document.body.classList.contains("light") ? "🌙" : "☀️";
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const theme = document.body.classList.contains("light")
        ? "light"
        : "dark";

    localStorage.setItem("portfolioTheme", theme);

    updateThemeIcon();
});


// =============================
// TYPING ANIMATION
// =============================

const typingElement = document.getElementById("typing");

const words = [
    "Computer Science Student",
    "Frontend Developer",
    "Creative Programmer",
    "AI Enthusiast"
];

let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function typingAnimation() {

    // Reduced motion support
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        typingElement.textContent = words[0];
        return;
    }

    const currentWord = words[wordIndex];

    if (isDeleting) {
        letterIndex--;
    } else {
        letterIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, letterIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && letterIndex === currentWord.length) {
        speed = 1500;
        isDeleting = true;
    }

    else if (isDeleting && letterIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500;
    }

    setTimeout(typingAnimation, speed);
}

typingAnimation();


// =============================
// SCROLL REVEAL ANIMATION
// =============================

const revealElements = document.querySelectorAll(".reveal");

if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
) {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}

else {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });
        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}


// =============================
// SKILL BAR ANIMATION
// =============================

const skillBars = document.querySelectorAll(".fill");

const skillObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {

            if (entry.isIntersecting) {
                const bar = entry.target;
                bar.style.width = bar.dataset.width;

                observer.unobserve(bar);
            }

        });
    },
    {
        threshold: 0.3
    }
);

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});


// =============================
// ACTIVE NAVIGATION
// =============================

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navItems.forEach(link => {
                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {
                        link.classList.add("active");
                    }
                });

            }
        });
    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);

sections.forEach(section => {
    sectionObserver.observe(section);
});


// =============================
// CONTACT FORM VALIDATION
// =============================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
        formStatus.textContent = "Please enter a valid name.";
        formStatus.style.color = "#ff6b6b";
        return;
    }

    if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email.";
        formStatus.style.color = "#ff6b6b";
        return;
    }

    if (message.length < 10) {
        formStatus.textContent =
            "Message must contain at least 10 characters.";

        formStatus.style.color = "#ff6b6b";
        return;
    }

    formStatus.textContent =
        "Form validated successfully! This is a demo; no email was sent.";

    formStatus.style.color = "#00d4ff";

    contactForm.reset();
});


// =============================
// FOOTER YEAR
// =============================

document.getElementById("year").textContent =
    new Date().getFullYear();