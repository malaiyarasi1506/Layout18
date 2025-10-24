const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});


// script.js
const readMoreBtn = document.getElementById('readMoreBtn');
const moreText = document.getElementById('moreText');
const shortText = document.getElementById('shortText');

readMoreBtn.addEventListener('click', () => {
  moreText.classList.toggle('hidden');
  if (moreText.classList.contains('hidden')) {
    readMoreBtn.textContent = 'Read More';
  } else {
    readMoreBtn.textContent = 'Show Less';
  }
});