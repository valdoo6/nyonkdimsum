// ===== CARD SCROLL ANIMATION =====
const cards = document.querySelectorAll(".card");

const cardObserver = new IntersectionObserver(
  entries => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("show");
        }, index * 130);
      }
    });
  },
  { threshold: 0.15 }
);

cards.forEach(card => cardObserver.observe(card));


// ===== CLEAN SECTION SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();
    const menuWasOpen = navMenu?.classList.contains("open");

    if (menuWasOpen) {
      closeMenu();
    }

    window.setTimeout(() => {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, menuWasOpen ? 90 : 0);

    history.pushState(null, "", targetId);
  });
});


// ===== NAVBAR SCROLL =====
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});


// ===== HAMBURGER MOBILE MENU =====
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

// Create overlay element dynamically
const overlay = document.createElement("div");
overlay.classList.add("nav-overlay");
document.body.appendChild(overlay);

function openMenu() {
  hamburger.classList.add("open");
  navMenu.classList.add("open");
  overlay.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeMenu() {
  hamburger.classList.remove("open");
  navMenu.classList.remove("open");
  overlay.classList.remove("show");
  document.body.style.overflow = "";
}

hamburger.addEventListener("click", () => {
  if (navMenu.classList.contains("open")) {
    closeMenu();
  } else {
    openMenu();
  }
});

overlay.addEventListener("click", closeMenu);

// Close menu on nav link click
navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeMenu);
});
