import mongoose, { Schema, Document } from 'mongoose';

export interface IStudentAccount extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  accountId?: any;
  studentName?: any;
  bankName?: any;
  accountNo?: any;
  ifsc?: any;
  createdAt: Date;
  updatedAt: Date;
}

const StudentAccountSchema = new Schema<IStudentAccount>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  accountId: { type: String },
  studentName: { type: String },
  bankName: { type: String },
  accountNo: { type: String },
  ifsc: { type: String },

}, { timestamps: true });

StudentAccountSchema.index({ tenantId: 1 });

export default mongoose.models.StudentAccount || mongoose.model<IStudentAccount>('StudentAccount', StudentAccountSchema);
