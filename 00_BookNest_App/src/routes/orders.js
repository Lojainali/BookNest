// =====================================================================
// MODULE 7: Checkout (place / view / cancel orders)
// MODULE 8: Payment   (pay for a pending order with a test card)
// =====================================================================
const crypto = require('crypto');
const express = require('express');
const { Book, Order, Notification } = require('../models');
const {
  RULES, CITIES, DECLINED_TEST_CARD, cleanText, lengthError, phoneError, wholeNumberError, toNumber,
} = require('../validators');
const { requireAuth, isValidId } = require('../auth');
const { cartSummary } = require('./cart');

const router = express.Router();
router.use(requireAuth);

const orderNo = (order) => `#${order.id.slice(-6).toUpperCase()}`;
const money = (n) => `${n.toFixed(2)} EGP`;

// Returns the order only if it belongs to the logged-in user
async function findMyOrder(req) {
  if (!isValidId(req.params.id)) return null;
  return Order.findOne({ _id: req.params.id, user: req.user._id });
}

// ---------------- MODULE 7: Checkout ----------------
// POST /api/orders  { address, city, phone }  -> turns the cart into an order
router.post('/', async (req, res) => {
  const { address, city, phone } = req.body;
  if (req.user.cart.length === 0) return res.status(400).json({ error: 'Your cart is empty' });

  const error = lengthError(address, 'Address', RULES.address)
    || (CITIES.includes(city) ? null : 'Please choose a city')
    || phoneError(phone);
  if (error) return res.status(400).json({ error });

  const cart = await cartSummary(req.user);
  if (cart.items.length === 0) return res.status(400).json({ error: 'Your cart is empty' });
  const tooMany = cart.items.find((item) => item.quantity > item.stock);
  if (tooMany) {
    return res.status(400).json({ error: `Only ${tooMany.stock} left in stock for "${tooMany.title}"` });
  }

  for (const item of cart.items) {
    await Book.updateOne({ _id: item.bookId }, { $inc: { stock: -item.quantity } });
  }
  const order = await Order.create({
    user: req.user._id,
    items: cart.items.map((i) => ({ book: i.bookId, title: i.title, price: i.price, quantity: i.quantity })),
    subtotal: cart.subtotal, shipping: cart.shipping, total: cart.total,
    address: cleanText(address), city, phone: cleanText(phone), status: 'pending',
  });
  req.user.cart = [];
  await req.user.save();
  await Notification.create({ user: req.user._id, text: `Order ${orderNo(order)} placed. Total: ${money(order.total)}` });
  res.status(201).json({ message: 'Order placed successfully', order });
});

// GET /api/orders  -> my orders, newest first
router.get('/', async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ count: orders.length, orders });
});

// GET /api/orders/:id
router.get('/:id', async (req, res) => {
  const order = await findMyOrder(req);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json({ order });
});

// PATCH /api/orders/:id/cancel  -> only pending orders; the books go back to stock
router.patch('/:id/cancel', async (req, res) => {
  const order = await findMyOrder(req);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  if (order.status !== 'pending') return res.status(409).json({ error: 'Only pending orders can be cancelled' });

  for (const item of order.items) {
    await Book.updateOne({ _id: item.book }, { $inc: { stock: item.quantity } });
  }
  order.status = 'cancelled';
  await order.save();
  await Notification.create({ user: req.user._id, text: `Order ${orderNo(order)} was cancelled` });
  res.json({ message: 'Order cancelled', order });
});

// ---------------- MODULE 8: Payment ----------------
// POST /api/orders/:id/pay  { cardName, cardNumber, expMonth, expYear, cvv }
router.post('/:id/pay', async (req, res) => {
  const order = await findMyOrder(req);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  if (order.status === 'paid') return res.status(409).json({ error: 'Order is already paid' });
  if (order.status === 'cancelled') return res.status(409).json({ error: 'Cancelled orders cannot be paid' });

  const { cardName, expMonth, expYear } = req.body;
  const cardNumber = String(req.body.cardNumber ?? '').replace(/\s/g, ''); // "4111 1111 ..." is allowed
  const cvv = String(req.body.cvv ?? '').trim();
  const now = new Date();
  const thisYear = now.getFullYear();
  const thisMonth = now.getMonth() + 1;

  const error = lengthError(cardName, 'Name on card', RULES.cardName)
    || (/^\d{16}$/.test(cardNumber) ? null : 'Card number must be exactly 16 digits')
    || wholeNumberError(expMonth, 'Expiry month', RULES.expMonth)
    || wholeNumberError(expYear, 'Expiry year', { min: thisYear, max: thisYear + RULES.cardYearsAhead })
    || (toNumber(expYear) === thisYear && toNumber(expMonth) < thisMonth ? 'Card has expired' : null)
    || (/^\d{3}$/.test(cvv) ? null : 'CVV must be exactly 3 digits');
  if (error) return res.status(400).json({ error });

  if (cardNumber === DECLINED_TEST_CARD) return res.status(402).json({ error: 'Card declined by the bank' });

  const reference = `PAY-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  order.status = 'paid';
  order.payment = { cardName: cleanText(cardName), last4: cardNumber.slice(-4), reference, paidAt: now };
  await order.save();
  await Notification.create({ user: req.user._id, text: `Payment received for order ${orderNo(order)}` });
  res.json({ message: 'Payment successful', reference, order });
});

module.exports = router;
