import mongoose from "mongoose";

const catSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    age: {
        type: Number,
        required: true,
        min: 0
    },

    color: {
        type: String,
        required: true
    },

    weight: {
        type: Number,
        required: true,
        min: 0
    },

    gender: {
        type: String,
        required: true,
        enum: ["Male", "Female"]
    },

    ownerName: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

const Cat = mongoose.model("Cat", catSchema);

export default Cat;