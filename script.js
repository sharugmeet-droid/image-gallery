// Array of image URLs
const images = [
  "https://picsum.photos/id/1015/400/300",
  "https://picsum.photos/id/1025/400/300",
  "https://picsum.photos/id/1035/400/300",
  "https://picsum.photos/id/1045/400/300",
  "https://picsum.photos/id/1055/400/300"
];

let currentIndex = 0;

// DOM Elements
const galleryImage = document.getElementById("gallery-image");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");

// Initialize gallery
function showImage(index) {
  if (index < 0) {
    currentIndex = images.length - 1; // Wrap around to last image
  } else if (index >= images.length) {
    currentIndex = 0; // Wrap around to first image
  } else {
    currentIndex = index;
  }
  galleryImage.src = images[currentIndex];
}

// Event listeners
prevButton.addEventListener("click", () => {
  showImage(currentIndex - 1);
});

nextButton.addEventListener("click", () => {
  showImage(currentIndex + 1);
});

// Display first image initially
showImage(currentIndex);
