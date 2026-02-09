const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  feedback: { type: String, required: true },
  category: {
    type: String,
    enum: ["Appreciation", "Suggestion", "Complaint"],
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  status: {
    type: String,
    enum: ["Pending", "In Progress", "Resolved"],
    default: "Pending"
  },
  adminComment: {
    type: String,
    default: ""
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// ✅ MUST BE THIS
module.exports = mongoose.model("Feedback", feedbackSchema);
