import mongoose, { Document, Schema } from 'mongoose';

export interface ITripParticipant extends Document {
  tripId: mongoose.Types.ObjectId;
  participantType: string;
  participantId: mongoose.Types.ObjectId;
  amountPaid: number;
  status: string; // e.g. registered, attended, cancelled
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const TripParticipantSchema: Schema = new Schema(
  {
    tripId: { type: Schema.Types.ObjectId, ref: 'Trip', required: true },
    participantType: { type: String, required: true }, // e.g. Student, Employee
    participantId: { type: Schema.Types.ObjectId, required: true },
    amountPaid: { type: Number, default: 0 },
    status: { type: String, default: 'registered' },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ITripParticipant>('TripParticipant', TripParticipantSchema);
