const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");
const auth = require("../middleware/auth");

/* ================================
   👤 USER: SUBMIT FEEDBACK
================================ */
router.post("/", auth, async (req, res) => {
  if (req.user.role !== "user") {
    return res.status(403).json({ message: "Users only" });
  }

  const { feedback, category } = req.body;

  if (!feedback || !category) {
    return res.status(400).json({ message: "All fields required" });
  }

  await new Feedback({
    feedback,
    category,
    userId: req.user.id
  }).save();

  res.json({ message: "Feedback submitted successfully" });
});

/* ================================
   👤 USER: VIEW MY FEEDBACKS
================================ */
router.get("/my-feedbacks", auth, async (req, res) => {
  if (req.user.role !== "user") {
    return res.status(403).json({ message: "Users only" });
  }

  const feedbacks = await Feedback.find({ userId: req.user.id })
    .sort({ createdAt: -1 });

  res.json(feedbacks);
});

/* ================================
   👑 ADMIN: UPDATE STATUS / COMMENT
================================ */
router.put("/:id", auth, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admins only" });
  }

  const { status, adminComment } = req.body;

  await Feedback.findByIdAndUpdate(req.params.id, {
    status,
    adminComment
  });

  res.json({ message: "Feedback updated" });
});

module.exports = router;
