// Task 11: colorButtons (Medium)
// Each button paints the box in its own color.
//
// - Select all buttons with querySelectorAll and add a listener to each one in a loop.
// - The button text is the color name, so you can use it as the value.
//
// Expected result:
// Click "green": the box is green and the paragraph shows "Color: green".
// The other buttons work the same way.

// your code
const box = document.getElementById('box');
const label = document.getElementById('label');
const colorBtn = document.querySelectorAll('.color-btn');

colorBtn.forEach(btn => {
    btn.addEventListener('click', () => {
        const color = btn.textContent;
        box.style.backgroundColor = color;
        label.textContent = `Color: ${color}`;
    });
});