import mongoose from 'mongoose';
const { Schema, model, models } = mongoose;
const loose = (name, coll, def = {}) => models[name] || model(name, new Schema(def, { strict: false, timestamps: true, collection: coll }));
// Shared with the customer website: strict:false reuses existing documents without breaking them
export const Vendor = loose('Vendor', 'vendors');
export const Product = loose('Product', 'products');
export const Customer = loose('Customer', 'customers');
export const Order = loose('Order', 'orders');
export const Ticket = loose('Ticket', 'tickets');
export const Return = loose('Return', 'returns');
export const Refund = loose('Refund', 'refunds');
export const Payout = loose('Payout', 'vendorPayouts', {});
Payout.schema.index({ idempotencyKey: 1 }, { unique: true, sparse: true });
export const Notification = loose('Notification', 'notifications');
export const Commission = loose('Commission', 'commissionSettings');
export const Audit = loose('Audit', 'adminAuditLogs');
export const Admin = models.Admin || model('Admin', new Schema({
  name: String, email: { type: String, unique: true, lowercase: true, required: true }, passwordHash: { type: String, required: true },
  role: { type: String, enum: ['Super Admin', 'Admin', 'Support Admin', 'Finance Admin'], default: 'Admin' },
  permissions: [String], isActive: { type: Boolean, default: true }, lastLogin: Date, refreshHash: String
}, { timestamps: true, collection: 'admins' }));
