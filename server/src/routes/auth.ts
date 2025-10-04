// src/routes/auth.ts
import express from "express";
import { body, validationResult } from "express-validator";
import { registerUser, loginUser } from "../services/userService";

const router = express.Router();

/**
 * POST /register
 * body: { email, password, participants: string[] }
 */
router.post(
    "/register",
    [
        body("email").isEmail().normalizeEmail(),
        body("password").isLength({ min: 6 }),
        body("participants").isArray().optional({ nullable: true }),
        body("participants.*").isString().trim().escape(),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

        const { email, password, participants = [] } = req.body;

        try {
            const { user, token } = await registerUser(email, participants, password);
            return res.status(201).json({ email: user.email, token });
        } catch (err: any) {
            return res.status(400).json({ message: err.message || "Could not register" });
        }
    }
);

/**
 * POST /login
 * body: { email, password }
 */
router.post(
    "/login",
    [
        body("email").isEmail().normalizeEmail(),
        body("password").isString().notEmpty(),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

        const { email, password } = req.body;

        try {
            const { user, token } = await loginUser(email, password);
            return res.json({ email: user.email, token });
        } catch (err: any) {
            return res.status(401).json({ message: err.message || "Invalid credentials" });
        }
    }
);

export default router;
