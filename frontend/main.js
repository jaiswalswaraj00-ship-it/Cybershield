/* ===== CyberShild common JS ===== */

// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => menu.classList.toggle("open"));
}

// Scroll reveal animation
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("show"));
}

// Count-up numbers (data-count)
document.querySelectorAll("[data-count]").forEach((el) => {
  const target = +el.dataset.count;
  const steps = 40;
  let i = 0;
  const t = setInterval(() => {
    i++;
    el.textContent = Math.round((target * i) / steps);
    if (i >= steps) clearInterval(t);
  }, 30);
});
