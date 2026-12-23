// MODULE 12: Notifications page
initPage();

let lastGoodLimit = '10';

function notificationItem(n) {
  const actions = el('div');
  if (!n.read) {
    const read = el('button', { type: 'button', className: 'small notif-read', textContent: 'Mark as read' });
    read.addEventListener('click', () => markRead(n._id));
    actions.append(read, ' ');
  }
  const remove = el('button', { type: 'button', className: 'small danger notif-delete', textContent: 'Delete' });
  remove.addEventListener('click', () => deleteNotification(n._id));
  actions.append(remove);

  return el('div', {
    className: `list-item notification ${n.read ? 'read' : 'unread'}`,
    dataset: { testid: 'notification', id: n._id },
  }, [el('span', { className: 'notif-text', textContent: n.text }), actions]);
}

async function loadNotifications(limit) {
  const { ok, data } = await api('GET', `/notifications?limit=${encodeURIComponent(limit)}`);
  if (!ok) {
    showMessage(data.error, 'error');
    return false;
  }
  lastGoodLimit = limit;
  $('notif-unread').textContent = `${data.unread} unread`;
  $('notif-shown').textContent = `Showing ${data.shown} of ${data.total}`;
  $('notif-empty').hidden = data.total > 0;
  $('notif-list').replaceChildren(...data.notifications.map(notificationItem));
  updateNavCounts();
  return true;
}

async function markRead(id) {
  hideMessage();
  const { ok, data } = await api('PATCH', `/notifications/${id}/read`);
  showMessage(ok ? data.message : data.error, ok ? 'success' : 'error');
  loadNotifications(lastGoodLimit);
}

async function deleteNotification(id) {
  hideMessage();
  const { ok, data } = await api('DELETE', `/notifications/${id}`);
  showMessage(ok ? data.message : data.error, ok ? 'success' : 'error');
  loadNotifications(lastGoodLimit);
}

$('notif-form').addEventListener('submit', (event) => {
  event.preventDefault();
  hideMessage();
  loadNotifications(valueOf('notif-limit'));
});

$('notif-read-all').addEventListener('click', async () => {
  hideMessage();
  const { ok, data } = await api('PATCH', '/notifications/read-all');
  showMessage(ok ? `${data.message} (${data.updated} updated)` : data.error, ok ? 'success' : 'error');
  loadNotifications(lastGoodLimit);
});

if (requireLogin()) loadNotifications(lastGoodLimit).then(pageReady);
