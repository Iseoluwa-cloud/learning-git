// script.js

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');

    // Only scroll if the href points to an ID on the page
    if (targetId.startsWith('#') && targetId.length > 1) {
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth'
        });
      }
    }
  });
});

// Watch Now button alert
const watchNowBtn = document.querySelector('.btn');

watchNowBtn.addEventListener('click', function (e) {
  e.preventDefault();
  alert('Welcome to StreamFlix! Start watching your favorite movies now.');
});

// Movie card click effect
document.querySelectorAll('.movie-card').forEach(card => {
  card.addEventListener('click', function () {
    const title = this.querySelector('h3').textContent;
    alert(`You selected "${title}". Enjoy your movie!`);
  });
});

// Optional: Highlight navbar on scroll
window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.navbar');

  if (window.scrollY > 50) {
    navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
    navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
  } else {
    navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
    navbar.style.boxShadow = 'none';
  }
});

// Replace the previous movie card click code with this

document.querySelectorAll('.movie-card').forEach(card => {
  card.addEventListener('click', function () {
    const videoUrl = this.getAttribute('data-video');

    if (videoUrl) {
      // Open the video in a new browser tab
      window.open(videoUrl, '_blank');
    }
  });
});