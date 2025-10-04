// src/services/solveService.ts
import { db, Timestamp } from "../firebase";

const solves = db.collection("solves");

export type PuzzleEntry = {
    isSolved: boolean;
    solvedAt: FirebaseFirestore.Timestamp | null;
};

export type SolveDoc = {
    teamId: string;
    puzzles: Record<string, PuzzleEntry>;
};

export async function getSolveStatus(teamId: string): Promise<SolveDoc> {
    const doc = await solves.doc(teamId).get();
    if (!doc.exists) {
        return { teamId, puzzles: {} };
    }
    const data = doc.data() as any;
    // ensure shape
    return {
        teamId,
        puzzles: data.puzzles || {},
    };
}

export async function solvePuzzle(
    teamId: string,
    puzzleId: string
): Promise<{ success: boolean; solvedAt: FirebaseFirestore.Timestamp }> {
    const teamRef = solves.doc(teamId);

    const solvedAt = Timestamp.now();

    // Use merge to only update this puzzle
    await teamRef.set(
        {
            teamId,
            puzzles: {
                [puzzleId]: {
                    isSolved: true,
                    solvedAt,
                },
            },
        },
        { merge: true }
    );

    return { success: true, solvedAt };
}
