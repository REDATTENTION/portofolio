// Efek suara klik
const clickSound = document.getElementById("clickSound");
document.querySelectorAll("a, button").forEach(el => {
  el.addEventListener("click", () => clickSound.play());
});

// Scroll animation fade-in
const faders = document.querySelectorAll(".fade-in");

const appearOptions = {
  threshold: 0.2
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));

// Scroll to Projects on button click
document.getElementById("viewBtn").addEventListener("click", () => {
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
});
