import type { GraphSpec, Question } from "@/lib/types";

// Original questions written for StudyHub, modeled on the learning objectives
// in the AP Physics 1 CED, Unit 1. Uses g = 9.8 m/s² (AP equation sheet).
// reviewStatus stays "unreviewed" until a person double-checks the question.

const base = {
  courseId: "physics-1" as const,
  unitId: "unit-1",
  source:
    "Original — written for StudyHub from AP Physics 1 CED Unit 1 learning objectives",
  reviewStatus: "unreviewed" as const,
};

// ---------- Shared graphs ----------

const xtTrip: GraphSpec = {
  xLabel: "time (s)",
  yLabel: "position (m)",
  xMax: 6,
  yMin: 0,
  yMax: 8,
  xStep: 1,
  yStep: 2,
  points: [
    [0, 0],
    [2, 6],
    [4, 6],
    [6, 0],
  ],
};

const vtRamp: GraphSpec = {
  xLabel: "time (s)",
  yLabel: "velocity (m/s)",
  xMax: 6,
  yMin: 0,
  yMax: 10,
  xStep: 1,
  yStep: 2,
  points: [
    [0, 0],
    [4, 8],
    [6, 8],
  ],
};

const xtCurve: GraphSpec = {
  xLabel: "time (s)",
  yLabel: "position (m)",
  xMax: 4,
  yMin: 0,
  yMax: 8,
  xStep: 1,
  yStep: 2,
  points: Array.from({ length: 17 }, (_, i) => {
    const t = i * 0.25;
    return [t, 0.5 * t * t] as [number, number];
  }),
};

const vtNegative: GraphSpec = {
  xLabel: "time (s)",
  yLabel: "velocity (m/s)",
  xMax: 5,
  yMin: -4,
  yMax: 4,
  xStep: 1,
  yStep: 2,
  points: [
    [0, -2],
    [5, -2],
  ],
};

const vtCrossing: GraphSpec = {
  xLabel: "time (s)",
  yLabel: "velocity (m/s)",
  xMax: 6,
  yMin: -8,
  yMax: 8,
  xStep: 1,
  yStep: 2,
  points: [
    [0, 6],
    [6, -6],
  ],
};

