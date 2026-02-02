const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    fullName: {
        type: String,
        default: ''
    },
    email: {
        type: String,
        default: ''
    },
    profilePicture: {
        type: String, // Base64 or URL
        default: ''
    },
    role: {
        type: String,
        enum: ['member', 'admin'],
        default: 'member'
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);