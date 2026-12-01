/*
 * Fah Sai Cleaning — ค่าที่ต้องแก้ก่อนเปิดตัว
 * ------------------------------------------------
 * เปลี่ยน URL ที่มีคำว่า REPLACE เป็นลิงก์จริงของธุรกิจ
 * (LINE OA, Google Form, Instagram, Facebook, TikTok)
 */

const LINKS = {
  line: "https://lin.ee/REPLACE_WITH_LINE_OA",
  form: "https://docs.google.com/forms/d/e/1FAIpQLSdcbBrXQJJFFUsiTq4WPq9bENJZNzI6Y5oFeEtreGwNFeIi_w/viewform",
  instagram: "https://www.instagram.com/fahsaicleaning/",
  facebook: "https://www.facebook.com/profile.php?id=61597109576282",
  tiktok: "https://www.tiktok.com/@fahsaicleaning",
};

const isPlaceholder = (url) => /REPLACE/i.test(url || "");

function wireLinks() {
  const missing = [];

  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.dataset.link;
    const url = LINKS[key];

    if (!url || isPlaceholder(url)) {
      if (key === "line") return; // wireLineModal จัดการเปิด modal แทน ไม่ต้อง alert
      missing.push(key);
      el.title = "ยังไม่ได้ใส่ลิงก์จริง — แก้ใน script.js";
      el.addEventListener("click", (event) => {
        event.preventDefault();
        alert(
          "ลิงก์นี้ยังเป็นค่าตัวอย่างครับ\n" +
            "กรุณาแก้ " +
            key.toUpperCase() +
            " ในไฟล์ script.js ให้เป็นลิงก์จริงก่อนเปิดตัว"
        );
      });
      return;
    }

    if (key !== "line") {
      el.href = url;
      if (!el.classList.contains("nav-cta")) {
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      }
    }
  });

  if (missing.length) {
    console.warn(
      "Fah Sai Cleaning: ยังต้องใส่ลิงก์จริงสำหรับ -> " +
        [...new Set(missing)].join(", ")
    );
  }
}

function wireNavigation() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  const header = document.getElementById("siteHeader");

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open", !open);
    document.body.classList.toggle("menu-open", !open);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
      document.body.classList.remove("menu-open");
    });
  });

  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function wireReveal() {
  const items = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px" }
  );

  items.forEach((el, index) => {
    el.style.transitionDelay = `${Math.min(index % 3, 2) * 90}ms`;
    observer.observe(el);
  });
}

/* ---------- Tilt hero art card based on mouse ---------- */
function wireTiltArt() {
  const artCard = document.querySelector(".art-card");
  const hero = document.querySelector(".hero");
  if (!artCard || !hero) return;

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4; // max 4deg
    const rotateY = ((x - centerX) / centerX) * 4; // max 4deg

    artCard.style.transform = `rotate(${rotateY * 0.3}deg) rotateX(${rotateX * 0.3}deg)`;
  });

  hero.addEventListener("mouseleave", () => {
    artCard.style.transform = `rotate(-2deg)`;
  });
}

/* ---------- Ripple click effect on buttons ---------- */
function wireRipple() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    btn.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
}

/* ---------- Custom magnetic cursor ---------- */
function wireCursor() {
  const cursor = document.getElementById("cursor");
  if (!cursor) return;

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  const clickable = "a, button, .btn, [data-link], .service-card, .promo-card, .step, .nav-toggle";

  function showCursor() {
    cursor.classList.add("is-visible");
  }

  function hideCursor() {
    cursor.classList.remove("is-visible");
  }

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    showCursor();
  });

  // ซ่อน custom cursor เมื่อเม้าออกนอกหน้าต่าง browser ให้เห็นเคอร์เซอร์ระบบแทน
  document.addEventListener("mouseleave", () => {
    hideCursor();
  });

  const isClickable = (el) => el.closest(clickable) !== null;

  document.addEventListener("mouseover", (e) => {
    if (isClickable(e.target)) cursor.classList.add("cursor-hover");
  });

  document.addEventListener("mouseout", (e) => {
    if (isClickable(e.target)) cursor.classList.remove("cursor-hover");
  });

  function animate() {
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    cursorX += dx * 0.18;
    cursorY += dy * 0.18;

    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    requestAnimationFrame(animate);
  }

  animate();
}

function wireScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  if (!bar) return;

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    bar.style.transform = `scaleX(${Math.min(Math.max(ratio, 0), 1)})`;
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

/* ---------- LINE QR Modal ---------- */
const lineModal = document.getElementById("lineModal");
const lineModalBackdrop = document.querySelector(".line-modal-backdrop");
const lineModalClose = document.querySelector(".line-modal-close");

function openLineModal() {
  if (!lineModal) return;
  lineModal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLineModal() {
  if (!lineModal) return;
  lineModal.classList.remove("open");
  document.body.style.overflow = "";
}

function wireLineModal() {
  document.querySelectorAll('[data-link="line"]').forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      openLineModal();
    });
  });

  if (lineModalBackdrop) {
    lineModalBackdrop.addEventListener("click", closeLineModal);
  }

  if (lineModalClose) {
    lineModalClose.addEventListener("click", closeLineModal);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lineModal.classList.contains("open")) {
      closeLineModal();
    }
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
wireLinks();
wireNavigation();
wireReveal();
wireScrollProgress();
wireTiltArt();
wireRipple();
wireCursor();
wireLineModal();
