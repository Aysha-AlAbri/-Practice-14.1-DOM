// Task 9: showHide (Medium)
// The button shows and hides the answer, and its text changes too.
//
// - Use the class "hidden" with classList.toggle.
// - Use classList.contains to choose the button text.
//
// Expected result:
// At the start the answer is hidden and the button says "Show answer".
// Click: the answer is visible and the button says "Hide answer".
// Click again: back to the start.

// your code
const answer = document.getElementById('answer');
const answerBtn = document.getElementById('answer-btn');

answerBtn.addEventListener('click', () => {
    answer.classList.toggle('hidden');

    if (answer.classList.contains('hidden')) {
        answerBtn.textContent = 'Show answer';
    } else {
        answerBtn.textContent = 'Hide answer';
    }
});
