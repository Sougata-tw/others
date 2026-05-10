const mongoose = require('mongoose');

const usageLogSchema = new mongoose.Schema({
    apiKeyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ApiKey',
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    requestCount: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

usageLogSchema.index({ apiKeyId: 1, date: 1 }, { unique: true });

const UsageLog = mongoose.model('UsageLog', usageLogSchema);

module.exports = UsageLog;
