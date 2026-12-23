// S6 - Module: Payment - API test design (POST /api/orders/:id/pay, GET /api/orders/:id)
// {{nextYear}} is filled in when the test runs (same variable as in the Postman collection)
const { order } = require('../../api-helpers');

const CARD = {
  cardName: 'Sara Ahmed', cardNumber: '4111111111111111', expMonth: '10', expYear: '{{nextYear}}', cvv: '456',
};

module.exports = {
  student: 'S6',
  module: 'Payment',
  cases: [
    {
      id: 'S6-API-11', technique: 'EP', title: 'POST pay with a valid card returns 200 and a paid order',
      method: 'POST', path: `/api/orders/${order(1)}/pay`, user: 'sara', body: CARD,
      expected: { status: 200, json: { message: 'Payment successful', 'order.status': 'paid', 'order.payment.last4': '1111' }, match: { reference: '^PAY-' } },
    },
    {
      id: 'S6-API-12', technique: 'EP', negative: true, title: 'POST pay with the declined test card returns 402',
      method: 'POST', path: `/api/orders/${order(1)}/pay`, user: 'sara', body: { ...CARD, cardNumber: '4000000000000002' },
      expected: { status: 402, json: { error: 'Card declined by the bank' } },
    },
    {
      id: 'S6-API-13', technique: 'EP', negative: true, title: 'POST pay for another user\'s order returns 404',
      method: 'POST', path: `/api/orders/${order(4)}/pay`, user: 'sara', body: CARD,
      expected: { status: 404, json: { error: 'Order not found' } },
    },
    {
      id: 'S6-API-14', technique: 'EP', negative: true, title: 'POST pay for an order id that does not exist returns 404',
      method: 'POST', path: `/api/orders/${order(99)}/pay`, user: 'sara', body: CARD,
      expected: { status: 404, json: { error: 'Order not found' } },
    },
    {
      id: 'S6-API-15', technique: 'EP', negative: true, title: 'POST pay without a token returns 401',
      method: 'POST', path: `/api/orders/${order(1)}/pay`, body: CARD,
      expected: { status: 401, json: { error: 'Please log in first' } },
    },
    {
      id: 'S6-API-16', technique: 'EP', negative: true, title: 'POST pay for an already paid order returns 409',
      method: 'POST', path: `/api/orders/${order(2)}/pay`, user: 'sara', body: CARD,
      expected: { status: 409, json: { error: 'Order is already paid' } },
    },
    {
      id: 'S6-API-17', technique: 'BVA', title: 'Expiry month 2 (minimum + 1) returns 200',
      method: 'POST', path: `/api/orders/${order(1)}/pay`, user: 'sara', body: { ...CARD, expMonth: '2' },
      expected: { status: 200, json: { 'order.status': 'paid' } },
    },
    {
      id: 'S6-API-18', technique: 'EP', title: 'GET a paid order returns the saved payment (last 4 digits only)',
      method: 'GET', path: `/api/orders/${order(2)}`, user: 'sara',
      expected: { status: 200, json: { 'order.status': 'paid', 'order.payment.last4': '1111' } },
    },
    {
      id: 'S6-API-19', technique: 'BVA', negative: true, title: 'Name on card of 41 characters returns 400',
      method: 'POST', path: `/api/orders/${order(1)}/pay`, user: 'sara', body: { ...CARD, cardName: 'N'.repeat(41) },
      expected: { status: 400, json: { error: 'Name on card must be 3-40 characters' } },
    },
    {
      id: 'S6-API-20', technique: 'EP', negative: true, title: 'CVV with a letter returns 400',
      method: 'POST', path: `/api/orders/${order(1)}/pay`, user: 'sara', body: { ...CARD, cvv: '12a' },
      expected: { status: 400, json: { error: 'CVV must be exactly 3 digits' } },
    },
  ],
};
