const starsContainer = document.querySelector('.stars');

for (let i = 0; i < 20; i++) {
  const star = document.createElement('span');
  star.innerHTML = '+';
  star.style.left = Math.random() * 100 + 'vw';
  star.style.top = Math.random() * 100 + 'vh';
  star.style.animationDuration = (Math.random() * 5 + 3) + 's';
  starsContainer.appendChild(star);
}

const reveals = document.querySelectorAll('.reveal-left, .reveal-right');

window.addEventListener('scroll', () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add('reveal-active');
    }
  });
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
  
      const targetId = this.getAttribute('href');
      const targetEl = document.querySelector(targetId);
  
      if (targetEl) {
        window.scrollTo({
          top: targetEl.offsetTop - 20, // jarak dikit dari atas
          behavior: 'smooth'
        });
      }
    });
  });

  