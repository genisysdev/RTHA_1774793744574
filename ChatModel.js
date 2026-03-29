const mongoose = require('mongoose');

const ChatSchema = new mongoose.Schema({
    patientId: String,
    messages: [
        {
            role: { type: String, enum: ['user', 'doctor'], required: true },
            content: String,
            timestamp: { type: Date, default: Date.now }
        }
    ],
    summary: String
});

module.exports = mongoose.model('Chat', ChatSchema);