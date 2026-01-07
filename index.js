document.addEventListener("DOMContentLoaded", function () {
  const elements = document.querySelectorAll(".animate");
  function checkScroll() {
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.classList.add("show");
      }
    });
  }
  window.addEventListener("scroll", checkScroll);
  checkScroll();

  const dots = document.querySelectorAll(".dot");
  let activeIndex = 0;
  function updateActiveDot(index) {
    dots.forEach((dot) => dot.classList.remove("active"));
    dots[index].classList.add("active");
  }
  function autoSlide() {
    activeIndex = (activeIndex + 1) % dots.length;
    updateActiveDot(activeIndex);
  }
  setInterval(autoSlide, 3000);
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      activeIndex = index;
      updateActiveDot(activeIndex);
    });
  });

  emailjs.init("YOUR_PUBLIC_KEY");

  document
    .getElementById("contact-form")
    .addEventListener("submit", function (event) {
      event.preventDefault();

      const formData = new FormData(this);
      const name = formData.get("name");
      const email = formData.get("email");
      const message = formData.get("message");

      emailjs
        .send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
          from_name: name,
          from_email: email,
          message: message,
          to_email: "company@example.com",
        })
        .then(
          function (response) {
            alert("Thank you for reaching out! We will contact you soon.");
            document.getElementById("contact-form").reset();
          },
          function (error) {
            alert("Failed to send message. Please try again.");
            console.error("EmailJS error:", error);
          }
        );
    });

  const certificates = document.querySelectorAll(".certificate img");
  certificates.forEach((cert) => {
    cert.addEventListener("mouseover", function () {
      this.style.filter = "brightness(50%)";
      this.insertAdjacentHTML(
        "afterend",
        "<span class='google-text'>Google</span>"
      );
    });
    cert.addEventListener("mouseout", function () {
      this.style.filter = "none";
      document.querySelector(".google-text")?.remove();
    });
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
});

var swiper = new Swiper(".swiper-container", {
  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  slidesPerView: 1.5,
  centeredSlides: true,
  spaceBetween: 20,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
