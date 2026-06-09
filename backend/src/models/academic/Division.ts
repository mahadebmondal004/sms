import mongoose, { Schema, Document } from 'mongoose';

export interface IDivision extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  divisionName?: any;
  program?: any;
  incharge?: any;
  students?: any;
  createdAt: Date;
  updatedAt: Date;
}

const DivisionSchema = new Schema<IDivision>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  divisionName: { type: String },
  program: { type: Schema.Types.ObjectId, ref: 'Program' },
  incharge: { type: Schema.Types.ObjectId, ref: 'User' },
  students: { type: Number },

}, { timestamps: true });

DivisionSchema.index({ tenantId: 1 });

export default mongoose.models.Division || mongoose.model<IDivision>('Division', DivisionSchema);
