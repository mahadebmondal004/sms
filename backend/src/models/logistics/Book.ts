import { Schema, model, Document, Types } from 'mongoose';

export interface IBook extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  title: string;
  author: string;
  isbn?: string;
  barcode: string;
  category: string; // e.g. Mathematics, Fiction, Science
  shelfLocation?: string; // e.g. Shelf A, Row 3
  status: 'available' | 'issued' | 'damaged' | 'lost';
  price?: number;
  createdAt: Date;
  updatedAt: Date;
}

const BookSchema = new Schema<IBook>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  title: { type: String, required: true },
  author: { type: String, required: true },
  isbn: { type: String },
  barcode: { type: String, required: true },
  category: { type: String, required: true },
  shelfLocation: { type: String },
  status: { type: String, enum: ['available', 'issued', 'damaged', 'lost'], default: 'available' },
  price: { type: Number }
}, { timestamps: true });

// Ensure unique barcode per branch
BookSchema.index({ tenantId: 1, branchId: 1, barcode: 1 }, { unique: true });

export const Book = model<IBook>('Book', BookSchema);
