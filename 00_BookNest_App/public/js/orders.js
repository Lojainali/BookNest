// MODULE 7: My orders page (view orders, cancel a pending order, go to payment)
initPage();

function orderRow(order) {
  const actions = el('td');
  if (order.status === 'pending') {
    const pay = el('a', { className: 'button small order-pay', href: `pay.html?order=${order._id}`, textContent: 'Pay now' });
    const cancel = el('button', { type: 'button', className: 'small danger order-cancel', textContent: 'Cancel' });
    cancel.addEventListener('click', () => cancelOrder(order._id));
    actions.append(pay, ' ', cancel);
  }
  const books = order.items.map((i) => `${i.title} x${i.quantity}`).join(', ');
  return el('tr', { dataset: { testid: 'order-row', orderId: order._id } }, [
    el('td', { className: 'order-number', textContent: `#${order._id.slice(-6).toUpperCase()}` }),
    el('td', { className: 'order-items', textContent: books }),
    el('td', { className: 'order-total', textContent: money(order.total) }),
    el('td', {}, [el('span', { className: `status ${order.status} order-status`, textContent: order.status })]),
    actions,
  ]);
}

async function loadOrders() {
  const { ok, data } = await api('GET', '/orders');
  if (!ok) return;
  $('orders-empty').hidden = data.count > 0;
  $('orders-table').hidden = data.count === 0;
  $('orders-list').replaceChildren(...data.orders.map(orderRow));
}

async function cancelOrder(id) {
  hideMessage();
  const { ok, data } = await api('PATCH', `/orders/${id}/cancel`);
  showMessage(ok ? data.message : data.error, ok ? 'success' : 'error');
  loadOrders();
}

if (requireLogin()) loadOrders().then(pageReady);
