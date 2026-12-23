// =====================================================================
// seed.js - fixed test data. resetDatabase() wipes BookNest's collections
// and inserts exactly the same data every time, so every test case
// starts from a known state (used by POST /api/test/reset).
//
// Run it by hand:  npm run reset-data
// =====================================================================
const { User, Session, Book, Order, Review, Notification } = require('./models');
const { hashPassword, minutesFromNow } = require('./auth');

// Fixed, readable ids: b...01 = book 1, a...01 = user 1, c...01 = order 1 ...
const id = (letter, n) => letter + String(n).padStart(23, '0');
const bookId = (n) => id('b', n);
const userId = (n) => id('a', n);
const orderId = (n) => id('c', n);
const reviewId = (n) => id('d', n);
const notificationId = (n) => id('e', n);

const BOOKS = [
  // [n, title, author, category, price, stock]
  [1, 'Clean Code', 'Robert C. Martin', 'Programming', 350, 25],
  [2, 'The Pragmatic Programmer', 'David Thomas', 'Programming', 420, 10],
  [3, 'Atomic Habits', 'James Clear', 'Self-Help', 180, 40],
  [4, 'Sapiens', 'Yuval Noah Harari', 'History', 260, 15],
  [5, 'The Alchemist', 'Paulo Coelho', 'Fiction', 120, 3],
  [6, '1984', 'George Orwell', 'Fiction', 95, 0],
  [7, 'A Brief History of Time', 'Stephen Hawking', 'Science', 210, 12],
  [8, 'Deep Work', 'Cal Newport', 'Self-Help', 160, 20],
  [9, 'Introduction to Algorithms', 'Thomas H. Cormen', 'Programming', 999, 5],
  [10, 'The Complete Atlas of the World', 'DK Publishing', 'History', 1000, 2],
  [11, 'The Little Prince', 'Antoine de Saint-Exupery', 'Fiction', 85, 30],
  [12, 'Design Patterns', 'Erich Gamma', 'Programming', 499, 7],
  [13, 'Code Complete', 'Steve McConnell', 'Programming', 500, 6],
  [14, 'Refactoring', 'Martin Fowler', 'Programming', 501, 8],
  [15, 'The Hobbit', 'J.R.R. Tolkien', 'Fiction', 150, 30],
  [16, 'Cosmos', 'Carl Sagan', 'Science', 230, 9],
  [17, 'Rich Dad Poor Dad', 'Robert Kiyosaki', 'Self-Help', 140, 22],
  [18, 'Guns, Germs, and Steel', 'Jared Diamond', 'History', 280, 6],
  [19, 'The Great Gatsby', 'F. Scott Fitzgerald', 'Fiction', 110, 18],
  [20, 'Thinking, Fast and Slow', 'Daniel Kahneman', 'Self-Help', 250, 14],
  [21, 'Eloquent JavaScript', 'Marijn Haverbeke', 'Programming', 300, 9],
  [22, 'The Selfish Gene', 'Richard Dawkins', 'Science', 240, 11],
  [23, 'The Silk Roads', 'Peter Frankopan', 'History', 270, 10],
  [24, 'Pride and Prejudice', 'Jane Austen', 'Fiction', 90, 25],
];

// Test accounts (also listed in README.txt). key: [n, name, email, password, extra fields]
const USERS = {
  sara:      [1, 'Sara Ahmed', 'sara@booknest.test', 'Sara1234', { phone: '01012345678', bio: 'I love programming books.' }],
  omar:      [2, 'Omar Hassan', 'omar@booknest.test', 'Omar2026Omar2026Omar', { phone: '01198765432' }],
  admin:     [3, 'Admin User', 'admin@booknest.test', 'Admin1234', { role: 'admin', age: 30 }],
  three:     [4, 'Three Tries', 'three@booknest.test', 'Three1234', { failedLogins: 3 }],
  four:      [5, 'Four Tries', 'four@booknest.test', 'Four1234', { failedLogins: 4 }],
  locked:    [6, 'Locked User', 'locked@booknest.test', 'Locked123', { failedLogins: 5 }],
  reset:     [7, 'Reset User', 'reset@booknest.test', 'Reset1234', { resetCode: '246810' }],
  expired:   [8, 'Expired Code', 'expired@booknest.test', 'Expired123', { resetCode: '135790' }],
  wish19:    [9, 'Wish Nineteen', 'wish19@booknest.test', 'Wish1234', {}],
  wish20:    [10, 'Wish Twenty', 'wish20@booknest.test', 'Wish1234', {}],
  notify:    [11, 'Nour Notify', 'notify@booknest.test', 'Notify123', {}],
  buyer499:  [12, 'Buyer FourNineNine', 'buyer499@booknest.test', 'Buyer1234', {}],
  buyer500:  [13, 'Buyer FiveHundred', 'buyer500@booknest.test', 'Buyer1234', {}],
  buyer501:  [14, 'Buyer FiveZeroOne', 'buyer501@booknest.test', 'Buyer1234', {}],
  late:      [15, 'Late Buyer', 'late@booknest.test', 'Late1234', {}],
};

// Hashing is slow on purpose, so each password is hashed only once per server run
const hashCache = new Map();
function cachedHash(password) {
  if (!hashCache.has(password)) hashCache.set(password, hashPassword(password));
  return hashCache.get(password);
}

