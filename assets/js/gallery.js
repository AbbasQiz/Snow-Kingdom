document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".gallery-grid img");
  const overlay = document.getElementById("overlay");
  const preview = document.getElementById("previewImage");
  const closeBtn = document.getElementById("closeBtn");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  let currentIndex = 0;

  /*
   * Keep the zoom sharp. The overlay used to force every image up to the
   * full 968px box, which upscales the source far past its real pixels and
   * looks blurry. Cap the displayed width at 2x the image's natural size so
   * the browser never has to invent much detail.
   */
  const MAX_UPSCALE = 2;
  const MAX_WIDTH = 968;

  function fitPreview() {
    const natural = preview.naturalWidth;
    if (!natural) return;
    const cap = Math.min(Math.round(natural * MAX_UPSCALE), MAX_WIDTH);
    preview.style.width = `min(92vw, ${cap}px)`;
  }

  preview.addEventListener("load", fitPreview);

  function showImage(index) {
    // Use the full-size source when the thumbnail declares one.
    const img = images[index];
    preview.style.width = "";
    preview.src = img.dataset.full || img.currentSrc || img.src;
    if (preview.complete) fitPreview();
    overlay.classList.add("active");
    closeBtn.style.display = "block";
    document.body.style.overflow = "hidden";
    currentIndex = index;
  }

  images.forEach((img, index) => {
    img.addEventListener("click", () => showImage(index));
  });

  function closeOverlay() {
    overlay.classList.remove("active");
    closeBtn.style.display = "none";
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeOverlay);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeOverlay();
  });

  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
  });

  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  });

  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("active")) return;
    if (e.key === "Escape") closeOverlay();
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "ArrowRight") nextBtn.click();
  });

  // Touch swipe support
  let startX = 0;
  overlay.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });

  overlay.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    if (endX - startX > 50) {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      showImage(currentIndex);
    } else if (startX - endX > 50) {
      currentIndex = (currentIndex + 1) % images.length;
      showImage(currentIndex);
    }
  });
});
