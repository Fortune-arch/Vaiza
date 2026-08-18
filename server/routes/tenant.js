import { Router } from "express";
import { getDb, save } from "../store.js";

const router = Router();

const scope = (req) => req.user?.id || "guest";

router.get("/", async (req, res, next) => {
  try {
    const db = await getDb();
    const key = scope(req);
    res.json({
      saved: db.saved[key] || [],
      bookings: db.bookings[key] || [],
    });
  } catch (err) {
    next(err);
  }
});

router.post("/saved/:listingId", async (req, res, next) => {
  try {
    const db = await getDb();
    const key = scope(req);
    db.saved[key] = db.saved[key] || [];
    if (!db.saved[key].includes(req.params.listingId)) {
      db.saved[key].push(req.params.listingId);
      await save();
    }
    res.json({ saved: db.saved[key] });
  } catch (err) {
    next(err);
  }
});

router.delete("/saved/:listingId", async (req, res, next) => {
  try {
    const db = await getDb();
    const key = scope(req);
    db.saved[key] = (db.saved[key] || []).filter((id) => id !== req.params.listingId);
    await save();
    res.json({ saved: db.saved[key] });
  } catch (err) {
    next(err);
  }
});

router.post("/bookings", async (req, res, next) => {
  try {
    const db = await getDb();
    const key = scope(req);
    const booking = req.body?.booking || req.body;
    if (!booking || !booking.id) return res.status(400).json({ error: "Booking required" });
    db.bookings[key] = db.bookings[key] || [];
    db.bookings[key] = [booking, ...db.bookings[key]];
    await save();
    res.json({ booking });
  } catch (err) {
    next(err);
  }
});

router.patch("/bookings/:id", async (req, res, next) => {
  try {
    const db = await getDb();
    const key = scope(req);
    const list = db.bookings[key] || [];
    const idx = list.findIndex((b) => b.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: "Booking not found" });
    list[idx] = { ...list[idx], ...(req.body || {}) };
    await save();
    res.json({ booking: list[idx] });
  } catch (err) {
    next(err);
  }
});

export default router;
