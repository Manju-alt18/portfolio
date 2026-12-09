
// ======================================
// INTERACTIVE PORTFOLIO
// HTML + CSS + VANILLA JAVASCRIPT
// ======================================

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// ===== 1. Theme Toggle =====

const root = document.documentElement;

const themeBtn = document.createElement("button");
themeBtn.id = "theme-toggle";
themeBtn.className = "fab";
themeBtn.setAttribute("aria-label", "Toggle theme");
document.body.appendChild(themeBtn);

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "☀" : "☾";

  try {
    localStorage.setItem("theme", theme);
  } catch {}
}

let savedTheme = null;

try {
  savedTheme = localStorage.getItem("theme");
} catch {}

applyTheme(
  savedTheme ||
  (window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark")
);

themeBtn.addEventListener("click", () => {
  applyTheme(
    root.getAttribute("data-theme") === "dark"
      ? "light"
      : "dark"
  );
});

// ===== 2. Typing Animation =====

const typedEl = document.querySelector(".hero h1 span");

if (typedEl && !reduceMotion) {
  const roles = [
    "I build things for the web.",
    "I design clean interfaces.",
    "I love solving problems."
  ];

  typedEl.textContent = "";

  const caret = document.createElement("span");
  caret.className = "caret";
  typedEl.after(caret);

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const current = roles[roleIndex];

    typedEl.textContent = current.slice(0, charIndex);

    if (!deleting && charIndex < current.length) {
      charIndex++;
      setTimeout(type, 70);
    } else if (!deleting) {
      deleting = true;
      setTimeout(type, 1600);
    } else if (charIndex > 0) {
      charIndex--;
      setTimeout(type, 35);
    } else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, 400);
    }
  }

  setTimeout(type, 900);
}

// ===== 3. Mobile Navigation =====

const menuBtn = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");

    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuBtn.textContent = "☰";
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// ===== 4. Active Navigation =====

const navLinks = document.querySelectorAll("nav ul a");

const sections = [...navLinks]
  .map(link => {
    const id = link.getAttribute("href");
    return id?.startsWith("#")
      ? document.querySelector(id)
      : null;
  })
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") ===
              "#" + entry.target.id
          );
        });
      }
    });
  }, {
    rootMargin: "-40% 0px -50% 0px"
  });

  sections.forEach(section => navObserver.observe(section));
}

// ===== 5. Project Filters =====

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".card[data-category]");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach(btn => {
      btn.classList.toggle("active", btn === button);
    });

    projectCards.forEach(card => {
      const show =
        filter === "all" ||
        card.dataset.category === filter;

      card.classList.toggle("hidden", !show);
    });
  });
});


document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", (event) => {
    // Don't select the card when clicking its project link
    if (event.target.closest("a")) return;

    document.querySelectorAll(".card").forEach((item) => {
      item.classList.remove("active");
    });

    card.classList.add("active");
  });
});


// ===== 6. Scroll Reveal =====

const revealElements = document.querySelectorAll(
  "#about, #projects, #github, #contact, .card, .skills span"
);

if (!reduceMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}

// ===== 7. Back To Top =====

const topBtn = document.createElement("button");

topBtn.id = "to-top";
topBtn.className = "fab";
topBtn.textContent = "↑";
topBtn.setAttribute("aria-label", "Back to top");

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 400);
}, { passive: true });

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: reduceMotion ? "auto" : "smooth"
  });
});


// Your actual GitHub username
const githubUsername = "Manju-alt18";

const githubImage = document.querySelector("#github-graph");

if (githubImage) {
  githubImage.src =
   ' https://brettterpstra.com/contrib/generate?username=Manju-alt18&months=12&theme=github-dark&width=1200&transparent=1&caption_month=1&caption_day=1';

  githubImage.alt =
    `${Manju-alt18} GitHub contribution graph`;

  githubImage.onerror = () => {
    githubImage.style.display = "none";

    const error = document.querySelector("#github-error");

    if (error) {
      error.textContent =
        "Unable to load the contribution graph. Please try again later.";
      error.style.display = "block";
    }
  };
}

// ===== 8. Footer Year =====

const footer = document.querySelector("footer");

if (footer) {
  footer.textContent =
    `© ${new Date().getFullYear()} Manju Netam. All rights reserved.`;
}
