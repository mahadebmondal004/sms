import { Schema, model, Document, Types } from 'mongoose';

export interface IChatMessage extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  senderId: Types.ObjectId; // References User
  receiverId?: Types.ObjectId; // References User (for direct message)
  channelId?: string; // e.g. "G10-A-Channel" or "MentorGroup-101"
  message: string;
  attachments?: Array<{
    fileName: string;
    fileUrl: string;
    fileType: string;
  }>;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ChatMessageSchema = new Schema<IChatMessage>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  senderId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  receiverId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
  channelId: { type: String, index: true },
  message: { type: String, required: true },
  attachments: [{
    fileName: { type: String, required: true },
    fileUrl: { type: String, required: true },
    fileType: { type: String, required: true }
  }],
  isRead: { type: Boolean, default: false }
}, { timestamps: true });

export const ChatMessage = model<IChatMessage>('ChatMessage', ChatMessageSchema);
