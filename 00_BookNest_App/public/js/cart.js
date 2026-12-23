// MODULE 6: Cart page
initPage();

function cartRow(item) {
  const qty = el('input', { className: 'cart-qty', type: 'text', value: item.quantity });
  const update = el('button', { type: 'button', className: 'small cart-update', textContent: 'Update' });
  const remove = el('button', { type: 'button', className: 'small danger cart-remove', textContent: 'Remove' });
  update.addEventListener('click', () => changeQuantity(item.bookId, qty.value));
  remove.addEventListener('click', () => removeItem(item.bookId));

  return el('tr', { dataset: { testid: 'cart-row', bookId: item.bookId } }, [
    el('td', {}, [el('a', { className: 'cart-title', href: `book.html?id=${item.bookId}`, textContent: item.title })]),
    el('td', { className: 'cart-price', textContent: money(item.price) }),
    el('td', {}, [qty, ' ', update]),
    el('td', { className: 'cart-line-total', textContent: money(item.lineTotal) }),
    el('td', {}, [remove]),
  ]);
}

function showCart(cart) {
  const empty = cart.items.length === 0;
  $('cart-empty').hidden = !empty;
  $('cart-section').hidden = empty;
  $('cart-items').replaceChildren(...cart.items.map(cartRow));
  $('cart-count').textContent = cart.count;
  $('cart-subtotal').textContent = money(cart.subtotal);
  $('cart-shipping').textContent = money(cart.shipping);
  $('cart-total').textContent = money(cart.total);
  updateNavCounts();
}

async function loadCart() {
  const { ok, data } = await api('GET', '/cart');
  if (ok) showCart(data);
}

async function changeQuantity(bookId, quantity) {
  hideMessage();
  const { ok, data } = await api('PATCH', `/cart/${bookId}`, { quantity });
  if (!ok) {
    showMessage(data.error, 'error');
    return loadCart(); // put the old quantity back
  }
  showMessage(data.message);
  showCart(data.cart);
}

async function removeItem(bookId) {
  hideMessage();
  const { ok, data } = await api('DELETE', `/cart/${bookId}`);
  if (!ok) return showMessage(data.error, 'error');
  showMessage(data.message);
  showCart(data.cart);
}

if (requireLogin()) loadCart().then(pageReady);
