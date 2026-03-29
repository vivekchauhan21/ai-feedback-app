import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let feedbacks = [];

// GET all feedbacks
app.get("/feedbacks", (req, res) => {
  res.json(feedbacks);
});

// POST new feedback
app.post("/feedback", (req, res) => {
  const { name, message } = req.body;

  const newFeedback = {
    id: Date.now(),
    name,
    message
  };

  feedbacks.push(newFeedback);
  res.json(newFeedback);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});