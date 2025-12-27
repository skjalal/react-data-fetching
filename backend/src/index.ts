import { config } from "./config/env.js";
import { buildApp } from "./lib/server.js";
import { errorHandler } from "./lib/error-handler.js";
import { healthHandler } from "./routes/health.js";
import { statusHandler } from "./routes/status.js";
import { getPlace, getUserPlaces, updateUserPlaces } from "./routes/place.js";

const app = buildApp();

app.get("/healthz", healthHandler);
app.get("/api/v1/status", statusHandler);

app.get("/places", getPlace);
app.get("/user-places", getUserPlaces);
app.put("/user-places", updateUserPlaces);

// 404
app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    return next();
  }
  res.status(404).json({ message: "404 - Not Found" });
});

// Error handler (must be last)
app.use(errorHandler);

app.listen(config.PORT, () => {
  console.info(`Express server listening on port ${config.PORT}`);
});
