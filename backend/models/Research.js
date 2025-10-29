const mongoose = require('mongoose');

const ResearchSchema = new mongoose.Schema({
  query: {type: String, required: true},
  summaries: {type: Array, default: []},
  citations: {type: Array, default: []},
  createdAt: {type: Date, default: Date.now}
});

module.exports = mongoose.model('Research', ResearchSchema);