export const unit1Questions: Question[] = [
  // ======================= 1.1 Scalars and Vectors =======================
  {
    ...base,
    id: "p1-u1-001",
    lessonId: "1-1",
    kind: "mcq",
    difficulty: "easy",
    prompt: "Which of the following quantities is a vector?",
    choices: [
      { id: "a", text: "Speed" },
      { id: "b", text: "Distance" },
      { id: "c", text: "Displacement" },
      { id: "d", text: "Time" },
    ],
    answer: "c",
    explanation:
      "Displacement has a size and a direction (e.g. 25 m east), so it's a vector. Speed, distance and time only have a size.",
    tags: ["scalars", "vectors"],
  },
  {
    ...base,
    id: "p1-u1-002",
    lessonId: "1-1",
    kind: "multi",
    difficulty: "easy",
    prompt: "Select ALL of the scalar quantities.",
    choices: [
      { id: "a", text: "Mass" },
      { id: "b", text: "Velocity" },
      { id: "c", text: "Temperature" },
      { id: "d", text: "Acceleration" },
      { id: "e", text: "Distance" },
    ],
    answer: ["a", "c", "e"],
    explanation:
      "Mass, temperature and distance have no direction, so they are scalars. Velocity and acceleration both have a direction, so they are vectors.",
    tags: ["scalars", "vectors"],
  },
  {
    ...base,
    id: "p1-u1-003",
    lessonId: "1-1",
    kind: "numeric",
    difficulty: "easy",
    prompt:
      "A runner jogs 40 m east, then turns around and jogs 15 m west. What total distance did the runner travel?",
    answer: 55,
    unit: "m",
    explanation:
      "Distance adds up the whole path, ignoring direction: 40 m + 15 m = 55 m.",
    tags: ["distance"],
  },
  {
    ...base,
    id: "p1-u1-004",
    lessonId: "1-1",
    kind: "numeric",
    difficulty: "easy",
    prompt:
      "The same runner jogs 40 m east, then 15 m west. What is the magnitude of the runner's displacement?",
    answer: 25,
    unit: "m",
    explanation:
      "Take east as +. Displacement = (+40 m) + (−15 m) = +25 m, i.e. 25 m east. The magnitude is 25 m.",
    tags: ["displacement"],
  },
  {
    ...base,
    id: "p1-u1-005",
    lessonId: "1-1",
    kind: "mcq",
    difficulty: "easy",
    prompt:
      "On a track where +x points to the right, a cart has a velocity of −3 m/s. What does this tell you?",
    choices: [
      { id: "a", text: "The cart is slowing down at 3 m/s each second." },
      { id: "b", text: "The cart is moving to the left at 3 m/s." },
      { id: "c", text: "The cart is 3 m to the left of the origin." },
      { id: "d", text: "The cart is moving to the right and slowing down." },
    ],
    answer: "b",
    explanation:
      "The sign of velocity only gives direction. −3 m/s means moving in the −x direction (left) with speed 3 m/s. It says nothing about speeding up or slowing down, or about where the cart is.",
    tags: ["velocity", "sign convention"],
  },
  {
    ...base,
    id: "p1-u1-006",
    lessonId: "1-1",
    kind: "mcq",
    difficulty: "medium",
    prompt:
      "A student runs exactly one lap of a 400 m circular track in 100 s, finishing where they started. What are their average speed and the magnitude of their average velocity?",
    choices: [
      { id: "a", text: "Average speed 4 m/s; average velocity 4 m/s" },
      { id: "b", text: "Average speed 0 m/s; average velocity 4 m/s" },
      { id: "c", text: "Average speed 4 m/s; average velocity 0 m/s" },
      { id: "d", text: "Average speed 0 m/s; average velocity 0 m/s" },
    ],
    answer: "c",
    explanation:
      "Average speed = distance ÷ time = 400 m ÷ 100 s = 4 m/s. Average velocity = displacement ÷ time, and ending where you started means displacement = 0, so average velocity = 0.",
    tags: ["speed", "velocity", "displacement"],
  },

  // ============ 1.2 Displacement, Velocity, and Acceleration =============
  {
    ...base,
    id: "p1-u1-007",
    lessonId: "1-2",
    kind: "numeric",
    difficulty: "easy",
    prompt:
      "A car starts from rest and speeds up uniformly to 20 m/s in 5.0 s. What is the magnitude of its acceleration?",
    answer: 4,
    unit: "m/s²",
    explanation: "a = Δv ÷ Δt = (20 m/s − 0) ÷ 5.0 s = 4 m/s².",
    tags: ["acceleration"],
  },
  {
    ...base,
    id: "p1-u1-008",
    lessonId: "1-2",
    kind: "numeric",
    difficulty: "medium",
    prompt:
      "A car starts from rest and accelerates uniformly at 4.0 m/s² for 5.0 s. How far does it travel in that time?",
    answer: 50,
    unit: "m",
    explanation:
      "Use x − x₀ = v₀t + ½at². With v₀ = 0: ½ × 4.0 × 5.0² = ½ × 4 × 25 = 50 m.",
    tags: ["kinematic equations"],
  },
  {
    ...base,
    id: "p1-u1-009",
    lessonId: "1-2",
    kind: "numeric",
    difficulty: "medium",
    prompt:
      "A ball is dropped from rest from a height of 20 m. Ignoring air resistance, how long does it take to reach the ground? (g = 9.8 m/s²)",
    answer: 2.02,
    unit: "s",
    tolerance: 0.03,
    explanation:
      "Starting from rest, the drop height is h = ½gt², so t = √(2h ÷ g) = √(40 ÷ 9.8) = √4.08 ≈ 2.0 s.",
    tags: ["free fall", "kinematic equations"],
  },
  {
    ...base,
    id: "p1-u1-010",
    lessonId: "1-2",
    kind: "mcq",
    difficulty: "medium",
    prompt:
      "A ball is thrown straight up. At the very top of its path, which statement is true? (Ignore air resistance.)",
    choices: [
      { id: "a", text: "Velocity is zero and acceleration is zero." },
      {
        id: "b",
        text: "Velocity is zero and acceleration is 9.8 m/s² downward.",
      },
      {
        id: "c",
        text: "Velocity is 9.8 m/s downward and acceleration is zero.",
      },
      {
        id: "d",
        text: "Velocity is zero and acceleration is 9.8 m/s² upward.",
      },
    ],
    answer: "b",
    explanation:
      "The ball stops for an instant, so v = 0. But gravity never switches off. Acceleration is 9.8 m/s² downward the whole flight, including at the top. That's why it starts coming back down.",
    tags: ["free fall", "misconception"],
  },
  {
    ...base,
    id: "p1-u1-011",
    lessonId: "1-2",
    kind: "mcq",
    difficulty: "medium",
    prompt:
      "An object has a negative velocity and a negative acceleration. The object is…",
    choices: [
      { id: "a", text: "slowing down" },
      { id: "b", text: "speeding up" },
      { id: "c", text: "moving at constant speed" },
      { id: "d", text: "at rest" },
    ],
    answer: "b",
    explanation:
      "When velocity and acceleration have the same sign, the object speeds up. Both negative means it's moving in the − direction and getting faster in that direction.",
    tags: ["acceleration", "sign convention"],
  },
  {
    ...base,
    id: "p1-u1-012",
    lessonId: "1-2",
    kind: "numeric",
    difficulty: "medium",
    prompt:
      "A car moving at 30 m/s brakes with a constant deceleration of 6.0 m/s² until it stops. How far does it travel while braking?",
    answer: 75,
    unit: "m",
    explanation:
      "No time given, so use v² = v₀² + 2aΔx. 0 = 30² + 2(−6.0)Δx → 0 = 900 − 12Δx → Δx = 75 m.",
    tags: ["kinematic equations", "stopping distance"],
  },
  {
    ...base,
    id: "p1-u1-013",
    lessonId: "1-2",
    kind: "mcq",
    difficulty: "hard",
    prompt:
      "A car's stopping distance is D when it brakes from speed v. If it brakes with the same deceleration from speed 2v, what is its stopping distance?",
    choices: [
      { id: "a", text: "D" },
      { id: "b", text: "√2·D" },
      { id: "c", text: "2D" },
      { id: "d", text: "4D" },
    ],
    answer: "d",
    explanation:
      "From 0 = v² − 2aD, D = v² ÷ 2a. Distance is proportional to the square of speed, so doubling v multiplies D by 2² = 4.",
    tags: ["kinematic equations", "proportional reasoning"],
  },
  {
    ...base,
    id: "p1-u1-014",
    lessonId: "1-2",
    kind: "numeric",
    difficulty: "medium",
    prompt:
      "A ball is thrown straight up at 14.7 m/s. How long until it returns to the height it was thrown from? (g = 9.8 m/s², no air resistance)",
    answer: 3,
    unit: "s",
    explanation:
      "Time to the top: v = v₀ − gt → 0 = 14.7 − 9.8t → t = 1.5 s. The trip down to the same height takes the same time, so the total is 3.0 s.",
    tags: ["free fall", "symmetry"],
  },

  // ======================= 1.3 Representing Motion =======================
  {
    ...base,
    id: "p1-u1-015",
    lessonId: "1-3",
    kind: "mcq",
    difficulty: "easy",
    graph: xtTrip,
    prompt:
      "The position-time graph above describes a toy car. What is the car doing from t = 2 s to t = 4 s?",
    choices: [
      { id: "a", text: "Moving at constant velocity" },
      { id: "b", text: "At rest" },
      { id: "c", text: "Speeding up" },
      { id: "d", text: "Moving backward" },
    ],
    answer: "b",
    explanation:
      "The position stays at 6 m, so the line is flat (slope = 0). Zero slope on an x-t graph means zero velocity: the car is at rest.",
    tags: ["x-t graph", "slope"],
  },
  {
    ...base,
    id: "p1-u1-016",
    lessonId: "1-3",
    kind: "numeric",
    difficulty: "easy",
    graph: xtTrip,
    prompt:
      "Using the position-time graph above, what is the car's velocity from t = 0 to t = 2 s?",
    answer: 3,
    unit: "m/s",
    explanation:
      "Velocity is the slope: Δx ÷ Δt = (6 m − 0 m) ÷ (2 s − 0 s) = 3 m/s.",
    tags: ["x-t graph", "slope"],
  },
  {
    ...base,
    id: "p1-u1-017",
    lessonId: "1-3",
    kind: "mcq",
    difficulty: "medium",
    graph: xtTrip,
    prompt:
      "Using the position-time graph above, what is the car's velocity from t = 4 s to t = 6 s?",
    choices: [
      { id: "a", text: "+3 m/s" },
      { id: "b", text: "−3 m/s" },
      { id: "c", text: "0 m/s" },
      { id: "d", text: "−6 m/s" },
    ],
    answer: "b",
    explanation:
      "Slope = (0 m − 6 m) ÷ (6 s − 4 s) = −6 ÷ 2 = −3 m/s. The negative sign means the car is heading back toward the origin.",
    tags: ["x-t graph", "slope", "sign convention"],
  },
  {
    ...base,
    id: "p1-u1-018",
    lessonId: "1-3",
    kind: "numeric",
    difficulty: "medium",
    graph: vtRamp,
    prompt:
      "The velocity-time graph above describes a cyclist. What is the cyclist's displacement from t = 0 to t = 6 s?",
    answer: 32,
    unit: "m",
    explanation:
      "Displacement = area under the v-t graph. Triangle (0–4 s): ½ × 4 × 8 = 16 m. Rectangle (4–6 s): 2 × 8 = 16 m. Total = 32 m.",
    tags: ["v-t graph", "area"],
  },
  {
    ...base,
    id: "p1-u1-019",
    lessonId: "1-3",
    kind: "numeric",
    difficulty: "easy",
    graph: vtRamp,
    prompt:
      "Using the velocity-time graph above, what is the cyclist's acceleration from t = 0 to t = 4 s?",
    answer: 2,
    unit: "m/s²",
    explanation:
      "Acceleration is the slope of a v-t graph: (8 − 0) m/s ÷ (4 − 0) s = 2 m/s².",
    tags: ["v-t graph", "slope"],
  },
  {
    ...base,
    id: "p1-u1-020",
    lessonId: "1-3",
    kind: "mcq",
    difficulty: "medium",
    graph: xtCurve,
    prompt:
      "The position-time graph above curves upward and gets steeper over time. What does this tell you about the object?",
    choices: [
      { id: "a", text: "It moves in the + direction and is speeding up." },
      { id: "b", text: "It moves in the + direction and is slowing down." },
      { id: "c", text: "It moves at constant velocity." },
      { id: "d", text: "It is accelerating in the − direction." },
    ],
    answer: "a",
    explanation:
      "Slope = velocity. The slope is positive (moving +) and getting larger (velocity increasing), so the object is speeding up in the + direction.",
    tags: ["x-t graph", "curvature"],
  },
  {
    ...base,
    id: "p1-u1-021",
    lessonId: "1-3",
    kind: "multi",
    difficulty: "hard",
    graph: vtNegative,
    prompt:
      "The velocity-time graph above shows a horizontal line at −2 m/s from t = 0 to t = 5 s. Select ALL true statements.",
    choices: [
      { id: "a", text: "The acceleration is zero." },
      { id: "b", text: "The object moves in the negative direction." },
      { id: "c", text: "The displacement from 0 to 5 s is −10 m." },
      { id: "d", text: "The object's position does not change." },
    ],
    answer: ["a", "b", "c"],
    explanation:
      "Flat v-t line → slope 0 → a = 0. Velocity below zero → moving in the − direction. Area = −2 × 5 = −10 m. The position does change (by −10 m); the VELOCITY is what's constant.",
    tags: ["v-t graph", "area", "misconception"],
  },
  {
    ...base,
    id: "p1-u1-022",
    lessonId: "1-3",
    kind: "numeric",
    difficulty: "medium",
    graph: vtCrossing,
    prompt:
      "The velocity-time graph above shows a cart that starts at +6 m/s. At what time does the cart turn around?",
    answer: 3,
    unit: "s",
    explanation:
      "The cart turns around when its velocity changes sign — where the line crosses v = 0. The line goes from +6 to −6 over 6 s, so it crosses zero at t = 3 s.",
    tags: ["v-t graph", "turning point"],
  },
  {
    ...base,
    id: "p1-u1-023",
    lessonId: "1-3",
    kind: "mcq",
    difficulty: "hard",
    graph: vtCrossing,
    prompt:
      "Using the same velocity-time graph, what is the cart's displacement from t = 0 to t = 6 s?",
    choices: [
      { id: "a", text: "+18 m" },
      { id: "b", text: "+9 m" },
      { id: "c", text: "0 m" },
      { id: "d", text: "−18 m" },
    ],
    answer: "c",
    explanation:
      "Area above the axis (0–3 s): ½ × 3 × 6 = +9 m. Area below (3–6 s): ½ × 3 × (−6) = −9 m. Total = 0 m. The cart goes out 9 m and comes back to where it started. (It traveled 18 m of distance, though.)",
    tags: ["v-t graph", "area", "displacement vs distance"],
  },

  // ============== 1.4 Reference Frames and Relative Motion ===============
  {
    ...base,
    id: "p1-u1-024",
    lessonId: "1-4",
    kind: "numeric",
    difficulty: "easy",
    prompt:
      "A train moves east at 20 m/s relative to the ground. A passenger walks toward the front of the train (east) at 2 m/s relative to the train. What is the passenger's speed relative to the ground?",
    answer: 22,
    unit: "m/s",
    explanation: "Same direction, so the velocities add: 20 + 2 = 22 m/s east.",
    tags: ["relative velocity"],
  },
  {
    ...base,
    id: "p1-u1-025",
    lessonId: "1-4",
    kind: "numeric",
    difficulty: "easy",
    prompt:
      "The same train moves east at 20 m/s. Now the passenger walks toward the BACK of the train at 2 m/s relative to the train. What is the passenger's speed relative to the ground?",
    answer: 18,
    unit: "m/s",
    explanation:
      "Take east as +. v(ground) = v(rel. train) + v(train) = (−2) + (+20) = +18 m/s. The passenger is still moving east, just slower.",
    tags: ["relative velocity"],
  },
  {
    ...base,
    id: "p1-u1-026",
    lessonId: "1-4",
    kind: "mcq",
    difficulty: "medium",
    prompt:
      "Car A drives east at 30 m/s. Car B drives east at 25 m/s on the same road. What is the velocity of car B as measured by the driver of car A?",
    choices: [
      { id: "a", text: "5 m/s east" },
      { id: "b", text: "5 m/s west" },
      { id: "c", text: "55 m/s east" },
      { id: "d", text: "25 m/s east" },
    ],
    answer: "b",
    explanation:
      "v(B rel. A) = v(B) − v(A) = 25 − 30 = −5 m/s. Negative = west. From A's point of view, B is falling behind, so B seems to drift backward.",
    tags: ["relative velocity", "sign convention"],
  },
  {
    ...base,
    id: "p1-u1-027",
    lessonId: "1-4",
    kind: "numeric",
    difficulty: "medium",
    prompt:
      "Car A drives east at 15 m/s and car B drives west at 20 m/s, heading toward each other. How fast is B moving as seen by the driver of A?",
    answer: 35,
    unit: "m/s",
    explanation:
      "Take east as +. v(B rel. A) = v(B) − v(A) = (−20) − (+15) = −35 m/s. The speed is 35 m/s, heading west toward A.",
    tags: ["relative velocity"],
  },
  {
    ...base,
    id: "p1-u1-028",
    lessonId: "1-4",
    kind: "mcq",
    difficulty: "hard",
    prompt:
      "A passenger on a train moving at constant velocity drops a ball. How does the ball's path look to the passenger, and to a person standing beside the tracks? (Ignore air resistance.)",
    choices: [
      {
        id: "a",
        text: "Passenger: straight down. Ground observer: straight down.",
      },
      {
        id: "b",
        text: "Passenger: curves backward. Ground observer: straight down.",
      },
      {
        id: "c",
        text: "Passenger: straight down. Ground observer: a curved path (parabola) forward.",
      },
      {
        id: "d",
        text: "Passenger: curves forward. Ground observer: a parabola backward.",
      },
    ],
    answer: "c",
    explanation:
      "The ball already shares the train's horizontal velocity. The passenger moves along with it, so they see it fall straight down. The ground observer sees that horizontal velocity plus the falling motion: a parabola. Both see the same downward acceleration, g.",
    tags: ["reference frames", "projectile"],
  },

  // ============== 1.5 Vectors and Motion in Two Dimensions ===============
  {
    ...base,
    id: "p1-u1-029",
    lessonId: "1-5",
    kind: "numeric",
    difficulty: "easy",
    prompt:
      "A hiker walks 3.0 km north, then 4.0 km east. What is the magnitude of the hiker's displacement?",
    answer: 5,
    unit: "km",
    explanation:
      "The two legs are perpendicular, so use the Pythagorean theorem: √(3² + 4²) = √25 = 5.0 km.",
    tags: ["vectors", "components"],
  },
  {
    ...base,
    id: "p1-u1-030",
    lessonId: "1-5",
    kind: "numeric",
    difficulty: "medium",
    prompt:
      "A ball rolls off a 4.9 m high ledge with a horizontal speed of 6.0 m/s. How far from the base of the ledge does it land? (g = 9.8 m/s²)",
    answer: 6,
    unit: "m",
    explanation:
      "Vertical: starts with v_y = 0, so 4.9 = ½(9.8)t² → t² = 1 → t = 1.0 s. Horizontal: constant speed, so x = 6.0 m/s × 1.0 s = 6.0 m.",
    tags: ["projectile", "horizontal launch"],
  },
  {
    ...base,
    id: "p1-u1-031",
    lessonId: "1-5",
    kind: "mcq",
    difficulty: "easy",
    prompt:
      "From the same height and at the same instant, ball A is dropped and ball B is thrown horizontally. Ignoring air resistance, which lands first?",
    choices: [
      { id: "a", text: "Ball A" },
      { id: "b", text: "Ball B" },
      { id: "c", text: "They land at the same time" },
      { id: "d", text: "It depends on how fast B is thrown" },
    ],
    answer: "c",
    explanation:
      "Vertical and horizontal motion are independent. Both balls start with zero vertical velocity and fall with the same acceleration, so they hit the ground together. B just lands farther away.",
    tags: ["projectile", "independence of motion"],
  },
  {
    ...base,
    id: "p1-u1-032",
    lessonId: "1-5",
    kind: "mcq",
    difficulty: "medium",
    prompt:
      "A soccer ball is kicked at an angle above level ground. At the highest point of its path (no air resistance), which statement is true?",
    choices: [
      { id: "a", text: "Its velocity is zero and its acceleration is zero." },
      {
        id: "b",
        text: "Its velocity is horizontal and its acceleration is 9.8 m/s² downward.",
      },
      {
        id: "c",
        text: "Its velocity is zero and its acceleration is 9.8 m/s² downward.",
      },
      {
        id: "d",
        text: "Its velocity is horizontal and its acceleration is zero.",
      },
    ],
    answer: "b",
    explanation:
      "At the top, the vertical velocity is zero, but the horizontal velocity never changed, so the ball is still moving sideways. Gravity still pulls down at 9.8 m/s².",
    tags: ["projectile", "misconception"],
  },
  {
    ...base,
    id: "p1-u1-033",
    lessonId: "1-5",
    kind: "numeric",
    difficulty: "hard",
    prompt:
      "A ball is launched at 20 m/s at 30° above the horizontal over level ground. How long is it in the air? (g = 9.8 m/s², no air resistance)",
    answer: 2.04,
    unit: "s",
    tolerance: 0.03,
    explanation:
      "Only the vertical part matters for time: v_y = 20 sin 30° = 10 m/s. Time to the top = 10 ÷ 9.8 ≈ 1.02 s; total time = 2 × 1.02 ≈ 2.0 s.",
    tags: ["projectile", "components"],
  },
  {
    ...base,
    id: "p1-u1-034",
    lessonId: "1-5",
    kind: "numeric",
    difficulty: "hard",
    prompt:
      "The same ball (20 m/s at 30° above horizontal) — how high does it rise above the launch point? (g = 9.8 m/s²)",
    answer: 5.1,
    unit: "m",
    tolerance: 0.03,
    explanation:
      "Use v_y² = v_y0² − 2gh with v_y = 0 at the top: h = v_y0² ÷ 2g = 10² ÷ (2 × 9.8) = 100 ÷ 19.6 ≈ 5.1 m.",
    tags: ["projectile", "components"],
  },
  {
    ...base,
    id: "p1-u1-035",
    lessonId: "1-5",
    kind: "multi",
    difficulty: "medium",
    prompt:
      "For a projectile with no air resistance, select ALL quantities that stay constant during the flight.",
    choices: [
      { id: "a", text: "Horizontal velocity" },
      { id: "b", text: "Vertical velocity" },
      { id: "c", text: "Acceleration" },
      { id: "d", text: "Speed" },
    ],
    answer: ["a", "c"],
    explanation:
      "Horizontally there's no force, so vₓ is constant. Acceleration is always g downward. Vertical velocity changes every second, and since speed combines vₓ and v_y, the speed changes too (it's lowest at the top).",
    tags: ["projectile"],
  },
];
