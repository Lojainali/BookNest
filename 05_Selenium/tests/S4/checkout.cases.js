// S4 - Module: Checkout - Selenium test design (EP + BVA)
// Rules: cart must not be empty | address 10-100 characters | city from the list |
//        phone 11 digits starting with 01 | shipping 50 EGP below 500, free from 500
// Seeded carts: sara 700 EGP, buyer499 499 EGP, buyer500 500 EGP, omar empty,
//               late has 4 x "The Alchemist" but only 3 are in stock
const ADDRESS = { address: '15 Tahrir Street, Downtown', city: 'Cairo', phone: '01012345678' };

module.exports = {
  student: 'S4',
  module: 'Checkout',
  page: 'checkout.html',
  cases: [
    {
      id: 'S4-SEL-11', technique: 'EP', title: 'Place an order with valid delivery details',
      user: 'sara', action: 'checkout', data: ADDRESS,
      expected: { page: 'pay.html', status: 'success', text: 'Order placed successfully', texts: { 'pay-order-total': '700.00 EGP' } },
    },
    {
      id: 'S4-SEL-12', technique: 'BVA', title: 'Address of 9 characters is rejected (just below minimum)',
      user: 'sara', action: 'checkout', data: { ...ADDRESS, address: '12 Nile S' },
      expected: { status: 'error', text: 'Address must be 10-100 characters' },
    },
    {
      id: 'S4-SEL-13', technique: 'BVA', title: 'Address of 10 characters is accepted (minimum)',
      user: 'sara', action: 'checkout', data: { ...ADDRESS, address: '12 Nile St' },
      expected: { page: 'pay.html', status: 'success', text: 'Order placed successfully' },
    },
    {
      id: 'S4-SEL-14', technique: 'BVA', title: 'Address of 100 characters is accepted (maximum)',
      user: 'sara', action: 'checkout', data: { ...ADDRESS, address: 'A'.repeat(100) },
      expected: { page: 'pay.html', status: 'success', text: 'Order placed successfully' },
    },
    {
      id: 'S4-SEL-15', technique: 'BVA', title: 'Address of 101 characters is rejected (just above maximum)',
      user: 'sara', action: 'checkout', data: { ...ADDRESS, address: 'A'.repeat(101) },
      expected: { status: 'error', text: 'Address must be 10-100 characters' },
    },
    {
      id: 'S4-SEL-16', technique: 'EP', title: 'No city chosen is rejected',
      user: 'sara', action: 'checkout', data: { ...ADDRESS, city: '' },
      expected: { status: 'error', text: 'Please choose a city' },
    },
    {
      id: 'S4-SEL-17', technique: 'EP', title: 'Checkout with an empty cart is rejected',
      user: 'omar', action: 'checkout', data: ADDRESS,
      expected: { status: 'error', text: 'Your cart is empty' },
    },
    {
      id: 'S4-SEL-18', technique: 'EP', title: 'Checkout is rejected when the stock dropped below the cart quantity',
      user: 'late', action: 'checkout', data: ADDRESS,
      expected: { status: 'error', text: 'Only 3 left in stock for "The Alchemist"' },
    },
    {
      id: 'S4-SEL-19', technique: 'BVA', title: 'Subtotal 499 EGP (just below 500) pays 50 EGP shipping',
      user: 'buyer499', action: 'checkout', data: ADDRESS,
      expected: { page: 'pay.html', status: 'success', text: 'total 549.00 EGP' },
    },
    {
      id: 'S4-SEL-20', technique: 'BVA', title: 'Subtotal 500 EGP (boundary) gets free shipping',
      user: 'buyer500', action: 'checkout', data: ADDRESS,
      expected: { page: 'pay.html', status: 'success', text: 'total 500.00 EGP' },
    },
  ],
};
