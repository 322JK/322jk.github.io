document.documentElement.classList.add('js');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');
if (reducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  revealItems.forEach((item) => observer.observe(item));
}

const lightbox = document.createElement('dialog');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="关闭大图">关闭 / ESC</button><img alt="" />';
document.body.append(lightbox);
const lightboxImage = lightbox.querySelector('img');
const closeButton = lightbox.querySelector('button');

function closeLightbox() {
  lightbox.close();
  lightboxImage.removeAttribute('src');
}

closeButton.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightbox.addEventListener('close', () => lightboxImage.removeAttribute('src'));

document.querySelectorAll('.prose img, .project-card img, .detail-cover img').forEach((image) => {
  image.addEventListener('click', () => {
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightbox.showModal();
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && lightbox.open) closeLightbox();
});

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});
