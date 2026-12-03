const menuButton = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav-links");
const backdrop = document.querySelector(".menu-backdrop");
const mobile = window.matchMedia("(max-width: 760px)");
function setMenu(open) {
  open = open && mobile.matches;
  nav.classList.toggle("open", open);
  backdrop.classList.toggle("open", open);
  nav.inert = mobile.matches && !open;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Uždaryti meniu" : "Atidaryti meniu");
}
setMenu(false);
menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  if (mobile.matches) { menuButton.focus({preventScroll:true}); setMenu(false); }
}));
backdrop.addEventListener("click", () => { setMenu(false); menuButton.focus({preventScroll:true}); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuButton.focus(); }
});
mobile.addEventListener("change", () => setMenu(false));
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 },
      );
      document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));
      document.getElementById("year").textContent = new Date().getFullYear();
      document.getElementById("enquiry").addEventListener("submit", (e) => {
        e.preventDefault();
        const f = e.currentTarget;
        if (!f.reportValidity()) return;
        const name = f.elements.namedItem("name").value.trim(),
          email = f.elements.namedItem("email").value.trim(),
          service = f.elements.namedItem("interest").value,
          msg = f.elements.namedItem("message").value.trim();
        const subject = `Užklausa dėl ${service} – ${name}`;
        const body = `Sveiki,\n\n${msg}\n\nDominanti paslauga: ${service}\nVardas: ${name}\nEl. paštas: ${email}`;
        window.location.href = `mailto:info@interjeroideja.lt?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      });
