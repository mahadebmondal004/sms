import { Schema, model, Document, Types } from 'mongoose';

export interface IHoliday extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  name: string; // e.g. "Diwali Break", "Christmas Holidays"
  startDate: Date;
  endDate: Date;
  description?: string;
  isCustomForBranch: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const HolidaySchema = new Schema<IHoliday>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  name: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  description: { type: String },
  isCustomForBranch: { type: Boolean, default: false }
}, { timestamps: true });

export const Holiday = model<IHoliday>('Holiday', HolidaySchema);
