// =========================
// FOOTER SCROLL REVEAL
// =========================

const footer = document.querySelector(".reveal-footer");

function revealFooter() {
  if (!footer) return;

  const windowHeight = window.innerHeight;
  const footerTop = footer.getBoundingClientRect().top;
  const revealPoint = 120;

  if (footerTop < windowHeight - revealPoint) {
    footer.classList.add("active");
  }
}

// INITIAL LOAD
window.addEventListener("load", revealFooter);

// SCROLL
window.addEventListener("scroll", revealFooter);

// NEWSLETTER SUBMIT
const footerForm = document.querySelector(".footer-newsletter form");

if (footerForm) {
  footerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailInput = footerForm.querySelector("input");

    if (emailInput.value.trim() !== "") {
      const button = footerForm.querySelector("button");

      button.textContent = "Subscribed!";
      button.style.background = "#22c55e";

      setTimeout(() => {
        button.textContent = "Subscribe";
        button.style.background = "";
      }, 1800);

      emailInput.value = "";
    }
  });
}

// SOCIAL ICON FLOAT EFFECT
document.querySelectorAll(".footer-social a").forEach(icon => {
  icon.addEventListener("mouseenter", () => {
    icon.style.transform = "translateY(-6px) scale(1.1)";
  });

  icon.addEventListener("mouseleave", () => {
    icon.style.transform = "translateY(0) scale(1)";
  });
});