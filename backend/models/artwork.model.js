const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const artworkSchema = new Schema({
    username: { type: String, required: true },
    description: { type: String, required: true },
    title: { type: String, required: false },
    content: { type: Object, required: false },
    duration: { type: Number, required: true },
    date: { type: Date, required: true },
}, {
    timestamps: true,
});

const Artwork = mongoose.model('Artwork', artworkSchema);

module.exports = Artwork;