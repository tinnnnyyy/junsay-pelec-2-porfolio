

// Optional: auto-slide every 3 seconds
setInterval(() => {
  index = (index + 1) % slides.length;
  updateSlide();
}, 3000);
