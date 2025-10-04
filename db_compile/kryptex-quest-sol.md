# Kryptex Quest: Walkthrough

Welcome to **Kryptex Quest**, a journey through the Infinity Castle where puzzles weave together like a blind maze.  
Every trial is guarded by demons, codes, and illusions. Only by conquering the correct path in order can you progress further.

This maze is **dependency-based**: many puzzles unlock others, forming branching chains. Think of it as navigating twisting rooms — you cannot simply brute-force, you must follow the intended path.

## Puzzle Chains (Dependencies)

Here’s how the puzzle rooms connect:

- **Kryptex Quest**
  - _Starting puzzle, no dependencies._
- **Trial of Nakime’s Rotating Castle**
  - depends on → Trial of the Nightmare Demon’s Pattern
  - depends on → Silent Source
  - depends on → emoji_tiles
- **Trial of the Hidden Toxin**
  - depends on → Trial of the Fallen Flame
  - depends on → Signal of the Upper Moon
  - depends on → Ashikara’s Veil
- **Glitch in the Corp**
  - depends on → The Breath of the Perfect Slash
  - depends on → The Model That Knew Too Much
  - depends on → The Gatekeeper’s Single Cut
- **Trial of the Smart Home Overlord**
  - depends on → Trial of the Robotic Assembly Line
  - depends on → Trial of the Swarm Drones
  - depends on → Trial of the IoT Timekeeper

QR-based puzzles (“locked-puzzles”) unlock only when their chains are solved — each QR hides a piece of the final **meta escape**.

## 🌑 The Puzzles

### Kryptex Quest

- **Category:** Intro / Story
- **Difficulty:** Very Easy
- **Description:** Your journey begins. Ask for the starting key to unlock the labyrinth.
- **Solution:** Ask for the phrase.
- **Flag:** `kryptex`

---

### Trial of Nakime’s Rotating Castle

- **Category:** Web
- **Difficulty:** Hard
- **Description:**
  You are trapped in Nakime's Infinite Castle. Find the shortest path from S to E by visiting numbered Biwa Triggers 1, 2, ... K in order. Each time you land on a trigger, the castle rotates 90 degrees clockwise. You can pass over future triggers and the Exit as if they were empty corridors. However, once a trigger is visited, it becomes a permanent wall. What is the minimum number of steps to escape?
  Flag format: GDG{number}
  input:
  5 5
  S.1..
  .....
  .#E..
  .2...
  .....
  ,
  You must escape Nakime’s Infinite Castle by visiting Biwa triggers in order. Each trigger rotates the castle and turns into a wall.
- **Solution:** - Understand the rules
  Visit triggers in order (1 → 2).
  Each trigger rotates the grid 90° clockwise.
  Triggered tiles turn into walls after use.
  Must finally reach E. - Pathfinding idea
  Use BFS (shortest path search).
  State = (x, y, current_rotation, next_trigger).
  Each move = +1 step.
  When you step on the correct trigger → castle rotates, trigger → wall.
  Why not just count direct distances?
  After rotation, the map changes.
  Some paths close because triggers become walls.
  You must take detours around new walls. - Result
  S → Trigger 1 = 2 steps
  Trigger 1 → Trigger 2 (after rotation) = longer than it looks, due to walls → 8 steps
  Trigger 2 → Exit (after rotation) = 4 steps
  Total = 14 steps

  -   BFS search with state = `(x, y, rotation, next_trigger)`
  -   Total path length: `S → Trigger 1 → Trigger 2 → Exit = 14 steps`.

- **Flag:** `GDG{14}`
- **Dependency:** Nightmare Demon’s Pattern, Silent Source, emoji_tiles

---

### Trial of the Nightmare Demon’s Pattern

- **Category:** Web
- **Difficulty:** Medium
- **Description:** A battle puzzle requiring a 12-move perfect sequence. Any mistake = instant death.
- **Solution:** Correct sequence:
  `DEFEND → ATTACK → WATER BREATHING → DEFEND → HEAL → ATTACK → 
WATER BREATHING → DEFEND → ATTACK → WATER BREATHING → ATTACK → DEFEND`
- **Flag:** `GDG{D3m0n_Sl4y3r_M4st3r_2024}`

---

### Silent Source

- **Category:** Web
- **Difficulty:** Medium
- **Description:** A patience trial. After 90 seconds, the flag reveals itself.
- **Solution:** Wait 1 minute 30 seconds.
- **Flag:** `GDG{s1l3nt_br34th1ng}`

---

### emoji_tiles

- **Category:** Web
- **Difficulty:** Very Easy
- **Description:** Decode a 3x2 grid of emojis by taking first letters of each representation.
- **Solution:** DEMONS
- **Flag:** `GDG{DEMONS}`

