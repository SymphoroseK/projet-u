const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("lien");
const navLinks = document.querySelectorAll(".liens a");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("show");
  menuBtn.textContent = nav.classList.contains("show") ? "×" : "☰";
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
    menuBtn.textContent = "☰";
  });
});
