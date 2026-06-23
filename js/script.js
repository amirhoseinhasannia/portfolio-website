// ========== HERO TYPEWRITER ==========
const heroSubtitle = document.querySelector(".subtitle");

const phrases = [
    "Software & Systems Explorer",
    "Python & Django Developer",
    "Linux & Git Enthusiast"
];

let phraseIndex = 0;
let letterIndex = 0;
let isDeleting = false;
let typingTimeout;

function typeWriter() {
    if (!heroSubtitle) return;

    const currentText = phrases[phraseIndex];

    heroSubtitle.innerHTML =
        currentText.substring(
            0,
            isDeleting ? letterIndex - 1 : letterIndex + 1
        ) + '<span class="cursor">|</span>';

    isDeleting ? letterIndex-- : letterIndex++;

    let speed = isDeleting ? 45 : 85;

    if (!isDeleting && letterIndex === currentText.length) {
        speed = 1500;
        isDeleting = true;
    }

    if (isDeleting && letterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 400;
    }

    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(typeWriter, speed);
}

typeWriter();


// ========== SCROLL REVEAL ==========
const revealElements = document.querySelectorAll("section, header");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add("revealed");
            obs.unobserve(entry.target);
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(el => {
        el.classList.add("reveal-init");
        observer.observe(el);
    });
} else {
    revealElements.forEach(el => el.classList.add("revealed"));
}


// ========== TOAST SYSTEM ==========
function showToast(message) {
    let container = document.getElementById("toast-container");

    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "toast";

    toast.innerHTML = `
        <span class="toast-icon">✓</span>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("show"));

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}


// ========== PROJECT CARDS 3D HOVER ==========
const cards = document.querySelectorAll(".project");

if (window.matchMedia("(hover: hover)").matches) {
    cards.forEach(card => {
        let rect;
        let ticking = false;

        card.addEventListener("mouseenter", () => {
            rect = card.getBoundingClientRect();
        });

        card.addEventListener("mousemove", (e) => {
            if (!rect || ticking) return;

            ticking = true;

            requestAnimationFrame(() => {
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const rotateX = (rect.height / 2 - y) / 20;
                const rotateY = (x - rect.width / 2) / 20;

                card.style.transform = `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-6px)
                `;

                ticking = false;
            });
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}
