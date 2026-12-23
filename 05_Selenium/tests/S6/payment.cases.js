// S6 - Module: Payment - Selenium test design (EP + BVA)
// Rules: name on card 3-40 | card number exactly 16 digits | expiry month 1-12 |
//        expiry year from this year to this year + 10 | CVV exactly 3 digits |
//        test card 4000 0000 0000 0002 is declined | only pending orders can be paid
// Seeded orders of sara: order 1 pending (230 EGP), order 2 paid, order 3 cancelled
const { order } = require('../../helpers');

const YEAR = new Date().getFullYear();
const CARD = {
  orderId: order(1), name: 'Sara Ahmed', card: '4111 1111 1111 1111', month: '12', year: String(YEAR + 1), cvv: '123',
};

module.exports = {
  student: 'S6',
  module: 'Payment',
  page: 'pay.html',
  cases: [
    {
      id: 'S6-SEL-11', technique: 'EP', title: 'Pay a pending order with a valid card',
      user: 'sara', action: 'pay', data: CARD,
      expected: { status: 'success', text: 'Payment successful. Reference: PAY-', texts: { 'pay-order-status': 'Paid' } },
    },
    {
      id: 'S6-SEL-12', technique: 'EP', title: 'Declined test card is refused by the bank',
      user: 'sara', action: 'pay', data: { ...CARD, card: '4000 0000 0000 0002' },
      expected: { status: 'error', text: 'Card declined by the bank' },
    },
    {
      id: 'S6-SEL-13', technique: 'BVA', title: 'Card number of 15 digits is rejected (just below 16)',
      user: 'sara', action: 'pay', data: { ...CARD, card: '411111111111111' },
      expected: { status: 'error', text: 'Card number must be exactly 16 digits' },
    },
    {
      id: 'S6-SEL-14', technique: 'BVA', title: 'Card number of 17 digits is rejected (just above 16)',
      user: 'sara', action: 'pay', data: { ...CARD, card: '41111111111111111' },
      expected: { status: 'error', text: 'Card number must be exactly 16 digits' },
    },
    {
      id: 'S6-SEL-15', technique: 'BVA', title: 'Expiry month 0 is rejected (just below minimum)',
      user: 'sara', action: 'pay', data: { ...CARD, month: '0' },
      expected: { status: 'error', text: 'Expiry month must be a whole number between 1 and 12' },
    },
    {
      id: 'S6-SEL-16', technique: 'BVA', title: 'Expiry month 13 is rejected (just above maximum)',
      user: 'sara', action: 'pay', data: { ...CARD, month: '13' },
      expected: { status: 'error', text: 'Expiry month must be a whole number between 1 and 12' },
    },
    {
      id: 'S6-SEL-17', technique: 'BVA', title: 'Expiry year = last year is rejected (just below this year)',
      user: 'sara', action: 'pay', data: { ...CARD, year: String(YEAR - 1) },
      expected: { status: 'error', text: `Expiry year must be a whole number between ${YEAR} and ${YEAR + 10}` },
    },
    {
      id: 'S6-SEL-18', technique: 'BVA', title: 'Expiry year = this year + 11 is rejected (just above maximum)',
      user: 'sara', action: 'pay', data: { ...CARD, year: String(YEAR + 11) },
      expected: { status: 'error', text: `Expiry year must be a whole number between ${YEAR} and ${YEAR + 10}` },
    },
    {
      id: 'S6-SEL-19', technique: 'BVA', title: 'CVV of 2 digits is rejected (just below 3)',
      user: 'sara', action: 'pay', data: { ...CARD, cvv: '12' },
      expected: { status: 'error', text: 'CVV must be exactly 3 digits' },
    },
    {
      id: 'S6-SEL-20', technique: 'EP', title: 'An order that is already paid cannot be paid again',
      user: 'sara', action: 'pay', data: { ...CARD, orderId: order(2) },
      expected: { status: 'error', text: 'Order is already paid' },
    },
  ],
};
