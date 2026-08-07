import { NextFunction, Request, Response } from "express";
import { verifySession } from "../lib/jwt";

export const SESSION_COOKIE_NAME = "taskflow_session";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const token = req.cookies?.[SESSION_COOKIE_NAME];
  const session = typeof token === "string" ? verifySession(token) : null;

  if (!session) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  req.userId = session.userId;
  next();
}
