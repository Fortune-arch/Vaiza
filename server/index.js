import express from "express";
import cors from "cors";
import { attachUser } from "./middleware.js";
import authRoutes from "./routes/auth.js";
import listingRoutes from "./routes/listings.js";
import tenantRoutes from "./routes/tenant.js";
import agentRoutes from "./routes/agent.js";
import landlordRoutes from "./routes/landlord.js";
import offerRoutes from "./routes/offers.js";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(attachUser);

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/listings", listingRoutes);
app.use("/api/tenant", tenantRoutes);
app.use("/api/agent", agentRoutes);
app.use("/api/landlord", landlordRoutes);
app.use("/api/offers", offerRoutes);

app.use((_req, res) => res.status(404).json({ error: "Not found" }));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Vaiza API running on http://localhost:${PORT}`);
});
