import admin from "firebase-admin";
import serviceAccount from "./service-key.json" with { type: "json" };
import fs from "fs";

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
});

const db = admin.firestore();

interface DbUser {
    id?: string;
    email: string;
    participants?: string[];
    password?: string;
    createdAt?: admin.firestore.Timestamp;
}

export type DbPuzzleEntry = {
    isSolved: boolean;
    solvedAt: FirebaseFirestore.Timestamp | null;
};

export type DbSolveDoc = {
    teamId: string;
    puzzles: Record<string, DbPuzzleEntry>;
};

async function writeUsers() {
    const snapshot = await db.collection("users").limit(100).orderBy("createdAt").get();

    const users: DbUser[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as DbUser),
    }));

    const usersWithDates = users.map((u) => ({
        ...u,
        createdAt: u.createdAt ? u.createdAt.toDate().toISOString() : undefined,
    }));

    fs.writeFileSync("users.json", JSON.stringify(usersWithDates, null, 2));
    console.log("✅ Users written to users.json");
}

async function writePuzzles() {
    const snapshot = await db.collection("solves").limit(100).get();

    const solves: DbSolveDoc[] = snapshot.docs.map((doc) => ({
        // docId: doc.id,
        ...(doc.data() as DbSolveDoc),
    }));

    const solvesWithDates = solves.map((s) => ({
        ...s,
        puzzles: Object.fromEntries(
            Object.entries(s.puzzles || {}).map(([puzzleId, entry]) => [
                puzzleId,
                {
                    ...entry,
                    solvedAt: entry.solvedAt ? entry.solvedAt.toDate().toISOString() : null,
                },
            ])
        ),
    }));

    fs.writeFileSync("puzzles.json", JSON.stringify(solvesWithDates, null, 2));
    console.log("✅ Puzzles written to puzzles.json");
}


interface User {
    id: string;
    email: string;
    participants?: string[];
    createdAt?: string;
}

interface PuzzleEntry {
    isSolved: boolean;
    solvedAt: string | null;
}

interface SolveDoc {
    teamId: string;
    puzzles: Record<string, PuzzleEntry>;
}

function processData() {
    const users: User[] = JSON.parse(fs.readFileSync("users.json", "utf-8"));
    const puzzles: SolveDoc[] = JSON.parse(fs.readFileSync("puzzles.json", "utf-8"));

    const emailSet = new Set<string>();

    users.forEach((u) => {
        if (u.email) emailSet.add(u.email.toLowerCase());
        (u.participants || []).forEach((p) => emailSet.add(p.toLowerCase()));
    });

    const unifiedEmails = Array.from(emailSet);

    fs.writeFileSync("emails.json", JSON.stringify(unifiedEmails, null, 2));
    console.log("✅ Unified emails written to emails.json");

    const rows: string[] = [];
    rows.push("id,email,teamCreatedAt,noOfSolves,timeAtLastSolve");

    users.forEach((u) => {
        const team = puzzles.find((p) => p.teamId === u.id);

        let noOfSolves = 0;
        let lastSolve: string | null = null;

        if (team) {
            const solvedEntries = Object.values(team.puzzles).filter((p) => p.isSolved);
            noOfSolves = solvedEntries.length;

            if (solvedEntries.length > 0) {
                lastSolve = solvedEntries
                    .map((p) => p.solvedAt)
                    .filter((t): t is string => !!t)
                    .sort()
                    .pop() || null;
            }
        }

        rows.push(
            [
                u.id,
                u.email || "",
                u.createdAt || "",
                noOfSolves.toString(),
                lastSolve || "",
            ].join(",")
        );
    });

    fs.writeFileSync("teams.csv", rows.join("\n"));
    console.log("✅ Teams CSV written to teams.csv");
}





async function main() {
    // await writeUsers();
    // await writePuzzles();

    // Run the processor
    processData();
}

main().catch(console.error);
