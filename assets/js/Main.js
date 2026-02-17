var swiper = new Swiper(".service_slider", {
  spaceBetween: 30,
  loop: true,
  breakpoints: {
    320: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  navigation: {
    nextEl: ".service-button-prev",
    prevEl: ".service-button-next",
  },
});

// Testimonial Swiper JS Function Here
var swiper = new Swiper(".testimonial-slider", {
    spaceBetween: 30,
    centeredSlides: false,
    slidesPerView: 1,
    loop:true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
});
// Brand Swiper JS Function Here
var swiper = new Swiper(".brand-slider", {
    slidesPerView: 4,
    spaceBetween: 40,
    // centeredSlides: true,
    loop:true,
    speed: 4000,
    autoplay: {
        delay: 0,
        disableOnInteraction: false,
    },
});
