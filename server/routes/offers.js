import { Router } from "express";
import { getDb } from "../store.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const db = await getDb();
    res.json(db.agentOffers);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const db = await getDb();
    const offer = db.agentOffers.find((o) => o.id === req.params.id);
    if (!offer) return res.status(404).json({ error: "Offer not found" });
    res.json(offer);
  } catch (err) {
    next(err);
  }
});

export default router;
