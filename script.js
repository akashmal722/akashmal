// ===== Mobile Menu Toggle =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll("#nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

// ===== Typing Effect =====
const typingText = document.getElementById("typing");
const words = ["an Mechanical Engineering Student", "Explorer & Creative ", "Curious & Passionate", "Innovator & Photographer"];
let wordIndex = 0, charIndex = 0, isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];
  typingText.textContent = currentWord.substring(0, charIndex);

  if (!isDeleting && charIndex++ === currentWord.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1000);
    return;
  }
  if (isDeleting && charIndex-- === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }
  setTimeout(typeEffect, isDeleting ? 60 : 120);
}
document.addEventListener("DOMContentLoaded", typeEffect);

// ===== Contact Form (demo only) =====
document.querySelector(".contact-form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Message sent! (This is a demo)");
});
