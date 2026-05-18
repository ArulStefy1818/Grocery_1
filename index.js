window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hide");
  }, 2000);
});

fetch("header.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("header").innerHTML = data;

    setTimeout(() => {
      initMenuToggle();
    }, 0);
  });

fetch("footer.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("footer").innerHTML = data;
  });


// MENU TOGGLE WORKING FIX
function initMenuToggle() {
  const menuBtn = document.querySelector(".menu-toggle");
  const navbar = document.querySelector(".navbar");

  if (!menuBtn || !navbar) return;

  menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
    menuBtn.classList.toggle("active");
  });

  // close menu on link click
  document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
      navbar.classList.remove("active");
      menuBtn.classList.remove("active");
    });
  });
}
  

// =========================
// SCROLL REVEAL ANIMATION
// =========================

window.addEventListener("scroll", reveal);

function reveal() {
  const elements = document.querySelectorAll(".reveal");

  elements.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const visiblePoint = 120;

    if (elementTop < windowHeight - visiblePoint) {
      el.classList.add("active");
    }
  });
}


// run once on load
reveal();


// =========================
// OPTIONAL: HEADER SCROLL EFFECT
// =========================

window.addEventListener("scroll", () => {
  const header = document.querySelector(".top-header");

  if (!header) return;

  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});