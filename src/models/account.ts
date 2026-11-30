import mongoose, { type InferSchemaType, type Model } from "mongoose";

const accountSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    dueDate: { type: Date, required: true, index: true },
    amount: { type: Number, required: true, min: 0 },
    description: { type: String, trim: true, maxlength: 500, default: "" },
    reminderDays: { type: Number, required: true, min: 0, max: 90, default: 3 },
    paid: { type: Boolean, default: false, index: true },
    paidAt: { type: Date, default: null },
  },
  { timestamps: true },
);

accountSchema.index({ userId: 1, dueDate: 1 });

export type AccountDocument = InferSchemaType<typeof accountSchema>;

export const Account: Model<AccountDocument> =
  (mongoose.models.Account as Model<AccountDocument> | undefined) ??
  mongoose.model<AccountDocument>("Account", accountSchema);
