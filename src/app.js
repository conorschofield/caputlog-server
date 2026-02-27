import { app } from "./config/server.js";
import searchRoutes from "./routes/search.js";
import healthRoutes from "./routes/health.js";
import status from "http-status";

// Routes
app.use("", searchRoutes);
app.use("", healthRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Error occurred:", err);

  // Elasticsearch-specific error handling
  if (err.response && err.response.status) {
    console.error("Elasticsearch error response:", {
      status: err.response.status,
      data: err.response.data,
    });

    return res.status(err.response.status).json({
      message: "Error communicating with Elasticsearch.",
      details: err.response.data.error || "No additional details provided.",
    });
  }

  // Generic error handling
  res.status(status.INTERNAL_SERVER_ERROR).json({
    message: "Something went wrong!",
    error: err.message,
  });
});

export default app;