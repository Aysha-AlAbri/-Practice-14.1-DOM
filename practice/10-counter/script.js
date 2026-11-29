// Task 10: counter (Medium)
// Make a counter with three buttons.
//
// - Keep the number in a variable outside the listeners.
// - "+" adds 1, "-" removes 1, "Reset" sets 0.
// - The number never goes below 0.
//
// Expected result:
// "+" three times shows 3, then "-" shows 2.
// "Reset" shows 0, and "-" keeps it at 0.

// your code
const countDisplay = document.getElementById('count');
const minusBtn = document.getElementById('minus');
const plusBtn = document.getElementById('plus');
const resetBtn = document.getElementById('reset');

let count = 0;
plusBtn.addEventListener('click', () => {
    count++;
    countDisplay.textContent = count;
});
minusBtn.addEventListener('click', () => {
    if (count > 0) {
        count--;
        countDisplay.textContent = count;
    }
});
resetBtn.addEventListener('click', () => {
    count = 0;
    countDisplay.textContent = count;
});
