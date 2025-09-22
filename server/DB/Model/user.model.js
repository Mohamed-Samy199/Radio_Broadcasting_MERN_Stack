import mongoose, { Schema, Types, model } from "mongoose";

const userSchema = new Schema({
    userName: {
        type: String,
        required: [true, 'user name is required'],
        min: [2, 'minmum length 2 char'],
        max: [20, 'maxmum length 2 char'],
        lowercase: true
    },
    mil_no: {
        type: String,
        required: [true, 'user mil_no is required'],
        unique: [true, 'mil_no must be unique value'],
    },
    password: {
        type: String,
        required: [true, 'user password is required'],
    },
    role: {
        type: String,
        default: "User",
        enum: ["User", "Admin"]
    },
    status: {
        type: String,
        default: "offline",
        enum: ["online", "offline", "blocked"]
    },
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

const userModel = mongoose.models.User || model('User', userSchema);

export default userModel;