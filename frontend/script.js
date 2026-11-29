// Change this to your real email. The contact form hands the message to
// your mail app using this address (no backend needed on S3).
const MY_EMAIL = "your-email@example.com";

// ---------- mobile menu ----------
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// close the menu after tapping a link, otherwise it just sits there covering stuff
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// ---------- highlight the nav link of the section you're on ----------
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("nav a");

const watcher = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((s) => watcher.observe(s));

// ---------- contact form ----------
const form = document.getElementById("contactForm");
const statusBox = document.getElementById("formStatus");

function showError(id, msg) {
  const input = document.getElementById(id);
  document.getElementById(id + "Error").textContent = msg;
  input.parentElement.classList.toggle("invalid", msg !== "");
}

function validate() {
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  let ok = true;

  // clear old errors first
  showError("name", "");
  showError("email", "");
  showError("message", "");

  if (name.length < 2) {
    showError("name", "Please enter your name.");
    ok = false;
  }

  // not a perfect email check, but good enough to catch typos
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showError("email", "That email doesn't look right.");
    ok = false;
  }

  if (message.length < 10) {
    showError("message", "Write at least a few words (10 characters).");
    ok = false;
  }

  return ok;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusBox.textContent = "";

  if (!validate()) return;

  const subject = encodeURIComponent("Portfolio message from " + form.name.value.trim());
  const body = encodeURIComponent(
    form.message.value.trim() + "\n\nReply to: " + form.email.value.trim()
  );

  statusBox.textContent = "Thanks! Opening your mail app so you can hit send.";
  window.location.href = "mailto:" + MY_EMAIL + "?subject=" + subject + "&body=" + body;
  form.reset();
});

// footer year, so I never have to edit it again
document.getElementById("year").textContent = new Date().getFullYear();
