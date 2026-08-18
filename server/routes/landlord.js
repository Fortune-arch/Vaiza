import { Router } from "express";
import { getDb, save, uid } from "../store.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const db = await getDb();
    res.json(db.landlord);
  } catch (err) {
    next(err);
  }
});

router.patch("/profile", async (req, res, next) => {
  try {
    const db = await getDb();
    db.landlord.profile = { ...db.landlord.profile, ...(req.body || {}) };
    await save();
    res.json({ profile: db.landlord.profile });
  } catch (err) {
    next(err);
  }
});

router.post("/properties", async (req, res, next) => {
  try {
    const db = await getDb();
    const property = { ...(req.body || {}), id: uid("lp-") };
    db.landlord.properties.unshift(property);
    db.landlord.activities.unshift({
      id: uid("act-"),
      text: `"${property.title || "New property"}" added to your portfolio`,
      time: "Just now",
    });
    await save();
    res.json({ property });
  } catch (err) {
    next(err);
  }
});

router.patch("/properties/:id", async (req, res, next) => {
  try {
    const db = await getDb();
    const idx = db.landlord.properties.findIndex((p) => p.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: "Property not found" });
    db.landlord.properties[idx] = { ...db.landlord.properties[idx], ...(req.body || {}) };
    await save();
    res.json({ property: db.landlord.properties[idx] });
  } catch (err) {
    next(err);
  }
});

router.delete("/properties/:id", async (req, res, next) => {
  try {
    const db = await getDb();
    db.landlord.properties = db.landlord.properties.filter((p) => p.id !== req.params.id);
    db.landlord.activities.unshift({
      id: uid("act-"),
      text: "A property was removed from your portfolio",
      time: "Just now",
    });
    await save();
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

router.post("/agents/invite", async (req, res, next) => {
  try {
    const db = await getDb();
    const { name = "", phone = "", email = "" } = req.body || {};
    const agent = {
      id: uid("ag-"),
      name,
      phone,
      email,
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      verified: false,
      properties: 0,
      rating: 0,
      inviteCode: `VZ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      invitedAt: "Just now",
    };
    db.landlord.agents.unshift(agent);
    db.landlord.activities.unshift({
      id: uid("act-"),
      text: `${name} invited as an agent`,
      time: "Just now",
    });
    await save();
    res.json({ agent });
  } catch (err) {
    next(err);
  }
});

export default router;
