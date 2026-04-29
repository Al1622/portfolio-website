// Typing animation
const textArray = [
    "I build modern websites.",
    "I create responsive designs.",
    "I write clean front-end code.",
    "Future Frontend Developer."
];

let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
    const typing = document.getElementById("typing");

    if (!typing) return;

    if (index >= textArray.length) {
        index = 0;
    }

    currentText = textArray[index];

    if (!isDeleting) {
        typing.textContent = currentText.substring(0, charIndex);
        charIndex++;
    } else {
        typing.textContent = currentText.substring(0, charIndex);
        charIndex--;
    }

    if (!isDeleting && charIndex > currentText.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1300);
        return;
    }

    if (isDeleting && charIndex < 0) {
        isDeleting = false;
        index++;
        charIndex = 0;
    }

    setTimeout(typeEffect, isDeleting ? 45 : 90);
}

// Contact form
function sendMessage(event) {
    event.preventDefault();

    document.getElementById("message").innerHTML =
        "Thanks! Your message has been received.";

    event.target.reset();
}

// Scroll animation
const sections = document.querySelectorAll(".section");

function showSections() {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
}

window.addEventListener("scroll", showSections);

window.onload = function () {
    typeEffect();
    showSections();
};