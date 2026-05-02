import express from "express";

const app = express();
app.use(express.json());

// API Route for Booking notification
app.post("/api/book", (req, res) => {
  const { email, date, time, targetEmail } = req.body;
  console.log("------------------------------------------");
  console.log("NEW BOOKING REQUEST RECEIVED");
  console.log(`TO: ${targetEmail}`);
  console.log(`FROM: ${email}`);
  console.log(`TIME: ${date} at ${time}`);
  console.log(`MESSAGE: Hello Yasir, a potential client (${email}) has booked a Free 30-minute AI Consultation for ${date} at ${time}.`);
  console.log("------------------------------------------");
  res.json({ success: true, message: "Booking confirmed." });
});

export default app;
