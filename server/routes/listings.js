import { Router } from "express";
import { getDb } from "../store.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const db = await getDb();
    res.json(db.listings);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const db = await getDb();
    const listing = db.listings.find((l) => l.id === req.params.id);
    if (!listing) return res.status(404).json({ error: "Listing not found" });
    res.json(listing);
  } catch (err) {
    next(err);
  }
});

export default router;
