document.addEventListener("DOMContentLoaded", () => {
  // AOS init
  AOS.init({
    duration: 900,
    once: true,
    offset: 80
  });

  // Mobile nav
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav");
  const navLinks = document.querySelectorAll(".nav a");

  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
    });
  });

  // Typewriter effect
  const typedText = document.getElementById("typed-text");
  const words = [
    "Élève Ingénieur Informatique",
    "Futur Architecte DE DONNEES",
    "Data Scientist"
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentWord = words[wordIndex];
    const displayedText = currentWord.substring(0, charIndex);
    typedText.textContent = displayedText;

    if (!isDeleting && charIndex < currentWord.length) {
      charIndex++;
      setTimeout(typeEffect, 90);
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      setTimeout(typeEffect, 45);
    } else {
      isDeleting = !isDeleting;

      if (!isDeleting) {
        wordIndex = (wordIndex + 1) % words.length;
      }

      setTimeout(typeEffect, isDeleting ? 1200 : 300);
    }
  }

  typeEffect();

  // Progress bars animation
  const progressBars = document.querySelectorAll(".progress-fill");

  const progressObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const progress = entry.target.getAttribute("data-progress");
          entry.target.style.width = progress + "%";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  progressBars.forEach((bar) => progressObserver.observe(bar));

  // Active nav on scroll
  const sections = document.querySelectorAll("section[id]");

  function activateNavLink() {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;

      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", activateNavLink);
  activateNavLink();

  // Fake form handler
  const contactForm = document.querySelector(".contact-form");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Merci pour votre message ! Vous pouvez maintenant connecter ce formulaire à Formspree, EmailJS ou un backend personnalisé.");
    contactForm.reset();
  });
});
