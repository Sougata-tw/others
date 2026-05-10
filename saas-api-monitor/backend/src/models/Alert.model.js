const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    type: {
        type: String,
        enum: ['USAGE_80', 'LIMIT_EXCEEDED'],
        required: true
    },
    sentAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true // Keeps track of record creation/updates as well
});

const Alert = mongoose.model('Alert', alertSchema);

module.exports = Alert;
