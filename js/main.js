/* ScrollReveal Global Config */
const sr = ScrollReveal({
  origin: "bottom",
  distance: "40px",
  duration: 1000,
  delay: 200,
  reset: false
});

/* ================= MOBILE NAVIGATION ================= */
const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}
/* ================= CLOSE MENU ON LINK CLICK ================= */
const navLinks = document.querySelectorAll(".nav__link");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});
/* ================= ACTIVE LINK ON SCROLL ================= */
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.pageYOffset;

  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 80;
    const sectionId = current.getAttribute("id");

    const navLink = document.querySelector(
      `.nav__menu a[href*="${sectionId}"]`
    );

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLink.classList.add("active-link");
    } else {
      navLink.classList.remove("active-link");
    }
  });
}

window.addEventListener("scroll", scrollActive);

/* ================= HEADER SHADOW ON SCROLL ================= */
const header = document.getElementById("header");

function scrollHeader() {
  if (window.scrollY >= 50) {
    header.classList.add("scroll-header");
  } else {
    header.classList.remove("scroll-header");
  }
}

window.addEventListener("scroll", scrollHeader);

/* ================= HERO ANIMATIONS ================= */
sr.reveal(".home__subtitle", { delay: 200 });
sr.reveal(".home__title", { delay: 300 });
sr.reveal(".home__description", { delay: 400 });
sr.reveal(".home__buttons", { delay: 500 });
sr.reveal(".home__image", { origin: "right", delay: 600 });

/* ================= CATEGORIES ANIMATIONS ================= */
sr.reveal(".section__header", { delay: 200 });
sr.reveal(".category__card", {
  interval: 150,
  origin: "bottom"
});
/* ================= PRODUCTS ANIMATIONS ================= */
sr.reveal(".product__card", {
  interval: 150,
  origin: "bottom"
});
/* ================= DEALS ANIMATIONS ================= */
sr.reveal(".deals__content", { delay: 300 });
sr.reveal(".deals__image", { origin: "right", delay: 400 });

/* ================= CONTACT ANIMATIONS ================= */
sr.reveal(".contact__info", { delay: 300 });
sr.reveal(".contact__form", { origin: "right", delay: 400 });

/* ================= FOOTER ANIMATIONS ================= */
sr.reveal(".footer__content", { delay: 200 });
sr.reveal(".footer__links", { interval: 150 });
