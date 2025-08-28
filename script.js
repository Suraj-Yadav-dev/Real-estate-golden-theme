document.addEventListener('DOMContentLoaded', () => {
  const circle = document.querySelector('circle');
  const introScreen = document.getElementById('introScreen');
  const container = document.getElementById('container');

  // New selectors
  const real = document.querySelector('.eal');
  const state = document.querySelector('.state');
  const letterR = document.querySelector('.letter-r');
  const letterE = document.querySelector('.letter-e');

  // Animate circle stroke drawing (1.5s)
  circle.style.animation = 'drawCircle 1.5s forwards';

  setTimeout(() => {
    letterR.style.opacity = '1';
    letterE.style.opacity = '1';

    // Fade out circle
    circle.style.opacity = '0';

    // Calculate width of "eal" for precise R move
    const tempSpan = document.createElement('span');
    tempSpan.style.position = 'absolute';
    tempSpan.style.visibility = 'hidden';
    tempSpan.style.fontWeight = '700';
    tempSpan.style.fontSize = window.getComputedStyle(real).fontSize;
    tempSpan.style.fontFamily = window.getComputedStyle(real).fontFamily;
    tempSpan.textContent = 'eal';
    document.body.appendChild(tempSpan);
    const ealWidth = tempSpan.getBoundingClientRect().width;
    document.body.removeChild(tempSpan);

    const moveDistance = ealWidth + 4;

    setTimeout(() => {
      letterR.style.transform = `translateX(-${moveDistance}px)`;
    }, 200);

    setTimeout(() => {
      typeText(real, 'eal', 150);
    }, 600);

    setTimeout(() => {
      typeText(state, 'state', 150);
    }, 1500);

    // Fade out entire intro screen after animation completes
    setTimeout(() => {
      introScreen.classList.add('fadeout');
      setTimeout(() => {
        introScreen.style.display = 'none';
      }, 1500);
    }, 7000);
  }, 1600);

  // Hide R and E initially for smooth fade-in
  letterR.style.opacity = '0';
  letterE.style.opacity = '0';
  letterR.style.transform = 'translateX(0)';
  letterE.style.transform = 'none';

  function typeText(element, text, speed) {
    element.textContent = '';
    element.style.maxWidth = '0';

    let i = 0;
    const interval = setInterval(() => {
      element.textContent += text.charAt(i);
      element.style.maxWidth = element.scrollWidth + 2 + 'px';
      i++;
      if (i === text.length) clearInterval(interval);
    }, speed);
  }
});

// Existing scroll and navbar JS unchanged
window.addEventListener('scroll', () => {
  const whiteSection = document.querySelector('.white-section');
  if (!whiteSection) return;
  const sectionTop = whiteSection.getBoundingClientRect().top;
  const triggerPoint = window.innerHeight - 100;
  if (sectionTop < triggerPoint) whiteSection.classList.add('show');
});

const navbar = document.querySelector('.navbar');
const slideUp = document.querySelector('.slide-up');

window.addEventListener('scroll', () => {
  if (!slideUp) return;
  const rect = slideUp.getBoundingClientRect();
  if (rect.top <= 0) {
    navbar.classList.remove('dark');
    navbar.classList.add('light');
  } else {
    navbar.classList.remove('light');
    navbar.classList.add('dark');
  }
});
navbar.classList.add('dark');

document.addEventListener('DOMContentLoaded', () => {
  const footerYear = document.getElementById('footer-year');
  if (footerYear) footerYear.textContent = new Date().getFullYear();
});

// Load Lottie house animation
document.addEventListener("DOMContentLoaded", function () {
  lottie.loadAnimation({
    container: document.getElementById("houseAnimation"), // container to load into
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: "./assets/animation/house-animation.json" // path to your JSON file
  });
});
