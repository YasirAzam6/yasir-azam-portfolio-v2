import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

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

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
