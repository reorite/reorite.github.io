(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    }));
  }

  const sections = [...document.querySelectorAll(".docs-content .doc-section")];
  const links = [...document.querySelectorAll(".docs-sidebar a")];
  if ("IntersectionObserver" in window && sections.length && links.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.toggle("current", link.hash === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-18% 0px -68% 0px" });
    sections.forEach(section => observer.observe(section));
  }
})();