function buildUsers() {
  const minutesAgo = (m) => new Date(Date.now() - m * 60 * 1000);
  const users = Object.values(USERS).map(([n, name, email, password, extra]) => ({
    _id: userId(n), name, email, passwordHash: cachedHash(password),
    age: 21, phone: '', bio: '', role: 'user', failedLogins: 0, cart: [], wishlist: [],
    ...extra,
  }));
  const byEmail = (email) => users.find((u) => u.email === email);

  byEmail('sara@booknest.test').cart = [{ book: bookId(1), quantity: 2 }];        // 700 EGP
  byEmail('sara@booknest.test').wishlist = [bookId(2), bookId(4)];
  byEmail('reset@booknest.test').resetCodeExpires = minutesFromNow(10);           // valid code
  byEmail('expired@booknest.test').resetCodeExpires = minutesAgo(1);              // expired code
  byEmail('wish19@booknest.test').wishlist = range(1, 19).map(bookId);            // 19 books
  byEmail('wish20@booknest.test').wishlist = range(1, 20).map(bookId);            // full (20)
  byEmail('buyer499@booknest.test').cart = [{ book: bookId(12), quantity: 1 }];   // 499 -> shipping 50
  byEmail('buyer500@booknest.test').cart = [{ book: bookId(13), quantity: 1 }];   // 500 -> free shipping
  byEmail('buyer501@booknest.test').cart = [{ book: bookId(14), quantity: 1 }];   // 501 -> free shipping
  byEmail('late@booknest.test').cart = [{ book: bookId(5), quantity: 4 }];        // stock is only 3
  return users;
}

function buildOrders() {
  const order = (n, user, book, quantity, status, extra = {}) => {
    const [, title, , , price] = BOOKS.find((b) => b[0] === book);
    const subtotal = price * quantity;
    const shipping = subtotal >= 500 ? 0 : 50;
    return {
      _id: orderId(n), user: userId(user), items: [{ book: bookId(book), title, price, quantity }],
      subtotal, shipping, total: subtotal + shipping,
      address: '15 Tahrir Street, Downtown', city: 'Cairo', phone: '01012345678', status, ...extra,
    };
  };
  return [
    order(1, 1, 3, 1, 'pending'),                                                   // Sara: 180 + 50 = 230
    order(2, 1, 7, 1, 'paid', { payment: { cardName: 'Sara Ahmed', last4: '1111', reference: 'PAY-SEED0002', paidAt: new Date() } }),
    order(3, 1, 8, 1, 'cancelled'),
    order(4, 2, 15, 2, 'pending'),                                                  // Omar's order
  ];
}

function buildReviews() {
  return [
    { _id: reviewId(1), book: bookId(1), user: userId(1), userName: 'Sara Ahmed', rating: 5, comment: 'A must-read for every developer.' },
    { _id: reviewId(2), book: bookId(1), user: userId(2), userName: 'Omar Hassan', rating: 4, comment: 'Great examples, a bit long.' },
    { _id: reviewId(3), book: bookId(3), user: userId(2), userName: 'Omar Hassan', rating: 5, comment: 'Changed my daily routine.' },
  ];
}

function buildNotifications() {
  const list = [
    { _id: notificationId(1), user: userId(1), text: 'Welcome to BookNest, Sara Ahmed!', read: true, createdAt: new Date(Date.UTC(2026, 0, 1, 1)) },
    { _id: notificationId(2), user: userId(1), text: 'Order #000001 placed. Total: 230.00 EGP', read: false, createdAt: new Date(Date.UTC(2026, 0, 1, 2)) },
    { _id: notificationId(3), user: userId(1), text: 'Payment received for order #000002', read: false, createdAt: new Date(Date.UTC(2026, 0, 1, 3)) },
    { _id: notificationId(4), user: userId(2), text: 'Welcome to BookNest, Omar Hassan!', read: false },
  ];
  // Nour has 55 notifications: numbers 1-5 are read, 6-55 are unread (50 unread)
  for (let i = 1; i <= 55; i++) {
    list.push({
      _id: notificationId(100 + i), user: userId(11), text: `Notification ${i}: New books arrived this week`,
      read: i <= 5, createdAt: new Date(Date.UTC(2026, 0, 1, 0, i)),
    });
  }
  return list;
}

function buildBooks() {
  return BOOKS.map(([n, title, author, category, price, stock]) => ({
    _id: bookId(n), title, author, category, price, stock,
    description: `${title} by ${author}. A popular ${category.toLowerCase()} book.`,
  }));
}

function range(from, to) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

async function resetDatabase() {
  await Promise.all([User, Session, Book, Order, Review, Notification].map((m) => m.deleteMany({})));
  await Promise.all([
    Book.insertMany(buildBooks()),
    User.insertMany(buildUsers()),
    Order.insertMany(buildOrders()),
    Review.insertMany(buildReviews()),
    Notification.insertMany(buildNotifications()),
    // an already-expired session, used to test "Session expired"
    Session.create({ token: 'expired-session-token', user: userId(1), expiresAt: new Date(Date.now() - 60 * 60 * 1000) }),
  ]);
}

// "npm run reset-data" runs this file directly
if (require.main === module) {
  require('dotenv').config();
  const mongoose = require('mongoose');
  const { connectDB } = require('./db');
  connectDB(process.env.MONGODB_URI)
    .then(resetDatabase)
    .then(() => console.log('Test data reset.'))
    .catch((err) => { console.error(err.message); process.exitCode = 1; })
    .finally(() => mongoose.disconnect());
}

module.exports = { resetDatabase, USERS, bookId, userId, orderId, reviewId, notificationId };
