// ===============================
// PROFESSIONAL HEADER / NAVBAR JS
// ===============================

const menuBtn = document.getElementById("menu-btn");
const navbar = document.querySelector(".navbar");
const topHeader = document.querySelector(".top-header");

// MOBILE MENU TOGGLE
if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-times");
    } else {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }
  });
}

// CLOSE MENU WHEN NAV LINK CLICKED
document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");

    if (menuBtn) {
      const icon = menuBtn.querySelector("i");
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }

    // ACTIVE LINK
    document.querySelectorAll(".navbar a").forEach(nav => nav.classList.remove("active"));
    link.classList.add("active");
  });
});

// STICKY HEADER SCROLL EFFECT
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    topHeader.classList.add("scrolled");
  } else {
    topHeader.classList.remove("scrolled");
  }

  // AUTO CLOSE MOBILE NAV ON SCROLL
  if (window.innerWidth <= 992) {
    navbar.classList.remove("active");

    if (menuBtn) {
      const icon = menuBtn.querySelector("i");
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }
  }

  // AUTO ACTIVE SECTION HIGHLIGHT
  let sections = document.querySelectorAll("section");
  let scrollPos = window.scrollY + 150;

  sections.forEach(section => {
    if (
      scrollPos >= section.offsetTop &&
      scrollPos < section.offsetTop + section.offsetHeight
    ) {
      const id = section.getAttribute("id");

      document.querySelectorAll(".navbar a").forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${id}`) {
          link.classList.add("active");
        }
      });
    }
  });
});

// SEARCH BAR FUNCTION
const searchInput = document.querySelector(".search-box input");
const searchBtn = document.querySelector(".search-box button");

if (searchBtn && searchInput) {
  searchBtn.addEventListener("click", () => {
    if (searchInput.value.trim() !== "") {
      alert(`Searching for: ${searchInput.value}`);
    } else {
      alert("Please enter a product name.");
    }
  });

  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      searchBtn.click();
    }
  });
}

// HEADER ICON HOVER EFFECT
document.querySelectorAll(".header-icon").forEach(icon => {
  icon.addEventListener("mouseenter", () => {
    icon.style.transform = "translateY(-3px)";
  });

  icon.addEventListener("mouseleave", () => {
    icon.style.transform = "translateY(0)";
  });
});

// CART COUNT ANIMATION
const cartIcon = document.querySelector(".cart-icon");

if (cartIcon) {
  cartIcon.addEventListener("click", (e) => {
    e.preventDefault();

    const cartCount = cartIcon.querySelector(".cart-count");

    if (cartCount) {
      cartCount.style.transform = "scale(1.3)";

      setTimeout(() => {
        cartCount.style.transform = "scale(1)";
      }, 300);
    }

    alert("Your cart is ready!");
  });
}

// WISHLIST CLICK
document.querySelectorAll(".header-icon").forEach(icon => {
  if (icon.innerText.toLowerCase().includes("wishlist")) {
    icon.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Wishlist opened!");
    });
  }
});

// LOGIN CLICK
document.querySelectorAll(".header-icon").forEach(icon => {
  if (icon.innerText.toLowerCase().includes("login")) {
    icon.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Redirecting to login page...");
    });
  }
});

// TRACK ORDER
document.querySelectorAll(".top-right a").forEach(link => {
  if (link.innerText.toLowerCase().includes("track")) {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Track your order here!");
    });
  }
});

// PAGE LOAD ANIMATION
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

