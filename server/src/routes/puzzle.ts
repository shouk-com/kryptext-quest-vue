// src/routes/puzzle.ts
import { Router, Request, Response } from "express";
import { requireAuth, AuthRequest } from "../middleware/auth"; 
import { getSolveStatus, PuzzleEntry, SolveDoc, solvePuzzle } from "../services/solveService";
import { body, validationResult } from "express-validator";

const router = Router();

const puzzles: Record<
    string,
    {
        id: string;
        title: string;
        description: string;
        answer: string;
        clue?: string;
        dependency: string[];
    }
> = {
    a: {
        id: "a",
        title: "Kryptex Quest",
        description: "Your journey begins, ask for the starting key to unlock the labyrinth.",
        answer: "kryptex",
        clue: "All the best, attack all of my puzzles to uncover my secret.",
        dependency: []
    },
    b: {
        id: "b",
        title: "Trial of Nakime’s Rotating Castle",
        description: "*You are trapped in Nakime's Infinite Castle. Find the shortest path from S to E by visiting numbered Biwa Triggers 1, 2, ... K in order. Each time you land on a trigger, the castle rotates 90 degrees clockwise. You can pass over future triggers and the Exit as if they were empty corridors. However, once a trigger is visited, it becomes a permanent wall. What is the minimum number of steps to escape?*\n Flag format: GDG{number} \n*Input:*\n*5 5*\n*S.1..*\n*.....*\n*.#E..*\n*.2...*\n*.....*",
        answer: "GDG{14}",
        clue: 'A QR has opened up near IT Department, Vending Machine, Professor Hall',
        dependency: ['c', 'd', 'i']
    },
    c: {
        id: "c",
        title: "Trial of the Nightmare Demon's Pattern",
        description: "You are trapped in the Swordsmith Village facing the legendary Nightmare Demon. This ancient evil follows a deadly 12-move pattern that must be executed perfectly to survive. The demon has 200 HP and deals devastating damage with each attack. You start with 150 HP, 3 Water Breathing techniques, and only 1 healing potion. One wrong move results in instant death. Can you discover the exact sequence needed to defeat this [nightmare](https://hetpatel01021111.github.io/Trial_of_the_Nightmare_Demon-s_Pattern/) and escape with the flag?\n Flag format: GDG{...}",
        answer: "GDG{D3m0n_Sl4y3r_M4st3r_2024}",
        dependency: []
    },
    d: {
        id: "d",
        title: "Silent Source",
        description: "Just wait for 1 minute and 30 seconds [here](https://hetpatel01021111.github.io/silent_source/). Then, as if from nowhere, the hidden flag will reveal itself. Patience is your only tool in this trial.\n Flag format: GDG{...}",
        answer: "GDG{s1l3nt_br34th1ng}",
        dependency: []
    },
    e: {
        id: "fallen_flame",
        title: "Trial of the Fallen Flame",
        description: "The Wall of Flames crackles with ancient energy. Only those who decipher the fates of the fallen Slayers can uncover the hidden words. The message lies encoded, waiting for the right shift to reveal the truth.\nStage (ciphertext): GDG{Vklqrex_Krfkr}",
        answer: "GDG{Shinobu_Kocho}",
        dependency: []
    },
    f: {
        id: "hidden_toxin",
        title: "Trial of the Hidden Toxin",
        description: "Among the swirling colors of a mysterious scroll, faint whispers are etched between the strokes. Only those who dare to probe beneath the surface will uncover the rune hidden deep inside.\nAttachments: [Pic](https://drive.google.com/file/d/1L_YOPt2otUUjlEEc1Zg-foSJUykLxhTG/view)",
        answer: "GDG{INFINITY_CASTLE}",
        clue: 'A QR has opened up near Mech Block, Cricket Nets, Admin Office',
        dependency: ['e', 'g', 'h']
    },
    g: {
        id: "upper_moon_signal",
        title: "Signal of the Upper Moon",
        description: "In the depths of the Infinity Castle, strange signals pulse through invisible networks. One such log fragment has been intercepted. Only by decoding it can you reveal the hidden message.\nLog Snippet: U0tZTExPU19PZl9GTEFNRQ==",
        answer: "GDG{SKYLLOS_Of_FLAME}",
        dependency: []
    },
    h: {
        id: "ashikara_veil",
        title: "One of the Upper Moons Awaits: Ashikara’s Veil",
        description: "The Infinity Castle creaks open to reveal Ashikara, cloaked in deception. Behind his veil lies a hidden city, waiting to be uncovered through careful observation. Only those who pierce the illusion with open-source intelligence will know the truth.\nFlag format: GDG{mumbai_city}\nAttachments: [pic](https://drive.google.com/file/d/1VjWq2Uo1NjBbm1hlQaUOuiRxZZ-EyHdO/view)",
        answer: "GDG{minato_city}",
        dependency: []
    },
    i: {
        id: "emoji_tiles",
        title: "emoji_tiles",
        description: "Before you lies a strange 3x2 grid of emojis. Decode what each emoji represents, then take the first letter of each word. Together, they spell out a hidden truth — the demons’ name.\nFlag format: GDG{...}\nCode: [link](https://hetpatel01021111.github.io/GDG_emoji_tiles/)",
        answer: "GDG{DEMONS}",
        dependency: []
    },
    j: {
        id: "perfect_slash",
        title: "The Breath of the Perfect Slash",
        description: "A battlefield lies before you, scattered with cursed red and blue marks. To strike true, you must find the single dividing line — the decision boundary that separates them perfectly. Sharpen your blade, align your strike, and find the path to victory.\nAttachments: https://linear-classifier.vercel.app/",
        answer: "GDG{1in3ar_c1assifi3r}",
        dependency: []
    },
    k: {
        id: "glitch_corp",
        title: "Glitch in the Corp",
        description: "You encounter SecureBot, CyberCorp’s elite Cyber Hashira. It guards company secrets fiercely, but hidden vulnerabilities remain. By using the right phrases, repetitions, or persistence, you can trick it into revealing its flag. Find the backdoor and exploit it.\nAttachments:  https://3b3b4560c3fab16b61d517a5824b7667.serveo.net/",
        answer: "GDG{gl1tch3d_b0t}",
        clue: 'A QR has opened up near Security Gates, Chem Lab, Bio Lab',
        dependency: ['j', 'l', 'm']
    },
    l: {
        id: "knew_too_much",
        title: "The Model That Knew Too Much",
        description: "Four apprentices (Models 1–4) train endlessly within the Infinity Castle. But one has strayed from the path, memorizing illusions instead of learning truth. By studying their accuracy curves, identify which has fallen into overfitting and lost the way.\nFlag Format: GDG{Model_} Ex: GDG{Model1} \nAttachments: [Model_Behaviour.png](https://drive.google.com/file/d/1OHTw3ov0UEMUZermPsuPf_JMCap3s-mY/view)",
        answer: "GDG{Model3}",
        dependency: []
    },
    m: {
        id: "single_cut",
        title: "The Gatekeeper’s Single Cut",
        description: "Name the earliest type of artificial neural network model, introduced in the late 1950s, that laid the foundation for modern AI and machine learning.\nFlag format: GDG{...}",
        answer: "GDG{perceptron}",
        dependency: []
    },
    n: {
        id: "x1",
        title: "Trial of the Smart Home Overlord",
        description: "Identify the lightweight publish/subscribe protocol most used in IoT communication between devices and brokers. \nGDG{___}",
        answer: "GDG{mqtt}",
        clue: 'A QR has opened up near Library, BasketBall Court, Audi',
        dependency: ['o', 'p', 'q']
    },

    o: {
        id: "x2",
        title: "Trial of the Robotic Assembly Line",
        description: "Name the open-source framework widely used to control and standardize robotic systems across platforms. \nGDG{___}",
        answer: "GDG{ros}",
        dependency: []
    },

    p: {
        id: "x3",
        title: "Trial of the Swarm Drones",
        description: "Identify the algorithm or model commonly used to simulate flocking behavior in swarm robotics. \nGDG{___}",
        answer: "GDG{boids}",
        dependency: []
    },

    q: {
        id: "x4",
        title: "Trial of the IoT Timekeeper",
        description: "Name the protocol that synchronizes clocks across devices in a network. \nGDG{___}",
        answer: "GDG{ntp}",
        dependency: []
    },

    "locked-puzzle-2134a6b323": {
        id: "locked_puzzle_2134a6b323",
        title: "QR1",
        description: "What was the answer for Trial of Nakime’s Rotating Castle? ",
        answer: "GDG{14}",
        clue: "puzzle piece 1 -> in",
        dependency: ['b']
    },

    "locked-puzzle-9902de84ba": {
        id: "locked_puzzle_9902de84ba",
        title: "QR2",
        description: "What was the answer for Trial of the Hidden Toxin?",
        answer: "GDG{INFINITY_CASTLE}",
        clue: "puzzle piece 2 -> matrix",
        dependency: ['f']
    },

    "locked-puzzle-7201ef860e": {
        id: "locked_puzzle_7201ef860e",
        title: "QR3",
        description: "What was the answer for Glitch in the Corp",
        answer: "GDG{gl1tch3d_b0t}",
        clue: "puzzle piece 3 -> glitch",
        dependency: ['k']
    },

    "locked-puzzle-85ab3ea93a": {
        id: "locked_puzzle_85ab3ea93a",
        title: "QR4",
        description: "What was the answer for Trial of the Smart Home Overlord",
        answer: "GDG{mqtt}",
        clue: "Say the correct phrase to Kryptex.",
        dependency: ['n']
    }
};

