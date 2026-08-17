// ==========================
// Typing Animation
// ==========================

const texts = [
    "Aspiring Software Developer",
    "Java Developer",
    "DSA Enthusiast",
    "SpringBoot Learner"
];

let textIndex = 0;
let charIndex = 0;

function typeEffect() {

    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    const currentText = texts[textIndex];

    typingElement.textContent =
        currentText.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentText.length) {

        setTimeout(() => {

            charIndex = 0;
            textIndex++;

            if (textIndex === texts.length) {
                textIndex = 0;
            }

            typeEffect();

        }, 1500);

    } else {

        setTimeout(typeEffect, 100);

    }
}

typeEffect();


// ==========================
// Scroll Reveal Animation
// ==========================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

document.querySelectorAll(".hidden").forEach((el) => {
    observer.observe(el);
});


// ==========================
// Current Year
// ==========================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// ==========================
// Dark Mode
// ==========================

const themeBtn = document.getElementById("themeToggle");

if(themeBtn){

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if(document.body.classList.contains("dark-mode")){
            themeBtn.innerHTML = "☀️";
        }else{
            themeBtn.innerHTML = "🌙";
        }

    });

}


// ==========================
// Back To Top Button
// ==========================

window.addEventListener("scroll", () => {

    const topBtn = document.getElementById("topBtn");

    if (!topBtn) return;

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

function topFunction() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ==========================
// Contact Form
// ==========================

const form = document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank you for contacting me!");

        form.reset();

    });

}
// Real Visitor Counter using CountAPI

fetch("https://api.countapi.xyz/hit/khushi-portfolio/views")
  .then(res => res.json())
  .then(data => {
      document.getElementById("counter").innerText = data.value;
  })
  .catch(err => {
      console.log("Counter Error:", err);
  });