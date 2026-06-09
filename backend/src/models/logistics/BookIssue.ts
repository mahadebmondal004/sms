import { Schema, model, Document, Types } from 'mongoose';

export interface IBookIssue extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  bookId: Types.ObjectId; // References Book model
  borrowerId: Types.ObjectId; // User ID of student or employee
  borrowerRole: 'student' | 'employee';
  issueDate: Date;
  dueDate: Date;
  returnDate?: Date;
  fineAmount: number;
  fineStatus: 'unpaid' | 'paid' | 'none';
  issuedBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const BookIssueSchema = new Schema<IBookIssue>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  bookId: { type: Schema.Types.ObjectId, ref: 'Book', required: true },
  borrowerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  borrowerRole: { type: String, enum: ['student', 'employee'], required: true },
  issueDate: { type: Date, default: Date.now },
  dueDate: { type: Date, required: true },
  returnDate: { type: Date },
  fineAmount: { type: Number, default: 0 },
  fineStatus: { type: String, enum: ['unpaid', 'paid', 'none'], default: 'none' },
  issuedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export const BookIssue = model<IBookIssue>('BookIssue', BookIssueSchema);
