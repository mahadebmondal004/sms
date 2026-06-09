import { Schema, model, Document, Types } from 'mongoose';

export interface IDialogue extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  subject: string; // e.g. "Discussion on Academic Progress"
  participants: Types.ObjectId[]; // References User
  messages: Array<{
    senderId: Types.ObjectId;
    text: string;
    timestamp: Date;
  }>;
  status: 'open' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

const DialogueSchema = new Schema<IDialogue>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  subject: { type: String, required: true },
  participants: [{ type: Schema.Types.ObjectId, ref: 'User', required: true }],
  messages: [{
    senderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    text: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
  }],
  status: { type: String, enum: ['open', 'archived'], default: 'open' }
}, { timestamps: true });

export const Dialogue = model<IDialogue>('Dialogue', DialogueSchema);
