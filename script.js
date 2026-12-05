const searchForm = document.querySelector('.nav-search');
const searchInput = document.querySelector('.search-input');
const categories = document.querySelector('#categories');
const cards = categories.querySelectorAll('.box');
const status = document.querySelector('.search-status');

function filterCategories() {
  const query = searchInput.value.trim().toLowerCase();
  let matches = 0;

  for (const card of cards) {
    const title = card.querySelector('h2').textContent.toLowerCase();
    card.hidden = !title.includes(query);
    if (!card.hidden) {
      matches++;
    }
  }

  status.textContent = query
    ? `${matches} of ${cards.length} categories match your search.`
    : '';
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  filterCategories();
  if (searchInput.value.trim()) {
    status.scrollIntoView({ block: 'start' });
  }
});

searchInput.addEventListener('input', () => {
  if (!searchInput.value.trim()) {
    filterCategories();
  }
});
