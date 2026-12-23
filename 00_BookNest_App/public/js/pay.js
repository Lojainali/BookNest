// MODULE 8: Payment page (pay.html?order=<id>)
initPage();

const orderId = queryParam('order') || '';

function showOrder(order) {
  $('pay-order-number').textContent = `#${order._id.slice(-6).toUpperCase()}`;
  $('pay-order-total').textContent = money(order.total);
  $('pay-order-status').textContent = order.status;
  $('pay-order-status').className = `status ${order.status}`;
}

async function loadOrder() {
  const { ok, data } = await api('GET', `/orders/${encodeURIComponent(orderId)}`);
  if (!ok) return showMessage(data.error, 'error');
  showOrder(data.order);
}

$('pay-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  hideMessage();
  const { ok, data } = await api('POST', `/orders/${encodeURIComponent(orderId)}/pay`, {
    cardName: valueOf('pay-name'),
    cardNumber: valueOf('pay-card'),
    expMonth: valueOf('pay-month'),
    expYear: valueOf('pay-year'),
    cvv: valueOf('pay-cvv'),
  });
  if (!ok) return showMessage(data.error, 'error');
  showOrder(data.order);
  showMessage(`Payment successful. Reference: ${data.reference}`);
  updateNavCounts();
});

if (requireLogin()) loadOrder().then(pageReady);
