const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    content: {
        type: String,
        required: [true, 'Please add content']
    },
    category: [{
        type: String
    }],
    coverImage: {
        type: String,
        default: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg'
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Full-text search index
blogSchema.index({ title: 'text', content: 'text', description: 'text' });

module.exports = mongoose.model('Blog', blogSchema);
