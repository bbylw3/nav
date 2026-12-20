// Main JavaScript file for WebNav Hub

document.addEventListener("DOMContentLoaded", () => {
  initResponsiveNav();
  initHeaderAutoHide();
  initThemeToggle();
  initScrollSpy();
  initSearch();
});

// Responsive site navigation: inline links when the row fits, native popover otherwise.
function initResponsiveNav() {
  const header = document.querySelector(".site-header");
  const inner = header?.querySelector(".header-inner");
  const menu = document.getElementById("site-menu");
  const logo = header?.querySelector(".site-logo");
  const themeToggle = header?.querySelector(".theme-toggle");
  if (!header || !inner || !menu) return;

  const supportsPopover = typeof menu.showPopover === "function";
  const isOpen = () =>
    supportsPopover && menu.hasAttribute("popover") && menu.matches(":popover-open");
  let lastWidth = -1;

  const update = (force = false) => {
    const width = inner.clientWidth;
    // While collapsed, only remeasure when the header width grows.
    if (!force && !header.classList.contains("is-wide") && width <= lastWidth) return;
    lastWidth = width;

    const wasOpen = isOpen();
    header.classList.add("is-measuring");
    menu.removeAttribute("popover");
    header.classList.add("is-wide");

    // Fit the inline row and keep clear space between the logo, links and toggle.
    let wide = inner.scrollWidth <= inner.clientWidth;
    if (wide && logo && themeToggle) {
      const gap = 8;
      const logoRight = logo.getBoundingClientRect().right;
      const menuRect = menu.getBoundingClientRect();
      const toggleLeft = themeToggle.getBoundingClientRect().left;
      wide = logoRight + gap <= menuRect.left && menuRect.right + gap <= toggleLeft;
    }
    header.classList.toggle("is-wide", wide);

    if (!wide) {
      menu.setAttribute("popover", "auto");
      if (wasOpen) menu.showPopover();
    }

    requestAnimationFrame(() => header.classList.remove("is-measuring"));
  };

  update(true);

  const observer = new ResizeObserver((entries) => {
    const headerResized = entries.some((entry) => entry.target === inner);
    update(headerResized);
  });
  observer.observe(inner);
  observer.observe(menu);

  // Close the mobile menu after the user picks a category.
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a") && isOpen()) menu.hidePopover();
  });
}

// Hide the header while scrolling down where scroll-state queries are missing.
function initHeaderAutoHide() {
  if (CSS.supports("container-type", "scroll-state")) return;
  const header = document.querySelector(".site-header");
  if (!header) return;

  let lastY = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, max));
      if (y === lastY) return;
      header.classList.toggle("is-hidden", y > lastY && y > header.offsetHeight);
      lastY = y;
    },
    { passive: true }
  );
}

// Theme toggle: dark by default; an explicit light or dark choice is stored.
function initThemeToggle() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggle = document.querySelector(".theme-toggle");
  if (!meta || !toggle) return;

  const readStored = () => {
    try {
      const value = localStorage.getItem("color-scheme");
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  };

  const writeStored = (value) => {
    try {
      localStorage.setItem("color-scheme", value);
    } catch {
      // Storage can be blocked; the theme still applies for this page view.
    }
  };

  const applyStored = () => {
    meta.content = readStored() ?? "dark";
  };

  toggle.addEventListener("click", () => {
    const rendered = readStored() ?? "dark";
    writeStored(rendered === "dark" ? "light" : "dark");
    applyStored();
  });

  // Keep other tabs in sync.
  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") applyStored();
  });

  applyStored();
}

// Scrollspy: CSS scroll-target-group + :target-current mark the active link visually.
// This script mirrors the active section on a fallback class and aria-current so
// assistive tech gets the state, including while the mobile popover is closed.
function initScrollSpy() {
  const menu = document.getElementById("site-menu");
  if (!menu) return;

  const links = [...menu.querySelectorAll('a[href^="#"]')];

  const setCurrent = (id) => {
    for (const link of links) {
      const active = id !== null && link.getAttribute("href") === `#${id}`;
      link.classList.toggle("target-current", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  };

  const sections = [...document.querySelectorAll("main .category[id]")];
  if (!("IntersectionObserver" in window)) return;

  // The band sits around the middle of the viewport, between the header and page end.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      }
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((section) => observer.observe(section));
}

// Live search: filter cards by name, hide empty categories, highlight matches.
function initSearch() {
  const input = document.getElementById("search-input");
  const status = document.getElementById("search-status");
  const empty = document.getElementById("empty-state");
  if (!input) return;

  const categories = [...document.querySelectorAll("main .category")];
  const canHighlight = "highlights" in CSS && typeof Highlight === "function";
  const items = [...document.querySelectorAll(".link-card")].map((card) => {
    const nameEl = card.querySelector(".card-name");
    return {
      card,
      nameEl,
      text: (nameEl?.textContent ?? "").toLowerCase(),
    };
  });
  let announceTimer;

  const applyHighlight = (query) => {
    if (!canHighlight) return;
    CSS.highlights.delete("search-match");
    if (!query) return;

    const ranges = [];
    for (const item of items) {
      if (item.card.hidden || !item.nameEl) continue;
      const node = item.nameEl.firstChild;
      if (!node || node.nodeType !== Node.TEXT_NODE) continue;
      const text = node.data.toLowerCase();
      let start = 0;
      while (true) {
        const index = text.indexOf(query, start);
        if (index === -1) break;
        const range = new Range();
        range.setStart(node, index);
        range.setEnd(node, index + query.length);
        ranges.push(range);
        start = index + query.length;
      }
    }

    if (ranges.length) {
      CSS.highlights.set("search-match", new Highlight(...ranges));
    }
  };

  const filter = () => {
    const query = input.value.trim().toLowerCase();
    let visibleCount = 0;

    for (const category of categories) {
      let visibleInCategory = 0;
      for (const card of category.querySelectorAll(".link-card")) {
        const name = (card.querySelector(".card-name")?.textContent ?? "").toLowerCase();
        const match = !query || name.includes(query);
        card.hidden = !match;
        if (match) visibleInCategory += 1;
      }
      category.hidden = visibleInCategory === 0;
      visibleCount += visibleInCategory;
    }

    if (empty) empty.hidden = visibleCount !== 0;
    applyHighlight(query);

    // Debounce the live announcement so typing does not spam screen readers.
    clearTimeout(announceTimer);
    announceTimer = setTimeout(() => {
      if (status) status.textContent = query ? `找到 ${visibleCount} 个链接` : "";
    }, 300);
  };

  input.addEventListener("input", filter);
}
