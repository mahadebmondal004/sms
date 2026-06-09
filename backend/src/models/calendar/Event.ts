import mongoose, { Document, Schema } from 'mongoose';

export interface IEvent extends Document {
  title: string;
  description?: string;
  startDate: Date;
  startTime?: string;
  endDate: Date;
  endTime?: string;
  typeId?: mongoose.Types.ObjectId;
  audienceType?: string;
  audienceId?: mongoose.Types.ObjectId;
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    startDate: { type: Date, required: true },
    startTime: { type: String },
    endDate: { type: Date, required: true },
    endTime: { type: String },
    typeId: { type: Schema.Types.ObjectId, ref: 'Option' },
    audienceType: { type: String },
    audienceId: { type: Schema.Types.ObjectId },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IEvent>('Event', EventSchema);
