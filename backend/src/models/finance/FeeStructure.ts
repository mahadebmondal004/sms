import { Schema, model, Document, Types } from 'mongoose';

export interface IFeeStructure extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  name: string; // e.g. "Grade 10 Annual Fee Structure"
  components: Array<{
    componentId: Types.ObjectId;
    amount: number;
  }>;
  installments: Array<{
    name: string; // Term 1, Term 2
    percentage: number; // 50%, 50%
    dueDate: Date;
  }>;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const FeeStructureSchema = new Schema<IFeeStructure>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  name: { type: String, required: true },
  components: [{
    componentId: { type: Schema.Types.ObjectId, ref: 'FeeComponent', required: true },
    amount: { type: Number, required: true }
  }],
  installments: [{
    name: { type: String, required: true },
    percentage: { type: Number, required: true },
    dueDate: { type: Date, required: true }
  }],
  status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });

export const FeeStructure = model<IFeeStructure>('FeeStructure', FeeStructureSchema);
