// MODULE 5: Search books (home page)
initPage();

function bookCard(book) {
  return el('div', { className: 'book-card', dataset: { testid: 'book-card', bookId: book._id } }, [
    el('a', { className: 'book-title', href: `book.html?id=${book._id}`, textContent: book.title }),
    el('div', { className: 'book-author muted', textContent: book.author }),
    el('span', { className: 'book-category tag', textContent: book.category }),
    el('div', { className: 'book-price', textContent: money(book.price) }),
    el('div', { className: 'book-stock muted', textContent: book.stock > 0 ? `In stock: ${book.stock}` : 'Out of stock' }),
  ]);
}

async function search() {
  const params = new URLSearchParams();
  if (valueOf('search-text')) params.set('q', valueOf('search-text'));
  if (valueOf('search-category')) params.set('category', valueOf('search-category'));
  if (valueOf('search-min')) params.set('minPrice', valueOf('search-min'));
  if (valueOf('search-max')) params.set('maxPrice', valueOf('search-max'));

  const { ok, data } = await api('GET', `/books?${params}`);
  if (!ok) {
    showMessage(data.error, 'error');
    $('result-count').textContent = '';
    $('results').replaceChildren();
    return;
  }
  const words = data.count === 1 ? '1 book found' : `${data.count} books found`;
  $('result-count').textContent = data.count === 0 ? 'No books found' : words;
  $('results').replaceChildren(...data.books.map(bookCard));
}

async function loadCategories() {
  const { data } = await api('GET', '/meta');
  for (const category of data.categories) {
    $('search-category').append(el('option', { value: category, textContent: category }));
  }
}

$('search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  hideMessage();
  search();
});

$('search-clear').addEventListener('click', () => {
  $('search-form').reset();
  hideMessage();
  search();
});

Promise.all([loadCategories(), search()]).then(pageReady);
