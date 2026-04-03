// Select DOM elements
const thumbnails = document.querySelectorAll(".thumbnail");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeBtn = document.getElementById("closeBtn");

// Open on Thumbnail Click
thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener("click", function () {
    // Grab the high-res image URL from the custom data attribute
    const largeImgUrl = this.getAttribute("data-large");

    // Update the src of the image
    lightboxImg.src = largeImgUrl;

    // Add the 'active' class to fade it in and show to the user
    lightbox.classList.add("active");
  });
});

// Close on Close Button Click
function closeLightbox() {
  lightbox.classList.remove("active");
  // clear the image src so it doesn't show the same old image next time
  setTimeout(() => {
    if (!lightbox.classList.contains("active")) {
      lightboxImg.src = "";
    }
  }, 300);
}

closeBtn.addEventListener("click", closeLightbox);

// close if cicked outside the image
lightbox.addEventListener("click", function (event) {
  // Check if the click happened background and not on the image
  if (event.target === lightbox) {
    closeLightbox();
  }
});

// 5. close with the ecs key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && lightbox.classList.contains("active")) {
    closeLightbox();
  }
});
