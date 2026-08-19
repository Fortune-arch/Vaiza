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
    const prev = db.landlord.properties[idx];
    db.landlord.properties[idx] = { ...prev, ...(req.body || {}) };
    if (
      db.landlord.selfAgent &&
      prev.agent === db.landlord.selfAgent.name &&
      db.landlord.properties[idx].agent !== prev.agent
    ) {
      db.landlord.selfAgent.properties = Math.max(
        0,
        (db.landlord.selfAgent.properties || 1) - 1
      );
    }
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

router.post("/self-agent", async (req, res, next) => {
  try {
    const db = await getDb();
    const { name = "", phone = "", email = "", propertyIds = [] } = req.body || {};
    const ids = Array.isArray(propertyIds) ? propertyIds : [];

    let self = db.landlord.selfAgent;
    if (!self) {
      self = {
        id: "self-agent",
        name,
        phone,
        email,
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
        verified: true,
        properties: 0,
        rating: 0,
        since: "Just now",
      };
      db.landlord.selfAgent = self;
    } else if (name) {
      self.name = name;
      self.phone = phone;
      self.email = email;
    }

    if (ids.length > 0) {
      db.landlord.properties = db.landlord.properties.map((p) =>
        ids.includes(p.id)
          ? {
              ...p,
              agent: self.name,
              agentPhoto: self.photo,
              prevAgent: p.agent || "",
              prevAgentPhoto: p.agentPhoto || "",
            }
          : p
      );
    }
    self.properties = db.landlord.properties.filter((p) => p.agent === self.name).length;

    db.landlord.activities.unshift({
      id: uid("act-"),
      text: ids.length
        ? `You are now the agent for ${ids.length} propert${ids.length === 1 ? "y" : "ies"}`
        : "You are now managing your properties as your own agent",
      time: "Just now",
    });
    await save();
    res.json({ selfAgent: self });
  } catch (err) {
    next(err);
  }
});

router.delete("/self-agent", async (req, res, next) => {
  try {
    const db = await getDb();
    const mode = req.body?.mode === "restore" ? "restore" : "leave-empty";
    const self = db.landlord.selfAgent;
    if (self) {
      db.landlord.properties = db.landlord.properties.map((p) => {
        if (p.agent !== self.name) return p;
        if (mode === "restore" && p.prevAgent) {
          return {
            ...p,
            agent: p.prevAgent,
            agentPhoto: p.prevAgentPhoto,
            prevAgent: "",
            prevAgentPhoto: "",
          };
        }
        return {
          ...p,
          agent: "",
          agentPhoto: "",
          prevAgent: "",
          prevAgentPhoto: "",
          status: p.status === "listed" ? "unlisted" : p.status,
        };
      });
    }
    db.landlord.selfAgent = null;
    db.landlord.activities.unshift({
      id: uid("act-"),
      text: "You stopped being your own agent",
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
    if (db.landlord.selfAgent) {
      return res.status(400).json({
        error: "You're managing properties as your own agent — agent invites are disabled.",
      });
    }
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
