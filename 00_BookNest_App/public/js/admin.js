// MODULE 11: Book management page (admins only)
initPage();

let editingId = null;

function bookRow(book) {
  const edit = el('button', { type: 'button', className: 'small secondary admin-edit', textContent: 'Edit' });
  const remove = el('button', { type: 'button', className: 'small danger admin-delete', textContent: 'Delete' });
  edit.addEventListener('click', () => startEdit(book));
  remove.addEventListener('click', () => deleteBook(book._id));

  return el('tr', { dataset: { testid: 'admin-book-row', bookId: book._id } }, [
    el('td', { className: 'admin-book-title', textContent: book.title }),
    el('td', { className: 'admin-book-author', textContent: book.author }),
    el('td', { className: 'admin-book-category', textContent: book.category }),
    el('td', { className: 'admin-book-price', textContent: money(book.price) }),
    el('td', { className: 'admin-book-stock', textContent: book.stock }),
    el('td', {}, [edit, ' ', remove]),
  ]);
}

async function loadBooks() {
  const { ok, data } = await api('GET', '/admin/books');
  if (!ok) {
    showMessage(data.error, 'error'); // e.g. "Admins only"
    $('admin-section').hidden = true;
    return;
  }
  $('admin-section').hidden = false;
  $('admin-count').textContent = data.count;
  $('admin-books').replaceChildren(...data.books.map(bookRow));
}

async function loadCategories() {
  const { data } = await api('GET', '/meta');
  for (const category of data.categories) {
    $('admin-category').append(el('option', { value: category, textContent: category }));
  }
}

function startEdit(book) {
  hideMessage();
  editingId = book._id;
  $('admin-title').value = book.title;
  $('admin-author').value = book.author;
  $('admin-category').value = book.category;
  $('admin-price').value = book.price;
  $('admin-stock').value = book.stock;
  $('admin-description').value = book.description;
  $('admin-form-title').textContent = 'Edit book';
  $('admin-submit').textContent = 'Save changes';
  $('admin-cancel').hidden = false;
  window.scrollTo(0, 0);
}

function stopEdit() {
  editingId = null;
  $('admin-form').reset();
  $('admin-form-title').textContent = 'Add a new book';
  $('admin-submit').textContent = 'Add book';
  $('admin-cancel').hidden = true;
}

async function deleteBook(id) {
  hideMessage();
  const { ok, data } = await api('DELETE', `/admin/books/${id}`);
  showMessage(ok ? data.message : data.error, ok ? 'success' : 'error');
  if (editingId === id) stopEdit();
  loadBooks();
}

$('admin-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  hideMessage();
  const body = {
    title: valueOf('admin-title'),
    author: valueOf('admin-author'),
    category: valueOf('admin-category'),
    price: valueOf('admin-price'),
    stock: valueOf('admin-stock'),
    description: valueOf('admin-description'),
  };
  const { ok, data } = editingId
    ? await api('PUT', `/admin/books/${editingId}`, body)
    : await api('POST', '/admin/books', body);
  if (!ok) return showMessage(data.error, 'error');
  showMessage(data.message);
  stopEdit();
  loadBooks();
});

$('admin-cancel').addEventListener('click', stopEdit);

if (requireLogin()) Promise.all([loadCategories(), loadBooks()]).then(pageReady);
