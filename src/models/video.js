const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
    },
    videocategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'videoCategory',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('video', videoSchema);
