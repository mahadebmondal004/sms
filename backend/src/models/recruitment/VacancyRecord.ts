import mongoose, { Document, Schema } from 'mongoose';

export interface IVacancyRecord extends Document {
  vacancyId: mongoose.Types.ObjectId;
  designationId: mongoose.Types.ObjectId;
  employmentTypeId?: mongoose.Types.ObjectId;
  positions: number;
  config: Record<string, any>;
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const VacancyRecordSchema: Schema = new Schema(
  {
    vacancyId: { type: Schema.Types.ObjectId, ref: 'JobOpening', required: true },
    designationId: { type: Schema.Types.ObjectId, required: true },
    employmentTypeId: { type: Schema.Types.ObjectId, ref: 'Option' },
    positions: { type: Number, default: 1 },
    config: { type: Schema.Types.Mixed, default: {} },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IVacancyRecord>('VacancyRecord', VacancyRecordSchema);
