const carousels = document.querySelectorAll('.carousel-container');

carousels.forEach(container => {
  const row = container.querySelector('.carousel-row');
  const leftBtn = container.querySelector('.carousel-btn.left');
  const rightBtn = container.querySelector('.carousel-btn.right');

  leftBtn.addEventListener('click', () => {
    row.scrollBy({ left: -250, behavior: 'smooth' });
  });

  rightBtn.addEventListener('click', () => {
    row.scrollBy({ left: 250, behavior: 'smooth' });
  });
});

