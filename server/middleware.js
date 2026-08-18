import { getDb } from "./store.js";

export async function attachUser(req, _res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    const db = await getDb();
    const session = token ? db.sessions[token] : null;
    const user = session ? db.users.find((u) => u.id === session.userId) : null;
    req.user = user || null;
    req.token = token || null;
    next();
  } catch (err) {
    next(err);
  }
}

export function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: "Authentication required" });
  }
  next();
}
