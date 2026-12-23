// =====================================================================
// models.js - the MongoDB collections (Mongoose schemas) of BookNest
// =====================================================================
const mongoose = require('mongoose');

const { Schema, model } = mongoose;
const { ObjectId } = Schema.Types;

// users: account, profile, cart and wishlist are stored together
const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  age: Number,
  phone: { type: String, default: '' },
  bio: { type: String, default: '' },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  failedLogins: { type: Number, default: 0 },      // login lock after 5
  resetCode: String,                               // 6-digit password reset code
  resetCodeExpires: Date,
  cart: [{ _id: false, book: { type: ObjectId, ref: 'Book' }, quantity: Number }],
  wishlist: [{ type: ObjectId, ref: 'Book' }],
}, { timestamps: true });

// sessions: one row per logged-in browser (token = random string)
const sessionSchema = new Schema({
  token: { type: String, required: true, unique: true },
  user: { type: ObjectId, ref: 'User', required: true },
  expiresAt: { type: Date, required: true },       // idle timeout
}, { timestamps: true });

const bookSchema = new Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true },
  description: { type: String, default: '' },
}, { timestamps: true });

const orderSchema = new Schema({
  user: { type: ObjectId, ref: 'User', required: true },
  items: [{ _id: false, book: ObjectId, title: String, price: Number, quantity: Number }],
  subtotal: Number,
  shipping: Number,
  total: Number,
  address: String,
  city: String,
  phone: String,
  status: { type: String, enum: ['pending', 'paid', 'cancelled'], default: 'pending' },
  payment: { cardName: String, last4: String, reference: String, paidAt: Date },
}, { timestamps: true });

const reviewSchema = new Schema({
  book: { type: ObjectId, ref: 'Book', required: true },
  user: { type: ObjectId, ref: 'User', required: true },
  userName: String,
  rating: Number,
  comment: String,
}, { timestamps: true });
reviewSchema.index({ book: 1, user: 1 }, { unique: true }); // one review per user per book

const notificationSchema = new Schema({
  user: { type: ObjectId, ref: 'User', required: true },
  text: String,
  read: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = {
  User: model('User', userSchema),
  Session: model('Session', sessionSchema),
  Book: model('Book', bookSchema),
  Order: model('Order', orderSchema),
  Review: model('Review', reviewSchema),
  Notification: model('Notification', notificationSchema),
};
