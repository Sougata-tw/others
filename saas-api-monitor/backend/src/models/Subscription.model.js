const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
    apiKeyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ApiKey',
        required: true
    },
    date: {
        type: Date,
        required: true
        // Note: We might want to ensure this is normalized to midnight if it's strictly YYYY-MM-DD
    },
    requestCount: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true // Useful for debugging when the record was actually touched
});

// Compound index to ensure one record per api key per day (optional but recommended for this pattern)
// subscriptionSchema.index({ apiKeyId: 1, date: 1 }, { unique: true });

const Subscription = mongoose.model('Subscription', subscriptionSchema);

module.exports = Subscription;
