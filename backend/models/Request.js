const mongoose = require('mongoose');

const RequestSchema = new mongoose.Schema({
  foodId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Food',
    required: true,
  },
  foodName: {
    type: String,
    required: true,
  },
  receiverName: {
    type: String,
    required: true,
    trim: true,
  },
  requestedQuantity: {
    type: Number,
    required: true,
    min: 1,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Request', RequestSchema);
