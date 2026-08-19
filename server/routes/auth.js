import { Router } from "express";
import crypto from "node:crypto";
import { getDb, save, uid } from "../store.js";
import { requireAuth } from "../middleware.js";

const router = Router();

const displayNameFor = (role, { name, phone, email }) => {
  if (name) return name;
  if (phone) return phone.slice(0, 8);
  if (email) return email.split("@")[0];
  return role === "tenant" ? "Renter" : role;
};

router.post("/login", async (req, res, next) => {
  try {
    const {
      role,
      name = "",
      phone = "",
      email = "",
      method = "phone",
      businessName = "",
      nin_verified = false,
      landlordVerified = false,
    } = req.body || {};
    const key = method === "email" ? email.trim() : phone.trim();
    if (!key) return res.status(400).json({ error: "Contact required" });

    const db = await getDb();
    let user = db.users.find(
      (u) => u.role === role && u.method === method && u.contactKey === key
    );

    if (!user) {
      user = {
        id: uid("u-"),
        role,
        name: displayNameFor(role, { name, phone, email }),
        phone: method === "phone" ? key : phone,
        email: method === "email" ? key : email,
        method,
        businessName,
        contactKey: key,
        nin_verified: Boolean(nin_verified),
        landlordVerified: Boolean(landlordVerified),
      };
      db.users.push(user);
    } else {
      if (name) user.name = name;
      if (businessName) user.businessName = businessName;
    }

    const token = crypto.randomUUID();
    db.sessions[token] = { userId: user.id };
    await save();

    res.json({ user, token });
  } catch (err) {
    next(err);
  }
});

router.get("/me", async (req, res, next) => {
  try {
    if (!req.user) return res.status(401).json({ error: "Authentication required" });
    res.json({ user: req.user });
  } catch (err) {
    next(err);
  }
});

router.post("/logout", async (req, res, next) => {
  try {
    const db = await getDb();
    if (req.token && db.sessions[req.token]) {
      delete db.sessions[req.token];
      await save();
    }
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

router.post("/verify-nin", requireAuth, async (req, res, next) => {
  try {
    const db = await getDb();
    db.users.find((u) => u.id === req.user.id).nin_verified = true;
    await save();
    res.json({ user: req.user });
  } catch (err) {
    next(err);
  }
});

router.post("/verify-landlord", requireAuth, async (req, res, next) => {
  try {
    const db = await getDb();
    db.users.find((u) => u.id === req.user.id).landlordVerified = true;
    await save();
    res.json({ user: req.user });
  } catch (err) {
    next(err);
  }
});

export default router;
