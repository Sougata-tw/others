const mongoose = require('mongoose');

const apiKeySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    keyHash: {
        type: String,
        required: true,
        unique: true,
        
    },
    name: {
      type: String,
      default: "Default Key"
    },
    isActive: {
        type: Boolean,
        default: true,
        index: true
    },
    lastUsedAt: {
        type: Date,
        default: null
    }
}, {
    timestamps: true // Handles createdAt and updatedAt
});


const ApiKey = mongoose.model('ApiKey', apiKeySchema);

module.exports = ApiKey;
