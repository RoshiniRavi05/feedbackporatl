const express = require("express");
const Feedback = require("../models/Feedback");
const auth = require("../middleware/auth");

const router = express.Router();

/* =========================
   👑 ADMIN: UPDATE FEEDBACK
========================= */
router.put("/feedback/:id", auth, async (req, res) => {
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

/* =========================
   👑 ADMIN: GET ALL FEEDBACKS
========================= */
router.get("/feedbacks", auth, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admins only" });
  }

  const feedbacks = await Feedback.find()
    .sort({ createdAt: -1 });

  res.json(feedbacks);
});


module.exports = router;
