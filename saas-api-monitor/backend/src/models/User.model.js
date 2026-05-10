const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: false // Not explicitly required in prompt, but good practice to consider. Prompt didn't specify, so optional.
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    passwordHash: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    plan: {
        type: String,
        enum: ['Free', 'Pro', 'Enterprise'],
        default: null
    },
    planId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Plan",
        required: true
    },
    gracePeriodEndsAt: {
        type: Date,
        default: null
    },
    stripeCustomerId: {
        type: String
    },
    subscriptionStatus: {
        type: String,
        enum: ["active", "past_due", "cancelled", "expired"],
        default: null,
    },
    stripeSubscriptionId: {
        type: String,
        default: null
    },
    refreshToken: {
        type: String,
        default: null
    }
}, {
    timestamps: true // Handles createdAt and updatedAt
});

const User = mongoose.model('User', userSchema);

module.exports = User;
