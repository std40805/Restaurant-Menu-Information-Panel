// ===== Spice Garden - JavaScript =====

// ---------- Feature 1: Menu category filter (DOM manipulation + events) ----------
const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const category = button.getAttribute("data-category");

    // Highlight the active button
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    // Show only the dishes that match the chosen category
    menuItems.forEach(function (item) {
      if (category === "all" || item.getAttribute("data-category") === category) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });
  });
});

// ---------- Feature 2: Open / Closed status (content modification) ----------
function updateOpenStatus() {
  const statusEl = document.getElementById("openStatus");
  const now = new Date();
  const day = now.getDay();      // 0 = Sunday ... 6 = Saturday
  const hour = now.getHours();

  let openHour, closeHour;
  if (day === 0)                { openHour = 13; closeHour = 22; } // Sunday
  else if (day === 5 || day === 6) { openHour = 12; closeHour = 24; } // Fri-Sat
  else                          { openHour = 12; closeHour = 23; } // Mon-Thu

  if (hour >= openHour && hour < closeHour) {
    statusEl.textContent = "We are open now!";
    statusEl.className = "open-status open";
  } else {
    statusEl.textContent = "Sorry, we are closed right now.";
    statusEl.className = "open-status closed";
  }
}
updateOpenStatus();

// ---------- Feature 3: Contact form validation ----------
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

function setError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  error.textContent = message;
  if (message) {
    input.classList.add("invalid");
    input.classList.remove("valid");
  } else {
    input.classList.remove("invalid");
    input.classList.add("valid");
  }
  return message === "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^(\+92|0)?3\d{9}$/; // Pakistani mobile number

  const okName = setError("name", "nameError",
    name.length < 3 ? "Please enter your full name (at least 3 characters)." : "");
  const okEmail = setError("email", "emailError",
    !emailPattern.test(email) ? "Please enter a valid email address." : "");
  const okPhone = setError("phone", "phoneError",
    !phonePattern.test(phone.replace(/[\s-]/g, "")) ? "Enter a valid mobile number, e.g. 03001234567." : "");
  const okMessage = setError("message", "messageError",
    message.length < 10 ? "Message must be at least 10 characters." : "");

  if (okName && okEmail && okPhone && okMessage) {
    formMessage.textContent = "Thank you, " + name + "! We have received your message and will contact you soon.";
    formMessage.style.color = "#1d6b2f";
    form.reset();
    document.querySelectorAll("input, textarea").forEach(function (el) {
      el.classList.remove("valid", "invalid");
    });
  } else {
    formMessage.textContent = "Please fix the errors above and try again.";
    formMessage.style.color = "#c0392b";
  }
});
