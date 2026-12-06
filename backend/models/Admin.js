const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true } // Production me bcrypt use hota hai, abhi hum simple text ya secure store karenge
});

module.exports = mongoose.model('Admin', adminSchema);