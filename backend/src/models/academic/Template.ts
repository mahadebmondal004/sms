import { Schema, model, Document, Types } from 'mongoose';

export interface ITemplate extends Document {
  tenantId: Types.ObjectId;
  name: string; // e.g. "Transfer Certificate Template", "Parent ID Card"
  type: 'certificate' | 'id_card';
  layoutDesign: {
    backgroundColor?: string;
    backgroundImage?: string;
    textColor?: string;
    headerText?: string;
    bodyTextPattern?: string; // e.g. "This is to certify that {studentName}..."
    footerText?: string;
  };
  dimensions?: {
    widthMm: number;
    heightMm: number;
  };
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const TemplateSchema = new Schema<ITemplate>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['certificate', 'id_card'], required: true },
  layoutDesign: {
    backgroundColor: { type: String },
    backgroundImage: { type: String },
    textColor: { type: String },
    headerText: { type: String },
    bodyTextPattern: { type: String },
    footerText: { type: String }
  },
  dimensions: {
    widthMm: { type: Number },
    heightMm: { type: Number }
  },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });

export const Template = model<ITemplate>('Template', TemplateSchema);
