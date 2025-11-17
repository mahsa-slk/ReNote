const logo = document.getElementById("site-logo");
const max = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--logo-max"));
const min = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--logo-min"));
const range = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--scroll-range"));

window.addEventListener("scroll", () => {
  const y = Math.min(window.scrollY, range);
  const s = y / range;
  logo.style.height = `${max - (max - min) * s}px`;
});

document.querySelectorAll(".hotspot").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.target);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});