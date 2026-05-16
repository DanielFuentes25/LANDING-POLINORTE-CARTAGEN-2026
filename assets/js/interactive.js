"use strict";

document.addEventListener("DOMContentLoaded", () => {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  window.scrollTo(0, 0);
  if (window.location.hash) {
    history.replaceState(
      null,
      document.title,
      window.location.pathname + window.location.search,
    );
  }
  initReveal();
  initCarousel("speakerCarousel", "speakerCarouselDots", true, 5000);
  // Removed initialization for carousels that are not present in the
  // current markup (allSpeakersCarousel, leftCarousel, rightCarousel).
  // Keeping only the speaker carousel initialization to avoid no-op calls.
  initCountdown();
  initProgressBar();
  initRegistrationForm();
  // initNav() removed: no navigation elements present in current markup
});

// ── NAV HAMBURGUESA ──────────────────────────────────────────
function initNav() {
  const hamburger = document.getElementById("navHamburger");
  const mobileMenu = document.getElementById("navMobile");
  const mainNav = document.getElementById("mainNav");
  const mobileLinks = document.querySelectorAll(".nav-mobile-link");

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    mobileMenu.classList.toggle("open");
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      mobileMenu.classList.remove("open");
    });
  });

  if (mainNav) {
    window.addEventListener("scroll", () => {
      mainNav.classList.toggle("scrolled", window.scrollY > 20);
    });
  }
}

// ── REVEAL ───────────────────────────────────────────────────
function initReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  reveals.forEach((el) => observer.observe(el));
}

// ── CARRUSEL ─────────────────────────────────────────────────
function initCarousel(trackId, dotsId, autoplay = false, delay = 5000) {
  const track = document.getElementById(trackId);
  const dots = document.getElementById(dotsId);
  if (!track || !dots) return;

  const carousel = track.closest(".carousel");
  if (!carousel) return;

  const prevBtn = carousel.querySelector(".carousel-btn.prev");
  const nextBtn = carousel.querySelector(".carousel-btn.next");
  const slides = Array.from(track.querySelectorAll(".carousel-slide"));
  let currentIndex = 0;
  let autoplayTimer;

  if (!prevBtn || !nextBtn || slides.length === 0) return;

  const renderDots = () => {
    dots.innerHTML = slides
      .map(
        (_, i) =>
          `<button class="carousel-dot" data-index="${i}" aria-label="Slide ${i + 1}"></button>`,
      )
      .join("");
    const dotsList = Array.from(dots.children);
    dotsList[currentIndex]?.classList.add("active");
    dotsList.forEach((dot) => {
      dot.addEventListener("click", () => {
        currentIndex = Number(dot.dataset.index);
        updateCarousel();
      });
    });
  };

  const updateCarousel = (smooth = true) => {
    const currentSlide = slides[currentIndex];
    if (!currentSlide) return;

    // Use scroll only if the carousel is not visible in viewport
    const rect = track.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      // Carousel is visible, just scroll within it
      track.scrollLeft =
        currentSlide.offsetLeft -
        track.offsetLeft -
        (track.clientWidth - currentSlide.clientWidth) / 2;
    }

    dots.querySelectorAll(".carousel-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  };

  const goNext = () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
  };

  const goPrev = () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
  };

  const resetAutoplay = () => {
    if (!autoplay) return;
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(goNext, delay);
  };

  prevBtn.addEventListener("click", goPrev);
  nextBtn.addEventListener("click", goNext);

  if (autoplay) {
    carousel.addEventListener("mouseenter", () => clearInterval(autoplayTimer));
    carousel.addEventListener("mouseleave", () => {
      autoplayTimer = setInterval(goNext, delay);
    });
  }

  window.addEventListener("resize", () => updateCarousel(false));
  renderDots();
  updateCarousel(false);
  resetAutoplay();
}

// ── COUNTDOWN ────────────────────────────────────────────────
function initCountdown() {
  const targetDate = new Date("June 6, 2026 09:00:00");
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  if (!daysEl) return;

  const update = () => {
    const diff = targetDate - new Date();
    if (diff <= 0) {
      [daysEl, hoursEl, minutesEl, secondsEl].forEach(
        (el) => (el.textContent = "00"),
      );
      return;
    }
    const total = Math.floor(diff / 1000);
    daysEl.textContent = String(Math.floor(total / 86400)).padStart(2, "0");
    hoursEl.textContent = String(Math.floor((total % 86400) / 3600)).padStart(
      2,
      "0",
    );
    minutesEl.textContent = String(Math.floor((total % 3600) / 60)).padStart(
      2,
      "0",
    );
    secondsEl.textContent = String(total % 60).padStart(2, "0");
  };

  update();
  setInterval(update, 1000);
}