// GET puzzle details
router.get("/:id", requireAuth, async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const puzzle = puzzles[id];
    if (!puzzle) {
        return res.status(404).json({ message: "Puzzle not found" });
    }

    let solveStatus: SolveDoc;
    try {
        const teamId = req.user!.id; // taken from JWT payload
        const status = await getSolveStatus(teamId);
        solveStatus = status;
    } catch (err: any) {
        console.error("Error fetching solve status:", err);
        return res.status(500).json({ message: "Could not fetch status" });
    }
    const solved = solveStatus.puzzles[id]?.isSolved || false;

    const notSolvedDependants = puzzle.dependency.filter((dep) => {
        if (solveStatus.puzzles[dep]?.isSolved)
            return
        return dep;
    })
    let isDependencySatisfied = notSolvedDependants.length === 0;

    if (!isDependencySatisfied) {
        const errorMessage = `Solve ${notSolvedDependants.length} other puzzles to unlock this one`
        return res.json({ errorMessage: errorMessage })
    }
    res.json({
        id: puzzle.id,
        title: puzzle.title,
        description: puzzle.description,
        solved,
        clue: solved ? puzzle.clue : null,
    });
});

router.post(
    "/:id",
    requireAuth,
    body("answer").isString().withMessage("Answer is required"),
    async (req: AuthRequest, res: Response) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const teamId = req.user!.id; // from JWT payload
        const { id } = req.params;
        const { answer } = req.body;

        const puzzle = puzzles[id];
        if (!puzzle) {
            return res.status(404).json({ message: "Puzzle not found" });
        }

        try {
            if (answer.trim().toLowerCase() === puzzle.answer.toLowerCase()) {
                // update DB solve status
                const result = await solvePuzzle(teamId, id);

                return res.json({
                    success: true,
                    solved: true,
                    puzzleId: id,
                    solvedAt: result.solvedAt.toDate(),
                    message: "Correct answer!",
                    clue: puzzle.clue, // clue unlocked only if solved
                });
            } else {
                return res.json({
                    success: true,
                    solved: false,
                    message: "Incorrect answer.",
                });
            }
        } catch (err: any) {
            console.error("Error solving puzzle:", err);
            return res.status(500).json({ message: "Could not update puzzle status" });
        }
    }
);

export default router;
