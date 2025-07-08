'use strict';



/**
 * navbar toggle
 */

const header = document.querySelector("[data-header]");
const navToggleBtn = document.querySelector("[data-nav-toggle-btn]");

navToggleBtn.addEventListener("click", function () {
  header.classList.toggle("nav-active");
  this.classList.toggle("active");
});

/**
 * toggle the navbar when click any navbar link
 */

const navbarLinks = document.querySelectorAll("[data-nav-link]");

for (let i = 0; i < navbarLinks.length; i++) {
  navbarLinks[i].addEventListener("click", function () {
    header.classList.toggle("nav-active");
    navToggleBtn.classList.toggle("active");
  });
}





/**
 * back to top & header
 */

const backTopBtn = document.querySelector("[data-back-to-top]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});

  document.addEventListener("DOMContentLoaded", function () {
    const skills = document.querySelectorAll(".skills-item");

    skills.forEach((item) => {
      const percentText = item.querySelector(".skills-data").textContent;
      const progressBar = item.querySelector(".skills-progress");

      // Convert "85%" to 85
      const percentValue = parseInt(percentText.replace("%", ""));
      progressBar.style.width = percentValue + "%";
    });
  });

emailjs.send("service_t7zf2hg", "template_5xqoia9", {
  name: "Your Name",
  email: "your@email.com",
  message: "This is a sample message"
}).then(() => {
  console.log("Email sent successfully!");
}, (err) => {
  console.error("Email sending failed:", err);
});
