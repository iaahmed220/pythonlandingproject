// script.js — Saad Chinese Academy Landing Page

// Mobile menu toggle
var burger = document.querySelector(".burger");
var nav = document.querySelector(".nav-links");
if (burger && nav) {
  burger.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}

// FAQ accordion: একবারে একটি উত্তর খুলবে
document.querySelectorAll(".faq-item").forEach(function (item) {
  item.querySelector(".faq-q").addEventListener("click", function () {
    var wasOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach(function (i) {
      i.classList.remove("open");
    });
    if (!wasOpen) item.classList.add("open");
  });
});

// Smooth scroll: মেনুর লিংকে ক্লিক করলে মসৃণ স্ক্রল
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (e) {
    var target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});