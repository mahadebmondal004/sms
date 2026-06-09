import mongoose, { Schema, Document } from 'mongoose';

export interface IProgram extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  programName?: any;
  type?: any;
  duration?: any;
  courses?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ProgramSchema = new Schema<IProgram>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  programName: { type: String },
  type: { type: String },
  duration: { type: String },
  courses: { type: String },

}, { timestamps: true });

ProgramSchema.index({ tenantId: 1 });

export default mongoose.models.Program || mongoose.model<IProgram>('Program', ProgramSchema);
