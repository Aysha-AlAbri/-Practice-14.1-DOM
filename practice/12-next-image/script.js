// Task 12: nextImage (Medium)
// The button shows the next picture. After the last one it starts again.
//
// - Keep the current index in a variable.
// - Change src and alt, and show "1 / 3" style text.
// - After the last picture go back to index 0.
//
// Expected result:
// First click: Mouse and "2 / 3".
// Second click: Monitor and "3 / 3".
// Third click: Keyboard and "1 / 3".

const images = [
  { src: "images/keyboard.svg", alt: "Keyboard" },
  { src: "images/mouse.svg", alt: "Mouse" },
  { src: "images/monitor.svg", alt: "Monitor" },
];

// your code
const photo = document.getElementById('photo');
const position = document.getElementById('position');
const nextBtn = document.getElementById('next');
let currentIndex = 0;

nextBtn.addEventListener('click', () => {
  currentIndex++;

  if (currentIndex >= images.length) {
    currentIndex = 0;
  }
  photo.src = images[currentIndex].src;
  photo.alt = images[currentIndex].alt;
  position.textContent = `${currentIndex + 1} / ${images.length}`;
});