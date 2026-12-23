// Book details page: add to cart (MODULE 6), add to wishlist (MODULE 10), reviews (MODULE 9)
initPage();

const bookId = queryParam('id') || '';
let editingReviewId = null;

async function loadBook() {
  const { ok, data } = await api('GET', `/books/${encodeURIComponent(bookId)}`);
  if (!ok) {
    showMessage(data.error, 'error');
    return;
  }
  const { book } = data;
  document.title = `${book.title} - BookNest`;
  $('book-title').textContent = book.title;
  $('book-author').textContent = book.author;
  $('book-category').textContent = book.category;
  $('book-description').textContent = book.description;
  $('book-price').textContent = money(book.price);
  $('book-stock').textContent = book.stock > 0 ? `In stock: ${book.stock}` : 'Out of stock';
  $('book-section').hidden = false;
  $('reviews-section').hidden = false;
  await loadReviews();
}

function stars(rating) {
  return '★'.repeat(rating) + '☆'.repeat(5 - rating);
}

function reviewItem(review) {
  const user = currentUser();
  const item = el('div', { className: 'review', dataset: { testid: 'review', reviewId: review._id } }, [
    el('div', {}, [
      el('span', { className: 'stars review-rating', textContent: stars(review.rating), title: `${review.rating}/5` }),
      ' ',
      el('strong', { className: 'review-user', textContent: review.userName }),
    ]),
    el('div', { className: 'review-comment', textContent: review.comment }),
  ]);
  if (user && review.user === user.id) {
    const edit = el('button', { type: 'button', className: 'small secondary review-edit', textContent: 'Edit' });
    const remove = el('button', { type: 'button', className: 'small danger review-delete', textContent: 'Delete' });
    edit.addEventListener('click', () => startEdit(review));
    remove.addEventListener('click', () => deleteReview(review._id));
    item.append(el('div', {}, [edit, ' ', remove]));
  }
  return item;
}

async function loadReviews() {
  const { ok, data } = await api('GET', `/books/${bookId}/reviews`);
  if (!ok) return;
  $('avg-rating').textContent = data.average;
  $('review-count').textContent = data.count;
  $('reviews').replaceChildren(...data.reviews.map(reviewItem));
}

function startEdit(review) {
  editingReviewId = review._id;
  $('review-rating').value = review.rating;
  $('review-comment').value = review.comment;
  $('review-form-title').textContent = 'Edit your review';
  $('review-submit').textContent = 'Update review';
  $('review-cancel-edit').hidden = false;
}

function stopEdit() {
  editingReviewId = null;
  $('review-form').reset();
  $('review-form-title').textContent = 'Write a review';
  $('review-submit').textContent = 'Post review';
  $('review-cancel-edit').hidden = true;
}

async function deleteReview(id) {
  hideMessage();
  const { ok, data } = await api('DELETE', `/reviews/${id}`);
  showMessage(ok ? data.message : data.error, ok ? 'success' : 'error');
  if (ok) loadReviews();
}

// Pages that change data need a logged-in user
function loggedInOrMessage() {
  if (currentUser()) return true;
  showMessage('Please log in first', 'error');
  return false;
}

$('add-to-cart').addEventListener('click', async () => {
  hideMessage();
  if (!loggedInOrMessage()) return;
  const { ok, data } = await api('POST', '/cart', { bookId, quantity: valueOf('cart-qty') });
  if (!ok) return showMessage(data.error, 'error');
  showMessage(`${data.message}. Cart now has ${data.cart.count} item(s).`);
  updateNavCounts();
});

$('add-to-wishlist').addEventListener('click', async () => {
  hideMessage();
  if (!loggedInOrMessage()) return;
  const { ok, data } = await api('POST', '/wishlist', { bookId });
  if (!ok) return showMessage(data.error, 'error');
  showMessage(`${data.message} (${data.count}/20)`);
});

$('review-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  hideMessage();
  if (!loggedInOrMessage()) return;
  const body = { rating: valueOf('review-rating'), comment: valueOf('review-comment') };
  const { ok, data } = editingReviewId
    ? await api('PUT', `/reviews/${editingReviewId}`, body)
    : await api('POST', `/books/${bookId}/reviews`, body);
  if (!ok) return showMessage(data.error, 'error');
  showMessage(data.message);
  stopEdit();
  loadReviews();
});

$('review-cancel-edit').addEventListener('click', stopEdit);

loadBook().then(pageReady);
