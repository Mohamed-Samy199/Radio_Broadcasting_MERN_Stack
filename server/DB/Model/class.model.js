import mongoose, { Schema, Types, model } from "mongoose";

// Define schema
const classSchema = new Schema({
  name: {
    type: String,
    required: [true, "name is required"]
  },
  createdBy: { type: Types.ObjectId, ref: "User", required: true },

}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Define the model and associate it with the 'api_person' collection in 'quiz' DB
const classModel = mongoose.models.Class || model('Class', classSchema); // 'api_person' is the collection name in the 'quiz' database

export default classModel;
