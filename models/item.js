const mongoose = require('mongoose');
const Counter = require('./counter');

const ItemSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  name: { type: String, required: true },
  description: { type: String },
  isDelete: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

ItemSchema.pre('save', async function (next) {
  try {
    if (this.isNew) {
      const counter = await Counter.findByIdAndUpdate(
        { _id: 'itemId' },
        { $inc: { seq: 1 } },
        { upsert: true, new: true }
      );
      this.id = counter.seq;
    }
    next();
  } catch (err) {
    next(err);
  }
});

module.exports = mongoose.model('Item', ItemSchema);
