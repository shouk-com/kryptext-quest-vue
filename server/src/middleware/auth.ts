// src/middleware/auth.ts
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "change_this_in_prod";

export interface AuthRequest extends Request {
    user?: { id: string; email: string };
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
    const authHeader = req.header("authorization") || req.header("Authorization");
    if (!authHeader) return res.status(401).json({ message: "Missing authorization header" });

    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") {
        return res.status(401).json({ message: "Invalid authorization header" });
    }

    try {
        const payload = jwt.verify(parts[1], JWT_SECRET) as any;
        req.user = { id: payload.id, email: payload.email };
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}
