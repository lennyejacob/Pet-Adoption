import mongoose from 'mongoose';

const petSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  emoji: { type: String, required: true },
  age: { type: String, required: true },
  blurb: { type: String, required: true }
});

export default mongoose.model('Pet', petSchema);