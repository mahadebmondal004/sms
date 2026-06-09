import { Schema, model, Document, Types } from 'mongoose';

export interface IApprovalWorkflow extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  entityType: 'leave_request' | 'stock_requisition' | 'admission' | 'finance_transaction';
  entityId: Types.ObjectId; // References the active document being reviewed
  levels: Array<{
    levelNumber: number; // e.g. 1, 2, 3
    roleRequired: string; // e.g. academic_incharge, tenant_admin
    reviewerId?: Types.ObjectId;
    status: 'pending' | 'approved' | 'rejected';
    comments?: string;
    actionDate?: Date;
  }>;
  overallStatus: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
  updatedAt: Date;
}

const ApprovalWorkflowSchema = new Schema<IApprovalWorkflow>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  entityType: { 
    type: String, 
    enum: ['leave_request', 'stock_requisition', 'admission', 'finance_transaction'], 
    required: true 
  },
  entityId: { type: Schema.Types.ObjectId, required: true },
  levels: [{
    levelNumber: { type: Number, required: true },
    roleRequired: { type: String, required: true },
    reviewerId: { type: Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    comments: { type: String },
    actionDate: { type: Date }
  }],
  overallStatus: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }
}, { timestamps: true });

export const ApprovalWorkflow = model<IApprovalWorkflow>('ApprovalWorkflow', ApprovalWorkflowSchema);
