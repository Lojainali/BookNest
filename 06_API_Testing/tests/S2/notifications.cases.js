// S2 - Module: Notifications - API test design (GET /api/notifications, PATCH .../read, PATCH read-all, DELETE)
const { notification } = require('../../api-helpers');

module.exports = {
  student: 'S2',
  module: 'Notifications',
  cases: [
    {
      id: 'S2-API-11', technique: 'EP', title: 'GET notifications returns total and unread counts',
      method: 'GET', path: '/api/notifications', user: 'sara',
      expected: { status: 200, json: { total: 3, unread: 2, shown: 3 } },
    },
    {
      id: 'S2-API-12', technique: 'BVA', title: 'limit=50 (maximum) returns 50 notifications',
      method: 'GET', path: '/api/notifications?limit=50', user: 'notify',
      expected: { status: 200, json: { shown: 50, total: 55 } },
    },
    {
      id: 'S2-API-13', technique: 'BVA', negative: true, title: 'limit=51 (maximum + 1) returns 400',
      method: 'GET', path: '/api/notifications?limit=51', user: 'notify',
      expected: { status: 400, json: { error: 'Limit must be a whole number between 1 and 50' } },
    },
    {
      id: 'S2-API-14', technique: 'BVA', negative: true, title: 'limit=0 (minimum - 1) returns 400',
      method: 'GET', path: '/api/notifications?limit=0', user: 'notify',
      expected: { status: 400, json: { error: 'Limit must be a whole number between 1 and 50' } },
    },
    {
      id: 'S2-API-15', technique: 'EP', negative: true, title: 'GET notifications without a token returns 401',
      method: 'GET', path: '/api/notifications',
      expected: { status: 401, json: { error: 'Please log in first' } },
    },
    {
      id: 'S2-API-16', technique: 'EP', title: 'PATCH read on my unread notification returns 200',
      method: 'PATCH', path: `/api/notifications/${notification(2)}/read`, user: 'sara',
      expected: { status: 200, json: { message: 'Notification marked as read', 'notification.read': true } },
    },
    {
      id: 'S2-API-17', technique: 'EP', negative: true, title: 'PATCH read on another user\'s notification returns 404',
      method: 'PATCH', path: `/api/notifications/${notification(4)}/read`, user: 'sara',
      expected: { status: 404, json: { error: 'Notification not found' } },
    },
    {
      id: 'S2-API-18', technique: 'EP', title: 'PATCH read-all marks the 2 unread notifications',
      method: 'PATCH', path: '/api/notifications/read-all', user: 'sara',
      expected: { status: 200, json: { message: 'All notifications marked as read', updated: 2 } },
    },
    {
      id: 'S2-API-19', technique: 'EP', title: 'DELETE my notification returns 200',
      method: 'DELETE', path: `/api/notifications/${notification(1)}`, user: 'sara',
      expected: { status: 200, json: { message: 'Notification deleted' } },
    },
    {
      id: 'S2-API-20', technique: 'EP', negative: true, title: 'DELETE an id that does not exist returns 404',
      method: 'DELETE', path: `/api/notifications/${notification(999)}`, user: 'sara',
      expected: { status: 404, json: { error: 'Notification not found' } },
    },
  ],
};
