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
    note: {
      type: String,
    },
    institweb: {
      type: String,
    },

    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },
    employeenumber: {
      type: Number,
    },

    joinAs: {
      type: String,
      enum: ["individual", "partner", "institution"],
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

joinUsSchema.index({ email: 1, joinAs: 1 });

export default mongoose.model("JoinUs", joinUsSchema);
