/*
 * Fah Sai Cleaning — ค่าที่ต้องแก้ก่อนเปิดตัว
 * ------------------------------------------------
 * เปลี่ยน URL ที่มีคำว่า REPLACE เป็นลิงก์จริงของธุรกิจ
 * (LINE OA, Google Form, Instagram, Facebook, TikTok)
 */

const LINKS = {
  line: "https://lin.ee/REPLACE_WITH_LINE_OA",
  form: "https://forms.gle/REPLACE_WITH_GOOGLE_FORM",
  instagram: "https://www.instagram.com/REPLACE_WITH_IG",
  facebook: "https://www.facebook.com/REPLACE_WITH_FB",
  tiktok: "https://www.tiktok.com/@REPLACE_WITH_TIKTOK",
};

const isPlaceholder = (url) => /REPLACE/i.test(url || "");

function wireLinks() {
  const missing = [];

  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.dataset.link;
    const url = LINKS[key];

    if (!url || isPlaceholder(url)) {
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

    el.href = url;
    if (key !== "line" || !el.classList.contains("nav-cta")) {
      el.target = "_blank";
      el.rel = "noopener noreferrer";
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

document.getElementById("year").textContent = new Date().getFullYear();
wireLinks();
wireNavigation();
wireReveal();
