// MODULE 7: Checkout page
initPage();

async function loadSummary() {
  const [{ data: cart }, { data: meta }] = await Promise.all([api('GET', '/cart'), api('GET', '/meta')]);
  $('summary-count').textContent = cart.count;
  $('summary-subtotal').textContent = money(cart.subtotal);
  $('summary-shipping').textContent = money(cart.shipping);
  $('summary-total').textContent = money(cart.total);
  for (const city of meta.cities) {
    $('checkout-city').append(el('option', { value: city, textContent: city }));
  }
}

$('checkout-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  hideMessage();
  const { ok, data } = await api('POST', '/orders', {
    address: valueOf('checkout-address'),
    city: valueOf('checkout-city'),
    phone: valueOf('checkout-phone'),
  });
  if (!ok) return showMessage(data.error, 'error');

  const number = data.order._id.slice(-6).toUpperCase();
  flash(`Order placed successfully. Order #${number}, total ${money(data.order.total)}`);
  location.href = `pay.html?order=${data.order._id}`;
});

if (requireLogin()) loadSummary().then(pageReady);
