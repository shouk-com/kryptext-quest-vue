// src/services/userService.ts
import { db, Timestamp } from "../firebase";
import * as bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const users = db.collection("users");
const JWT_SECRET = process.env.JWT_SECRET || "change_this_in_prod";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

export interface DbUser {
    id?: string;
    email: string;
    participants?: string[];
    password?: string; 
    createdAt?: FirebaseFirestore.Timestamp;
}

export async function registerUser(
    email: string,
    participants: string[],
    password: string
) {
    const existing = await users.where("email", "==", email).limit(1).get();
    if (!existing.empty) {
        throw new Error("User already exists");
    }

    const hashed = await bcrypt.hash(password, 10);
    const docRef = await users.add({
        email,
        participants,
        password: hashed,
        createdAt: Timestamp.now(),
    });

    const user: DbUser = {
        id: docRef.id,
        email,
        participants,
    };

    const token = generateToken({ id: docRef.id, email });

    return { user, token };
}

export async function loginUser(email: string, password: string) {
    const snapshot = await users.where("email", "==", email).limit(1).get();
    if (snapshot.empty) {
        throw new Error("Invalid credentials");
    }
    const doc = snapshot.docs[0];
    const data = doc.data() as DbUser;
    const hashed = data.password || "";

    const ok = await bcrypt.compare(password, hashed);
    if (!ok) {
        throw new Error("Invalid credentials");
    }

    const user: DbUser = { id: doc.id, email: data.email, participants: data.participants };

    const token = generateToken({ id: doc.id, email: data.email });

    return { user, token };
}

function generateToken(payload: { id: string; email: string }) {
    return jwt.sign(payload, JWT_SECRET);
}
