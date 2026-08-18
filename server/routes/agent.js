import { Router } from "express";
import { getDb, save, uid } from "../store.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const db = await getDb();
    res.json(db.agent);
  } catch (err) {
    next(err);
  }
});

router.post("/properties", async (req, res, next) => {
  try {
    const db = await getDb();
    const property = { ...(req.body || {}), id: uid("al-") };
    db.agent.properties.unshift(property);
    await save();
    res.json({ property });
  } catch (err) {
    next(err);
  }
});

router.patch("/properties/:id", async (req, res, next) => {
  try {
    const db = await getDb();
    const idx = db.agent.properties.findIndex((p) => p.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: "Property not found" });
    db.agent.properties[idx] = { ...db.agent.properties[idx], ...(req.body || {}) };
    await save();
    res.json({ property: db.agent.properties[idx] });
  } catch (err) {
    next(err);
  }
});

router.post("/appointments", async (req, res, next) => {
  try {
    const db = await getDb();
    const appt = { ...(req.body || {}), id: uid("appt-") };
    db.agent.appointments.unshift(appt);
    await save();
    res.json({ appointment: appt });
  } catch (err) {
    next(err);
  }
});

router.patch("/appointments/:id", async (req, res, next) => {
  try {
    const db = await getDb();
    const idx = db.agent.appointments.findIndex((a) => a.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: "Appointment not found" });
    db.agent.appointments[idx] = { ...db.agent.appointments[idx], ...(req.body || {}) };
    await save();
    res.json({ appointment: db.agent.appointments[idx] });
  } catch (err) {
    next(err);
  }
});

router.post("/requests/:id/respond", async (req, res, next) => {
  try {
    const db = await getDb();
    const idx = db.agent.requests.findIndex((r) => r.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: "Request not found" });
    db.agent.requests[idx] = {
      ...db.agent.requests[idx],
      ...(req.body || {}),
      status: req.body?.status || db.agent.requests[idx].status,
    };
    await save();
    res.json({ request: db.agent.requests[idx] });
  } catch (err) {
    next(err);
  }
});

router.post("/reviews/:id/flag", async (req, res, next) => {
  try {
    const db = await getDb();
    const idx = db.agent.reviews.findIndex((r) => r.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: "Review not found" });
    db.agent.reviews[idx].flagged = !db.agent.reviews[idx].flagged;
    await save();
    res.json({ review: db.agent.reviews[idx] });
  } catch (err) {
    next(err);
  }
});

router.post("/transactions", async (req, res, next) => {
  try {
    const db = await getDb();
    const tx = { ...(req.body || {}), id: uid("tx-") };
    db.agent.transactions.unshift(tx);
    await save();
    res.json({ transaction: tx });
  } catch (err) {
    next(err);
  }
});

router.put("/availability", async (req, res, next) => {
  try {
    const db = await getDb();
    db.agent.availability = { ...(req.body || {}) };
    await save();
    res.json({ availability: db.agent.availability });
  } catch (err) {
    next(err);
  }
});

router.post("/appeals", async (req, res, next) => {
  try {
    const db = await getDb();
    const appeal = { ...(req.body || {}), id: uid("appl-") };
    db.agent.appeals.unshift(appeal);
    await save();
    res.json({ appeal });
  } catch (err) {
    next(err);
  }
});

export default router;
