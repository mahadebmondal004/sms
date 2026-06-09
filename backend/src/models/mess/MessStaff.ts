import mongoose, { Schema, Document } from "mongoose";

export interface IMessStaff extends Document {
  tenantId: mongoose.Types.ObjectId;
  status: string;
  [key: string]: any;
}

const MessStaffSchema = new Schema(
  {
    tenantId: { type: Schema.Types.ObjectId, ref: "Tenant", required: false },
    status: { type: String, default: "Active" },
  },
  { timestamps: true, strict: false }
);

export default mongoose.model<IMessStaff>("MessStaff", MessStaffSchema);
