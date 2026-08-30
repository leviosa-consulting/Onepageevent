// Event date used by the countdown (IST offset +05:30)
const EVENT_DATE = new Date("2026-10-17T16:00:00+05:30");

// ---------- Countdown ----------
const cd = {
  days: document.getElementById("cd-days"),
  hours: document.getElementById("cd-hours"),
  mins: document.getElementById("cd-mins"),
  secs: document.getElementById("cd-secs"),
};

function updateCountdown() {
  const diff = EVENT_DATE - new Date();
  if (diff <= 0) {
    cd.days.textContent = "0";
    cd.hours.textContent = "0";
    cd.mins.textContent = "0";
    cd.secs.textContent = "0";
    clearInterval(countdownTimer);
    return;
  }
  const secs = Math.floor(diff / 1000);
  cd.days.textContent = Math.floor(secs / 86400);
  cd.hours.textContent = Math.floor((secs % 86400) / 3600);
  cd.mins.textContent = Math.floor((secs % 3600) / 60);
  cd.secs.textContent = secs % 60;
}

const countdownTimer = setInterval(updateCountdown, 1000);
updateCountdown();

// ---------- Mobile nav toggle ----------
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

// Close the menu after tapping a link (mobile)
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// ---------- RSVP form ----------
// No backend yet: validate, store locally and confirm. Swap this out for a
// real API call once a backend exists.
const form = document.getElementById("rsvp-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const guests = form.guests.value;

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = "Please enter a valid name and email.";
    status.className = "form-status err";
    return;
  }

  try {
    const rsvps = JSON.parse(localStorage.getItem("rsvps") || "[]");
    rsvps.push({ name, email, guests, at: new Date().toISOString() });
    localStorage.setItem("rsvps", JSON.stringify(rsvps));
  } catch (_) {
    // Storage unavailable (private mode etc.) — confirmation still shows.
  }

  status.textContent = `Thanks ${name}! You're on the list for ${guests} guest${guests > 1 ? "s" : ""}.`;
  status.className = "form-status ok";
  form.reset();
});
