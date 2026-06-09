import mongoose, { Schema, Document } from "mongoose";

export interface IMessAttendance extends Document {
  tenantId: mongoose.Types.ObjectId;
  status: string;
  [key: string]: any;
}

const MessAttendanceSchema = new Schema(
  {
    tenantId: { type: Schema.Types.ObjectId, ref: "Tenant", required: false },
    status: { type: String, default: "Active" },
  },
  { timestamps: true, strict: false }
);

export default mongoose.model<IMessAttendance>("MessAttendance", MessAttendanceSchema);
