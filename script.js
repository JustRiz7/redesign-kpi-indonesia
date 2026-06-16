// ===== HAMBURGER MENU =====
const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.querySelector("#hamburger-menu");

// buat overlay untuk menutup saat klik di luar nav
const overlay = document.createElement("div");
overlay.classList.add("nav-overlay");
document.body.appendChild(overlay);

hamburger.onclick = (e) => {
  navbarNav.classList.toggle("active");
  overlay.classList.toggle("active");
  e.preventDefault();
};

// tutup nav saat klik overlay
overlay.onclick = () => {
  navbarNav.classList.remove("active");
  overlay.classList.remove("active");
};

// ===== SEARCH FORM TOGGLE =====
const searchForm = document.querySelector(".search-form");
const searchBox = document.querySelector("#search-box");
const searchBtn = document.querySelector("#search-btn");

searchBtn.onclick = (e) => {
  searchForm.classList.toggle("active");
  if (searchForm.classList.contains("active")) {
    searchBox.focus();
  }
  e.preventDefault();
};

// ===== KLIK DI LUAR ELEMEN =====
document.addEventListener("click", function (e) {
  // tutup hamburger nav jika klik di luar
  if (
    !hamburger.contains(e.target) &&
    !navbarNav.contains(e.target)
  ) {
    navbarNav.classList.remove("active");
    overlay.classList.remove("active");
  }

  // tutup search form jika klik di luar
  if (
    !searchBtn.contains(e.target) &&
    !searchForm.contains(e.target)
  ) {
    searchForm.classList.remove("active");
  }
});

// ===== NAVBAR SCROLL SHADOW =====
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
    navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.10)";
  } else {
    navbar.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)";
  }
});

// ===== ACTIVE NAV LINK (berdasarkan scroll position) =====
const sections = document.querySelectorAll("section[id], footer[id]");
const navLinks = document.querySelectorAll(".navbar-nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 90;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("aktif");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("aktif");
    }
  });
});
