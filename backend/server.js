const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/myIntroDB");

const UserSchema = new mongoose.Schema({
  name: String,
  age: String,
  about: String
});

const User = mongoose.model("User", UserSchema);

// save data
app.post("/api/user", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

// get data
app.get("/api/user", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});