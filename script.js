// ===== JavaScript Enhancements for Jamyang's Portfolio =====

// 1. Dynamic Greeting
const greeting = document.querySelector(".info h1");
const hour = new Date().getHours();
if (hour < 12) greeting.textContent = "Good Morning!";
else if (hour < 18) greeting.textContent = "Good Afternoon!";
else greeting.textContent = "Good Evening!";

// 2. Button Click Highlight
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const section = document.querySelector(btn.getAttribute("href"));
    if (section) {
      section.classList.add("highlight");
      setTimeout(() => section.classList.remove("highlight"), 2000);
    }
  });
});

// 3. Contact Form Alert
const form = document.querySelector(".contact-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you, your message has been sent!");
  form.reset();
});

// 4. Scroll-to-Top Button
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 200 ? "block" : "none";
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 5. Dark Mode Toggle
const darkModeToggle = document.getElementById("darkModeToggle");
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Change button icon
  if (document.body.classList.contains("dark-mode")) {
    darkModeToggle.textContent = "☀️"; // Light mode icon
  } else {
    darkModeToggle.textContent = "🌙"; // Dark mode icon
  }
});
