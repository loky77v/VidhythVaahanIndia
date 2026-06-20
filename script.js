document.addEventListener("DOMContentLoaded", function () {

  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const overlay = document.getElementById("menu-overlay");
  const icon = menuToggle.querySelector("i");

  function closeMenu() {
    navLinks.classList.remove("active");
    overlay.classList.remove("active");
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
    document.body.style.overflow = "auto";
  }

  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    overlay.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
      document.body.style.overflow = "hidden"; // prevent background scroll
    } else {
      closeMenu();
    }
  });

  // Close on overlay click
  overlay.addEventListener("click", closeMenu);

  // Close on scroll
  window.addEventListener("scroll", closeMenu);

});
  const scrollBtn = document.getElementById("scrollTopBtn");

  // Show button when scrolling down
  window.onscroll = function () {
    if (document.documentElement.scrollTop > 200) {
      scrollBtn.style.display = "block";
    } else {
      scrollBtn.style.display = "none";
    }
  };

  // Scroll to top when clicked
  scrollBtn.onclick = function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  // Dropdown toggle for mobile
document.querySelectorAll(".dropdown > a").forEach(item => {
  item.addEventListener("click", function(e) {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      this.parentElement.classList.toggle("active");
    }
  });
});