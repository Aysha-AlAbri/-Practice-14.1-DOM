// Task 13: darkMode (Easy)
// The button switches the page between light and dark.
//
// - Select the body with document.querySelector("body").
// - Toggle the class "dark".
// - The button says "Dark mode" on a light page and "Light mode" on a dark page.
//
// Expected result:
// Click: the page is dark and the button says "Light mode".
// Click again: the page is light and the button says "Dark mode".

// your code
const body = document.querySelector('body');
const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    if (body.classList.contains('dark')) {
        themeBtn.textContent = 'Light mode';
    } else {
        themeBtn.textContent = 'Dark mode';
    }
});