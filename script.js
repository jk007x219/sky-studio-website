window.onload = () => { document.body.style.opacity = "1"; };

window.addEventListener("scroll", () => {
    document.getElementById("nav").classList.toggle("scrolled", window.scrollY > 50);
});

const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(el => io.observe(el));