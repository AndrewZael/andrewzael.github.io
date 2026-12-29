const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  loop: true,
  centeredSlides: true,
  centerInsufficientSlides: true,
  slidesPerView: 1.2,
  spaceBetween: 12,
  grabCursor: true,
  keyboard: {
    enabled: true,
    onlyInViewport: true,
  },
  breakpoints: {
    768: {
      slidesPerView: 'auto',
      spaceBetween: 32,
    }
  }
});