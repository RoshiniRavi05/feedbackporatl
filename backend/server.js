const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: "../.env" });

const app = express();

app.use(cors());
app.use(express.json());

// ✅ ROUTES ONLY (NO auth here)
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/feedback", require("./routes/feedbackRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));


// ✅ Serve frontend
//app.use(express.static(path.join(__dirname, "../frontend")));

/*app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/login.html"));
});*/

// ✅ DB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected to:", mongoose.connection.name);
  })
  .catch(err => console.error(err));


app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT} 🚀`);
});
