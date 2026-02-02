const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    description: {
        type: String,
        default: ''
    },
    category: {
        type: String,
        default: 'General'
    },
    imageUrl: {
        type: String,
        default: ''
    },
    quantity: {
        type: Number,
        required: true,
        min: 0
    }
    // หมายเหตุ: สถานะ "ว่าง/ถูกยืม" (2.2.7) เราจะใช้ Logic เช็คจาก quantity ตอนดึงข้อมูล
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);