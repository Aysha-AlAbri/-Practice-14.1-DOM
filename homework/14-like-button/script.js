// Task 14: likeButton (Medium)
// The user can like and unlike the post.
//
// - The post starts with 10 likes.
// - A click on a not liked post adds 1, the class "liked" and the text "Liked".
// - A click on a liked post removes 1, removes the class and shows "Like".
//
// Expected result:
// Click: 11 likes, red button "Liked".
// Click again: 10 likes, button "Like".

// your code
const likeBtn = document.getElementById('like-btn');
const likesDisplay = document.getElementById('likes');

let likes = 10;

likeBtn.addEventListener('click', () => {
    likeBtn.classList.toggle('liked');

    if (likeBtn.classList.contains('liked')) {
        likes++;
        likeBtn.textContent = 'Liked';
    } else {
        likes--;
        likeBtn.textContent = 'Like';
    }

    likesDisplay.textContent = likes;
});