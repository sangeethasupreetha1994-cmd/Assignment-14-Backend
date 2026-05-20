const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
    {
        customerName: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
        },

        phone: {
            type: String,
            required: true,
        },

        company: {
            type: String,
            required: true,
        },

        status: {
            type: String,
            enum: ["Active", "Inactive", "Lead"],
            default: "Lead",
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "users",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

const Customer = mongoose.model("customers", customerSchema);

module.exports = Customer;