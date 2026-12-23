// S4 - Module: Checkout - API test design (POST/GET /api/orders, GET /api/orders/:id, PATCH /api/orders/:id/cancel)
const { order } = require('../../api-helpers');

const ADDRESS = { address: '22 Zamalek Street, Cairo', city: 'Giza', phone: '01098765432' };

module.exports = {
  student: 'S4',
  module: 'Checkout',
  cases: [
    {
      id: 'S4-API-11', technique: 'EP', title: 'POST order with a full cart returns 201 and a pending order',
      method: 'POST', path: '/api/orders', user: 'sara', body: ADDRESS,
      expected: { status: 201, json: { message: 'Order placed successfully', 'order.status': 'pending', 'order.total': 700 } },
    },
    {
      id: 'S4-API-12', technique: 'BVA', title: 'Order with subtotal 499 includes 50 EGP shipping',
      method: 'POST', path: '/api/orders', user: 'buyer499', body: ADDRESS,
      expected: { status: 201, json: { 'order.shipping': 50, 'order.total': 549 } },
    },
    {
      id: 'S4-API-13', technique: 'EP', negative: true, title: 'POST order with an empty cart returns 400',
      method: 'POST', path: '/api/orders', user: 'omar', body: ADDRESS,
      expected: { status: 400, json: { error: 'Your cart is empty' } },
    },
    {
      id: 'S4-API-14', technique: 'EP', negative: true, title: 'POST order with a city outside the list returns 400',
      method: 'POST', path: '/api/orders', user: 'sara', body: { ...ADDRESS, city: 'Paris' },
      expected: { status: 400, json: { error: 'Please choose a city' } },
    },
    {
      id: 'S4-API-15', technique: 'EP', negative: true, title: 'POST order without a token returns 401',
      method: 'POST', path: '/api/orders', body: ADDRESS,
      expected: { status: 401, json: { error: 'Please log in first' } },
    },
    {
      id: 'S4-API-16', technique: 'EP', title: 'GET my orders returns 3 orders',
      method: 'GET', path: '/api/orders', user: 'sara',
      expected: { status: 200, json: { count: 3 } },
    },
    {
      id: 'S4-API-17', technique: 'EP', title: 'GET one of my orders returns its status and total',
      method: 'GET', path: `/api/orders/${order(1)}`, user: 'sara',
      expected: { status: 200, json: { 'order.status': 'pending', 'order.total': 230 } },
    },
    {
      id: 'S4-API-18', technique: 'EP', negative: true, title: 'GET another user\'s order returns 404',
      method: 'GET', path: `/api/orders/${order(4)}`, user: 'sara',
      expected: { status: 404, json: { error: 'Order not found' } },
    },
    {
      id: 'S4-API-19', technique: 'EP', title: 'PATCH cancel a pending order returns 200',
      method: 'PATCH', path: `/api/orders/${order(1)}/cancel`, user: 'sara',
      expected: { status: 200, json: { message: 'Order cancelled', 'order.status': 'cancelled' } },
    },
    {
      id: 'S4-API-20', technique: 'EP', negative: true, title: 'PATCH cancel a paid order returns 409',
      method: 'PATCH', path: `/api/orders/${order(2)}/cancel`, user: 'sara',
      expected: { status: 409, json: { error: 'Only pending orders can be cancelled' } },
    },
  ],
};
