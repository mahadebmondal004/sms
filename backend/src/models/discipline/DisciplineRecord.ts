import { Schema, model, Document, Types } from 'mongoose';

export interface IDisciplineRecord extends Document {
  tenantId: Types.ObjectId;
  periodId: Types.ObjectId; // References Academic Period
  modelType: string;
  modelId: Types.ObjectId; // Polymorphic reference (e.g. Student, Employee)
  categoryId?: Types.ObjectId; // References Option
  date: Date;
  title: string;
  description?: string;
  nature: string;
  severity: string;
  actionTaken?: string;
  actionDate?: Date;
  userId: Types.ObjectId; // Logged by User
  meta: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

const DisciplineRecordSchema = new Schema<IDisciplineRecord>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  periodId: { type: Schema.Types.ObjectId, required: true, index: true },
  modelType: { type: String, required: true },
  modelId: { type: Schema.Types.ObjectId, required: true },
  categoryId: { type: Schema.Types.ObjectId, ref: 'Option' },
  date: { type: Date, required: true },
  title: { type: String, required: true },
  description: { type: String },
  nature: { type: String, required: true },
  severity: { type: String, required: true },
  actionTaken: { type: String },
  actionDate: { type: Date },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  meta: { type: Schema.Types.Mixed, default: {} }
}, { timestamps: true });

export const DisciplineRecord = model<IDisciplineRecord>('DisciplineRecord', DisciplineRecordSchema);
