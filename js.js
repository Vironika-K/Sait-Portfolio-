document.addEventListener('DOMContentLoaded', () => {
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.classList.add('scale-in');
    });

    item.addEventListener('mouseleave', () => {
      item.classList.remove('scale-in');
    });
  });
});