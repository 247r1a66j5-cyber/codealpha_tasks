const gallery = document.getElementById('gallery');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const lightbox = document.getElementById('lightbox');
const lightboxBackdrop = document.getElementById('lightboxBackdrop');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const filterButtons = document.querySelectorAll('.filter-btn');

const images = [
  {
    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    title: 'Forest Path',
    category: 'nature',
    caption: 'A quiet path through evergreen woods.'
  },
  {
    src: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    title: 'City Sunset',
    category: 'architecture',
    caption: 'Sunset lighting the cityscape in warm hues.'
  },
  {
    src: 'https://images.unsplash.com/photo-1526481280690-3bfa7568e9b5?auto=format&fit=crop&w=1200&q=80',
    title: 'Street Café',
    category: 'food',
    caption: 'Bright cafe tables ready for a cozy evening.'
  },
  {
    src: 'https://images.unsplash.com/photo-1519817650390-64a93db511aa?auto=format&fit=crop&w=1200&q=80',
    title: 'Mountain Lake',
    category: 'nature',
    caption: 'Still water reflecting towering peaks.'
  },
  {
    src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    title: 'Modern Tower',
    category: 'architecture',
    caption: 'Glass and steel against a bold blue sky.'
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    title: 'Breakfast Spread',
    category: 'food',
    caption: 'A colorful breakfast table with fresh fruits.'
  },
  {
    src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
    title: 'Coastal Village',
    category: 'travel',
    caption: 'Small houses perched above the sea.'
  },
  {
    src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
    title: 'Road Trip',
    category: 'travel',
    caption: 'A scenic route through rolling hills.'
  }
];

let currentIndex = 0;
let activeCategory = 'all';

const getFilteredImages = () => images.filter((img) => activeCategory === 'all' || img.category === activeCategory);

const buildGallery = () => {
  gallery.innerHTML = '';
  const filtered = getFilteredImages();

  filtered.forEach((image, index) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${image.src}" alt="${image.title}" loading="lazy" />
      <div class="card-info">
        <h3 class="card-title">${image.title}</h3>
        <p class="card-meta">${image.category}</p>
      </div>
    `;

    card.addEventListener('click', () => {
      currentIndex = index;
      openLightbox();
    });

    gallery.appendChild(card);
  });
};

const updateCategoryButtons = () => {
  filterButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === activeCategory);
  });
};

const openLightbox = () => {
  const filtered = getFilteredImages();
  const image = filtered[currentIndex] || filtered[0];

  if (!image) return;

  lightboxImage.src = image.src;
  lightboxTitle.textContent = image.title;
  lightboxCaption.textContent = image.caption;
  lightbox.classList.remove('hidden');
  lightbox.setAttribute('aria-hidden', 'false');
};

const closeLightbox = () => {
  lightbox.classList.add('hidden');
  lightbox.setAttribute('aria-hidden', 'true');
};

const showNext = () => {
  const filtered = getFilteredImages();
  currentIndex = (currentIndex + 1) % filtered.length;
  openLightbox();
};

const showPrev = () => {
  const filtered = getFilteredImages();
  currentIndex = (currentIndex - 1 + filtered.length) % filtered.length;
  openLightbox();
};

nextBtn.addEventListener('click', () => {
  showNext();
});

prevBtn.addEventListener('click', () => {
  showPrev();
});

lightboxNext.addEventListener('click', showNext);
lightboxPrev.addEventListener('click', showPrev);
lightboxClose.addEventListener('click', closeLightbox);
lightboxBackdrop.addEventListener('click', closeLightbox);

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.filter;
    currentIndex = 0;
    updateCategoryButtons();
    buildGallery();
  });
});

window.addEventListener('keydown', (event) => {
  if (lightbox.classList.contains('hidden')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowRight') showNext();
  if (event.key === 'ArrowLeft') showPrev();
});

buildGallery();
updateCategoryButtons();
