// S2 - Module: Notifications - Selenium test design (EP + BVA)
// Rules: "how many to show" limit is a whole number 1-50 (default 10) | mark one / all as read | delete
// Seeded: notify@booknest.test has 55 notifications (50 unread); sara has 3 (2 unread)
module.exports = {
  student: 'S2',
  module: 'Notifications',
  page: 'notifications.html',
  cases: [
    {
      id: 'S2-SEL-11', technique: 'EP', title: 'Page shows unread count and the default 10 newest notifications',
      user: 'notify', action: 'open', data: {},
      expected: { texts: { 'notif-unread': '50 unread', 'notif-shown': 'Showing 10 of 55' } },
    },
    {
      id: 'S2-SEL-12', technique: 'BVA', title: 'Limit 1 shows one notification (minimum)',
      user: 'notify', action: 'setLimit', data: { limit: '1' },
      expected: { texts: { 'notif-shown': 'Showing 1 of 55' }, counts: { '[data-testid="notification"]': 1 } },
    },
    {
      id: 'S2-SEL-13', technique: 'BVA', title: 'Limit 50 shows fifty notifications (maximum)',
      user: 'notify', action: 'setLimit', data: { limit: '50' },
      expected: { texts: { 'notif-shown': 'Showing 50 of 55' }, counts: { '[data-testid="notification"]': 50 } },
    },
    {
      id: 'S2-SEL-14', technique: 'BVA', title: 'Limit 51 is rejected (just above maximum)',
      user: 'notify', action: 'setLimit', data: { limit: '51' },
      expected: { status: 'error', text: 'Limit must be a whole number between 1 and 50' },
    },
    {
      id: 'S2-SEL-15', technique: 'BVA', title: 'Limit 0 is rejected (just below minimum)',
      user: 'notify', action: 'setLimit', data: { limit: '0' },
      expected: { status: 'error', text: 'Limit must be a whole number between 1 and 50' },
    },
    {
      id: 'S2-SEL-16', technique: 'EP', title: 'Limit written as text ("ten") is rejected',
      user: 'notify', action: 'setLimit', data: { limit: 'ten' },
      expected: { status: 'error', text: 'Limit must be a whole number between 1 and 50' },
    },
    {
      id: 'S2-SEL-17', technique: 'EP', title: 'Mark one unread notification as read',
      user: 'sara', action: 'markFirstRead', data: {},
      expected: { status: 'success', text: 'Notification marked as read', texts: { 'notif-unread': '1 unread' } },
    },
    {
      id: 'S2-SEL-18', technique: 'EP', title: 'Mark all notifications as read',
      user: 'sara', action: 'markAllRead', data: {},
      expected: { status: 'success', text: 'All notifications marked as read (2 updated)', texts: { 'notif-unread': '0 unread' } },
    },
    {
      id: 'S2-SEL-19', technique: 'EP', title: 'Delete a notification',
      user: 'sara', action: 'deleteFirst', data: {},
      expected: { status: 'success', text: 'Notification deleted', texts: { 'notif-shown': 'Showing 2 of 2' } },
    },
    {
      id: 'S2-SEL-20', technique: 'EP', title: 'Navbar badge shows the number of unread notifications',
      user: 'sara', action: 'openHome', data: {},
      expected: { texts: { 'nav-notif-count': '2' } },
    },
  ],
};
