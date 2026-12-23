// MODULE 10: Wishlist page
initPage();

function wishlistItem(book) {
  const move = el('button', { type: 'button', className: 'small wishlist-move', textContent: 'Move to cart' });
  const remove = el('button', { type: 'button', className: 'small danger wishlist-remove', textContent: 'Remove' });
  move.addEventListener('click', () => moveToCart(book._id));
  remove.addEventListener('click', () => removeBook(book._id));

  return el('div', { className: 'list-item', dataset: { testid: 'wishlist-item', bookId: book._id } }, [
    el('div', {}, [
      el('a', { className: 'wishlist-title', href: `book.html?id=${book._id}`, textContent: book.title }),
      el('div', { className: 'wishlist-price muted', textContent: money(book.price) }),
    ]),
    el('div', {}, [move, ' ', remove]),
  ]);
}

async function loadWishlist() {
  const { ok, data } = await api('GET', '/wishlist');
  if (!ok) return;
  $('wishlist-count').textContent = `${data.count} / ${data.max} books`;
  $('wishlist-empty').hidden = data.count > 0;
  $('wishlist-items').replaceChildren(...data.books.map(wishlistItem));
}

async function moveToCart(bookId) {
  hideMessage();
  const { ok, data } = await api('POST', `/wishlist/${bookId}/move-to-cart`);
  showMessage(ok ? data.message : data.error, ok ? 'success' : 'error');
  loadWishlist();
  updateNavCounts();
}

async function removeBook(bookId) {
  hideMessage();
  const { ok, data } = await api('DELETE', `/wishlist/${bookId}`);
  showMessage(ok ? data.message : data.error, ok ? 'success' : 'error');
  loadWishlist();
}

if (requireLogin()) loadWishlist().then(pageReady);
