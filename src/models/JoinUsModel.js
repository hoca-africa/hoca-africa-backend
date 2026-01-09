import mongoose from "mongoose";

const joinUsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
      index: true,
    },

    organization: {
      type: String,
      trim: true,
    },

    country: {
      type: String,
      required: true,
      trim: true,
    },

    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },

    joinAs: {
      type: String,
      enum: ["trainee", "partner", "member"],
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

joinUsSchema.index({ email: 1, joinAs: 1 });

export default mongoose.model("JoinUs", joinUsSchema);