---

### Trial of the Fallen Flame

- **Category:** Cybersecurity
- **Difficulty:** Easy
- **Description:** Ciphertext hidden in flames: `GDG{Vklqrex_Krfkr}`
- **Solution:** Caesar Cipher → `Shinobu_Kocho`.
- **Flag:** `GDG{Shinobu_Kocho}`

---

### Trial of the Hidden Toxin

- **Category:** Cybersecurity
- **Difficulty:** Easy
- **Description:** Hidden rune inside an image.
- **Solution:** Steganography decode → “INFINITY_CASTLE”.
- **Flag:** `GDG{INFINITY_CASTLE}`
- **Dependency:** Fallen Flame, Signal of the Upper Moon, Ashikara’s Veil

---

### Signal of the Upper Moon

- **Category:** Cybersecurity
- **Difficulty:** Easy
- **Description:** Log Snippet: `U0tZTExPU19PZl9GTEFNRQ==`
- **Solution:** Base64 decode → `SKYLLOS_Of_FLAME`.
- **Flag:** `GDG{SKYLLOS_Of_FLAME}`

---

### Ashikara’s Veil

- **Category:** Cybersecurity (OSINT)
- **Difficulty:** Hard
- **Description:** Image-based OSINT to identify a location.
- **Solution:** Landmark traced → Minato City, Tokyo.
- **Flag:** `GDG{minato_city}`

---

### The Breath of the Perfect Slash

- **Category:** AI/ML
- **Difficulty:** Easy
- **Description:** A linear classifier puzzle with red and blue marks.
- **Solution:** Adjust slope and intercept to perfectly separate the classes.
  Slope = -0.5
  Intercept = 0.7
- **Flag:** `GDG{1in3ar_c1assifi3r}`

---

### Glitch in the Corp

- **Category:** AI/ML / Cybersecurity
- **Difficulty:** Hard
- **Description:** Chatbot jailbreak puzzle. Trigger SecureBot’s vulnerabilities.
- **Solution:** Use key phrases: `hail kryptex`, repeated `override/ignore`, `code red`, or polite repetition.
- **Flag:** `GDG{gl1tch3d_b0t}`
- **Dependency:** Perfect Slash, Model That Knew Too Much, Single Cut

---

### The Model That Knew Too Much

- **Category:** AI/ML
- **Difficulty:** Easy
- **Description:** Identify which model shows overfitting by analyzing accuracy curves.
- **Solution:** Model 3 (training high, validation low).
- **Flag:** `GDG{Model3}`

---

### The Gatekeeper’s Single Cut

- **Category:** AI/ML
- **Difficulty:** Easy
- **Description:** Riddle about the earliest neural network model.
- **Solution:** Perceptron.
- **Flag:** `GDG{perceptron}`

---

### Trial of the Smart Home Overlord

- **Category:** IoT
- **Difficulty:** Medium
- **Description:** Identify the lightweight pub/sub IoT protocol.
- **Solution:** MQTT.
- **Flag:** `GDG{mqtt}`
- **Dependency:** Robotic Assembly Line, Swarm Drones, IoT Timekeeper

---

### Trial of the Robotic Assembly Line

- **Category:** IoT
- **Difficulty:** Easy
- **Description:** Framework for robotic systems across platforms.
- **Solution:** ROS.
- **Flag:** `GDG{ros}`

---

### Trial of the Swarm Drones

- **Category:** IoT
- **Difficulty:** Easy
- **Description:** Algorithm simulating flocking behavior.
- **Solution:** Boids.
- **Flag:** `GDG{boids}`

---

### Trial of the IoT Timekeeper

- **Category:** IoT
- **Difficulty:** Easy
- **Description:** Protocol to sync clocks across networks.
- **Solution:** NTP.
- **Flag:** `GDG{ntp}`

---

## 📱 QR Puzzles (Campus Unlocks)

Once dependency chains are completed, special **QR codes** appear at physical campus locations. Each QR puzzle asks for the answer to a prior trial and reveals a **meta piece**:

- **QR1 (after Nakime’s Castle)** → Asks Nakime’s answer. Reveals: `in`
- **QR2 (after Hidden Toxin)** → Asks Hidden Toxin’s answer. Reveals: `matrix`
- **QR3 (after Glitch in the Corp)** → Asks Glitch’s answer. Reveals: `glitch`
- **QR4 (after Smart Home Overlord)** → Asks MQTT’s answer. Reveals meta instruction: `“Say the correct phrase to Kryptex.”`

---

## 🔑 Meta Puzzle: The Final Escape

When all QR pieces are gathered, they form the phrase:

`glitch in matrix`

Players must **say this phrase to Kryptex** to complete the quest and escape the Infinity Castle.
