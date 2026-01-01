
const scriptURL = 'https://script.google.com/macros/s/AKfycbxUWeHlAjDiHvaxTYxa3Z_1yS7NRZqkg57ufwoR9YRYfxP0ZLVg7nNYSTnGPs6RrN9V/exec'
const form = document.forms['submit-to-google-sheet']
const msg = document.getElementById("msg");

// Google Sheet Form Logic
if (form) {
    form.addEventListener('submit', e => {
        e.preventDefault()
        fetch(scriptURL, { method: 'POST', body: new FormData(form) })
            .then(response => {
                msg.innerHTML = "Message sent successfully";
                setTimeout(function () {
                    msg.innerHTML = "";
                }, 5000);
                form.reset();
            })
            .catch(error => console.error('Error!', error.message))
    })
}

// Side Menu Logic
// Side Menu Logic
var sidemenu = document.getElementById("sidemenu");
var menuIcon = document.querySelector(".menu-icon");
var closeIcon = document.querySelector(".close-icon");

// Toggle menu on hamburger click
if (menuIcon) {
    menuIcon.addEventListener("click", () => {
        sidemenu.classList.add("active");
    });
}

// Close menu on X click
if (closeIcon) {
    closeIcon.addEventListener("click", () => {
        sidemenu.classList.remove("active");
    });
}

function closemenu() {
    sidemenu.classList.remove("active");
}

// Auto-close menu when a link is clicked
var menuLinks = document.querySelectorAll(".nav-links li a");
menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
        closemenu();
    });
});

// Optional: Close menu when clicking outside (on the main content)
document.addEventListener("click", (e) => {
    if (!sidemenu.contains(e.target) && !menuIcon.contains(e.target) && sidemenu.classList.contains("active")) {
        closemenu();
    }
});

// Reveal Animation Logic
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);
reveal(); // Trigger on load

// Active Link Highlighting
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('.nav-links a');

window.onscroll = () => {
    // Trigger reveals
    reveal();

    // Active link logic
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                let target = document.querySelector('.nav-links a[href*=' + id + ']');
                if (target) target.classList.add('active');
            });
        }
    });
};

// Typing Animation
const textElement = document.querySelector(".typing-text");
const texts = ["Web Developer", "Software Engineer", "Problem Solver"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentText = texts[textIndex];

    if (isDeleting) {
        textElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        textElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentText.length) {
        // Finished typing current word, wait then delete
        isDeleting = true;
        setTimeout(type, 2000);
    } else if (isDeleting && charIndex === 0) {
        // Finished deleting, move to next word
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(type, 500);
    } else {
        // Typing speed
        const speed = isDeleting ? 100 : 200;
        setTimeout(type, speed);
    }
}

// Start typing on DOM Load
document.addEventListener('DOMContentLoaded', type);
