// =====================================================================
// validators.js - ALL input rules of BookNest live in this one file.
// The EP/BVA test cases are designed from the numbers below
// (for a range min-max we test min-1, min, min+1, max-1, max, max+1).
// =====================================================================

const RULES = {
  name:        { min: 3, max: 30 },    // signup + profile
  password:    { min: 8, max: 20 },    // signup, login, password reset
  age:         { min: 18, max: 99 },   // signup
  bio:         { min: 0, max: 150 },   // profile
  searchText:  { min: 2, max: 50 },    // search
  searchPrice: { min: 0, max: 1000 },  // search price filter
  quantity:    { min: 1, max: 10 },    // cart
  address:     { min: 10, max: 100 },  // checkout
  cardName:    { min: 3, max: 40 },    // payment
  expMonth:    { min: 1, max: 12 },    // payment
  rating:      { min: 1, max: 5 },     // reviews
  comment:     { min: 5, max: 200 },   // reviews
  bookTitle:   { min: 3, max: 100 },   // admin book management
  author:      { min: 3, max: 50 },    // admin book management
  bookPrice:   { min: 1, max: 1000 },  // admin book management
  stock:       { min: 0, max: 500 },   // admin book management
  description: { min: 0, max: 500 },   // admin book management
  notifLimit:  { min: 1, max: 50 },    // notifications page size

  maxLoginAttempts: 5,      // account is locked on the 5th wrong password
  wishlistMax: 20,          // at most 20 books in a wishlist
  resetCodeMinutes: 10,     // reset code is valid for 10 minutes
  freeShippingFrom: 500,    // subtotal >= 500 EGP -> free shipping
  shippingFee: 50,          // otherwise 50 EGP
  cardYearsAhead: 10,       // expiry year: this year ... this year + 10
};

const CATEGORIES = ['Programming', 'Fiction', 'Science', 'History', 'Self-Help'];
const CITIES = ['Cairo', 'Giza', 'Alexandria', 'Mansoura', 'Aswan'];
const DECLINED_TEST_CARD = '4000000000000002'; // payment test card that the "bank" always declines

// Returns the trimmed string, '' for missing values, or null for a wrong type (object, array, number...)
function cleanText(value) {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string') return null;
  return value.trim();
}

// Text length rule, e.g. lengthError('ab', 'Name', RULES.name) -> 'Name must be 3-30 characters'
function lengthError(value, label, rule, trim = true) {
  const text = trim ? cleanText(value) : (typeof value === 'string' ? value : null);
  const message = rule.min > 0
    ? `${label} must be ${rule.min}-${rule.max} characters`
    : `${label} must be at most ${rule.max} characters`;
  if (text === null) return message;
  if (text.length < rule.min || text.length > rule.max) return message;
  return null;
}

// Converts "12" or 12 to a number. Empty strings, booleans, arrays... become NaN.
function toNumber(value) {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && value.trim() !== '') return Number(value);
  return NaN;
}

// Whole number in a range, e.g. quantity 1-10
function wholeNumberError(value, label, rule) {
  const n = toNumber(value);
  if (!Number.isInteger(n) || n < rule.min || n > rule.max) {
    return `${label} must be a whole number between ${rule.min} and ${rule.max}`;
  }
  return null;
}

// Any number (decimals allowed) in a range, e.g. price 1-1000
function numberError(value, label, rule) {
  const n = toNumber(value);
  if (!Number.isFinite(n) || n < rule.min || n > rule.max) {
    return `${label} must be a number between ${rule.min} and ${rule.max}`;
  }
  return null;
}

function emailError(value) {
  const text = cleanText(value);
  const ok = text !== null && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text);
  return ok ? null : 'Please enter a valid email';
}

// Egyptian mobile number: 11 digits starting with 01
function phoneError(value) {
  const text = cleanText(value);
  return text !== null && /^01\d{9}$/.test(text) ? null : 'Phone must be 11 digits and start with 01';
}

// Password: 8-20 characters with at least one letter and one number
function passwordError(value) {
  const lengthProblem = lengthError(value, 'Password', RULES.password, false);
  if (lengthProblem) return lengthProblem;
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) return 'Password must contain letters and numbers';
  return null;
}

module.exports = {
  RULES, CATEGORIES, CITIES, DECLINED_TEST_CARD,
  cleanText, lengthError, toNumber, wholeNumberError, numberError,
  emailError, phoneError, passwordError,
};
