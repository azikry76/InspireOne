// ============================
// HEADER SCROLL EFFECT
// ============================
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 60);
});


// ============================
// MOBILE MENU TOGGLE
// ============================
const toggle = document.getElementById("menuToggle");
const nav = document.querySelector("nav");

if (toggle) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}


// ============================
// SCROLL ANIMATION
// ============================
const fadeElements = document.querySelectorAll(".fade-up");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});


fadeElements.forEach((el) => observer.observe(el));