// ── PROGRESS BAR ─────────────────────────────────────────────
const PROGRESS_BAR_START_DATE = new Date("2026-03-18T00:00:00");
const PROGRESS_BAR_END_DATE = new Date("2026-06-07T23:59:59");
const PROGRESS_BAR_MIN_PCT = 25;
const PROGRESS_BAR_MAX_PCT = 99;
const PROGRESS_BAR_WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function initProgressBar() {
  const pctLabel = document.getElementById("pct-label");
  const progressBar = document.getElementById("progressBar");
  if (!pctLabel || !progressBar) return;

  const updateProgress = () => {
    const targetPct = getProgressPercentage(new Date());
    progressBar.style.width = `${targetPct}%`;
    pctLabel.textContent = `${targetPct}% ocupados`;
  };

  updateProgress();
  window.setInterval(updateProgress, 24 * 60 * 60 * 1000);
}

function getProgressPercentage(currentDate) {
  const startTime = PROGRESS_BAR_START_DATE.getTime();
  const endTime = PROGRESS_BAR_END_DATE.getTime();
  const currentTime = currentDate.getTime();

  if (currentTime <= startTime) return PROGRESS_BAR_MIN_PCT;
  if (currentTime >= endTime) return PROGRESS_BAR_MAX_PCT;

  const totalWeeks = Math.max(
    1,
    Math.ceil((endTime - startTime) / PROGRESS_BAR_WEEK_MS),
  );
  const elapsedWeeks = Math.min(
    totalWeeks,
    Math.floor((currentTime - startTime) / PROGRESS_BAR_WEEK_MS),
  );
  const pctRange = PROGRESS_BAR_MAX_PCT - PROGRESS_BAR_MIN_PCT;
  const percentage =
    PROGRESS_BAR_MIN_PCT + Math.round((elapsedWeeks / totalWeeks) * pctRange);

  return Math.min(
    PROGRESS_BAR_MAX_PCT,
    Math.max(PROGRESS_BAR_MIN_PCT, percentage),
  );
}

// ── FORMULARIO + LOCALSTORAGE ────────────────────────────────
function initRegistrationForm() {
  const form = document.getElementById("registrationForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    enviar();
  });
}

function enviar() {
  const nombre = document.getElementById("fn")?.value.trim();
  const whatsapp = document.getElementById("fw")?.value.trim();
  const email = document.getElementById("fe")?.value.trim();
  const nivel = document.getElementById("fnv")?.value;
  const pais = document.getElementById("fp")?.value.trim();
  const tipo = document.getElementById("ft")?.value;

  if (!nombre || !whatsapp || !email || !nivel || !pais || !tipo) {
    mostrarToast("⚠️ Por favor completa todos los campos.", "error");
    return;
  }

  // Validar email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    mostrarToast("⚠️ El correo electrónico no es válido.", "error");
    return;
  }

  // Construir objeto inscripción
  const inscripcion = {
    id: Date.now(),
    nombre,
    whatsapp,
    email,
    nivel,
    pais,
    tipo,
    fecha: new Date().toISOString(),
  };

  // Guardar en localStorage para el panel admin
  guardarInscripcion(inscripcion);

  // Mensaje de éxito
  mostrarToast(
    "✅ ¡Preinscripción enviada al panel de administración!",
    "success",
  );

  // Limpiar formulario después de enviar
  setTimeout(() => {
    document.getElementById("registrationForm").reset();
  }, 1200);
}

function guardarInscripcion(data) {
  const KEY = "congreso_inscripciones";
  const existentes = JSON.parse(localStorage.getItem(KEY) || "[]");
  existentes.unshift(data); // más reciente primero
  localStorage.setItem(KEY, JSON.stringify(existentes));
}

// ── TOAST ────────────────────────────────────────────────────
function mostrarToast(mensaje, tipo = "success") {
  // Remover toast anterior si existe
  document.getElementById("toast-global")?.remove();

  const toast = document.createElement("div");
  toast.id = "toast-global";
  toast.textContent = mensaje;
  Object.assign(toast.style, {
    position: "fixed",
    bottom: "32px",
    left: "50%",
    transform: "translateX(-50%) translateY(20px)",
    background: tipo === "success" ? "#16a34a" : "#dc2626",
    color: "#fff",
    padding: "14px 28px",
    borderRadius: "12px",
    fontSize: "0.95rem",
    fontWeight: "600",
    zIndex: "9999",
    boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
    transition: "opacity 0.4s ease, transform 0.4s ease",
    opacity: "0",
    maxWidth: "90vw",
    textAlign: "center",
  });

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
  });

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(20px)";
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}
