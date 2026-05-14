const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 300) {
    navbar.classList.add("show");
  } else {
    navbar.classList.remove("show");
  }

});
const carousel = document.getElementById("carousel");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let scrollAmount = 0;

nextBtn.addEventListener("click", () => {

  scrollAmount += 445;

  if (scrollAmount > carousel.scrollWidth - carousel.clientWidth) {
    scrollAmount = carousel.scrollWidth - carousel.clientWidth;
  }

  carousel.style.transform = `translateX(-${scrollAmount}px)`;

});

prevBtn.addEventListener("click", () => {

  scrollAmount -= 375;

  if (scrollAmount < 0) {
    scrollAmount = 0;
  }

  carousel.style.transform = `translateX(-${scrollAmount}px)`;

});