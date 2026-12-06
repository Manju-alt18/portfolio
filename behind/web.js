
// ======================================
// PORTFOLIO JAVASCRIPT
// HTML + CSS + VANILLA JAVASCRIPT
// ======================================

// ===== Helpers =====

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// ===== 1. Inject Dynamic Styles =====

const style = document.createElement("style");

style.textContent = `
  :root[data-theme="light"] {
    --bg: #f8fafc;
    --card: #ffffff;
    --text: #0f172a;
    --muted: #475569;
    --accent: #0284c7;
    --accent-2: #7c3aed;
  }

  :root[data-theme="light"] nav {
    background: rgba(248, 250, 252, 0.85);
  }

  :root[data-theme="light"] .card {
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.08);
  }

  body, nav, .card, .skills span {
    transition: background-color 0.4s, color 0.4s;
  }

  nav ul a.active {
    color: var(--accent);
  }

  nav ul a.active::after {
    transform: scaleX(1);
  }

  .caret {
    display: inline-block;
    width: 3px;
    height: 0.9em;
    background: var(--accent);
    margin-left: 4px;
    vertical-align: -0.05em;
    animation: blink 0.8s steps(1) infinite;
  }

  @keyframes blink {
    50% { opacity: 0; }
  }

  .fab {
    position: fixed;
    right: 20px;
    z-index: 30;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    border: 2px solid var(--accent);
    background: var(--card);
    color: var(--accent);
    font-size: 1.2rem;
    cursor: pointer;
    display: grid;
    place-items: center;
    transition: transform 0.3s, background 0.3s,
                color 0.3s, opacity 0.3s;
  }

  .fab:hover {
    background: var(--accent);
    color: var(--bg);
    transform: translateY(-3px);
  }

  #theme-toggle {
    bottom: 20px;
  }

  #to-top {
    bottom: 76px;
    opacity: 0;
    pointer-events: none;
  }

  #to-top.show {
    opacity: 1;
    pointer-events: auto;
  }
`;

document.head.appendChild(style);

// ===== 2. Dark / Light Theme Toggle =====

const root = document.documentElement;

const themeBtn = document.createElement("button");
themeBtn.id = "theme-toggle";
themeBtn.className = "fab";
themeBtn.setAttribute("aria-label", "Toggle theme");

document.body.appendChild(themeBtn);

function getSavedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);

  themeBtn.textContent =
    theme === "dark" ? "☀" : "☾";

  try {
    localStorage.setItem("theme", theme);
  } catch {}
}

applyTheme(
  getSavedTheme() ||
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

// ===== 3. Typing Animation =====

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
  let timer;

  function type() {
    const current = roles[roleIndex];

    typedEl.textContent = current.slice(0, charIndex);

    if (!deleting && charIndex < current.length) {
      charIndex++;
      timer = setTimeout(type, 70);
    } else if (!deleting) {
      deleting = true;
      timer = setTimeout(type, 1600);
    } else if (charIndex > 0) {
      charIndex--;
      timer = setTimeout(type, 35);
    } else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      timer = setTimeout(type, 400);
    }
  }

  timer = setTimeout(type, 900);
}

// ===== 4. Navigation Highlight =====

const navLinks = document.querySelectorAll("nav ul a");

const sections = [...navLinks]
  .map(link => {
    const href = link.getAttribute("href");

    return href && href.startsWith("#")
      ? document.querySelector(href)
      : null;
  })
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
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
    rootMargin: "-45% 0px -50% 0px"
  });

  sections.forEach(section => observer.observe(section));
}

// ===== 5. Back To Top Button =====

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

// ===== 6. GitHub Contribution Graph =====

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

// ===== 7. Auto Update Footer Year =====

const footer = document.querySelector("footer");

if (footer) {
  footer.textContent =
    `© ${new Date().getFullYear()} Your Name. All rights reserved.`;
}
