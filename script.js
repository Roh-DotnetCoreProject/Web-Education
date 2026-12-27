document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const filters = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".gallery-item");
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    const filter = button.dataset.filter;
    items.forEach(item => item.classList.toggle("hidden", filter !== "all" && item.dataset.category !== filter));
  }));

  const form = document.getElementById("contactForm");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent("Interior design enquiry - " + data.get("name"));
    const body = encodeURIComponent(
      "Hello Dream Home Interior,\n\n" +
      "Name: " + data.get("name") + "\n" +
      "Email: " + data.get("email") + "\n" +
      "Phone: " + (data.get("phone") || "Not provided") + "\n" +
      "Interested in: " + data.get("interest") + "\n\n" +
      "Project details:\n" + data.get("message") + "\n\n" +
      "Sent from the Dream Home Interior website."
    );
    document.getElementById("formStatus").textContent = "Opening your email app. Please review and send the prepared message.";
    window.location.href = "mailto:maj umderrohan29@gmail.com?subject=" + subject + "&body=" + body;
  });
});