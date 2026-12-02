import type { GraphSpec, Question } from "@/lib/types";
import { apMaker } from "./helpers";

// Original AP-style questions for Unit 7 (Oscillations).
const ap = apMaker("unit-7");

// x(t) = 4 cos(2πt / 4): amplitude 4 cm, period 4 s.
const shmGraph: GraphSpec = {
  xLabel: "time (s)",
  yLabel: "position (cm)",
  xMax: 8,
  yMin: -5,
  yMax: 5,
  xStep: 1,
  yStep: 1,
  points: Array.from({ length: 65 }, (_, i) => {
    const t = i / 8;
    return [t, +(4 * Math.cos((2 * Math.PI * t) / 4)).toFixed(3)] as [
      number,
      number,
    ];
  }),
};

export const unit7Questions: Question[] = [
  // ---------------- 7.1 Defining SHM
  ap({
    id: "p1-u7-ap01",
    lesson: "7-1",
    d: "easy",
    tags: ["SHM", "turning point"],
    q: "A block on a spring oscillates in simple harmonic motion. At the instant the block is at its maximum displacement from equilibrium, which is true?",
    c: [
      "Its speed is maximum and its acceleration is zero.",
      "Its speed is zero and its acceleration is zero.",
      "Its speed is zero and its acceleration has its maximum magnitude.",
      "Its speed and acceleration both have their maximum magnitudes.",
    ],
    a: "c",
    why: "At the ends the block momentarily stops (v = 0), but the spring is stretched the most, so the restoring force, and acceleration, are largest.",
  }),
  ap({
    id: "p1-u7-ap02",
    lesson: "7-1",
    d: "medium",
    tags: ["SHM", "restoring force"],
    q: "Which force law, where x is the displacement from equilibrium and k is a positive constant, produces simple harmonic motion?",
    c: ["F = −kx²", "F = −k", "F = +kx", "F = −kx"],
    a: "d",
    why: "SHM needs a restoring force proportional to the displacement and pointing back toward equilibrium: F = −kx. F = +kx pushes the object away; F = −k is constant; F = −kx² isn't proportional to x.",
  }),
  ap({
    id: "p1-u7-ap03",
    lesson: "7-1",
    d: "medium",
    tags: ["vertical spring", "equilibrium"],
    q: "A block hanging at rest from a vertical spring stretches it by distance d. The block is then pulled down a further distance A and released. About which position does the block oscillate?",
    c: [
      "The position where the spring has its natural length",
      "The position where the spring is stretched by d",
      "The position where the spring is stretched by d + A",
      "The lowest point of the motion",
    ],
    a: "b",
    why: "The oscillation is centered on the equilibrium position, where the net force is zero: kd = mg. That's the hanging-at-rest position, not the spring's natural length.",
  }),

  // ---------------- 7.2 Frequency and Period
  ap({
    id: "p1-u7-ap04",
    lesson: "7-2",
    d: "easy",
    tags: ["period", "spring"],
    q: "A block on a spring oscillates with period T. The block is replaced with one of 4 times the mass. What is the new period?",
    c: ["T ÷ 2", "T", "2T", "4T"],
    a: "c",
    why: "T = 2π√(m/k). Multiplying m by 4 multiplies √m by 2.",
  }),
  ap({
    id: "p1-u7-ap05",
    lesson: "7-2",
    d: "medium",
    tags: ["period", "pendulum", "gravity"],
    q: "A simple pendulum has period T on Earth. It is taken to a planet where the gravitational field strength is one-quarter of Earth's. What is its period there?",
    c: ["T ÷ 2", "T", "2T", "4T"],
    a: "c",
    why: "T = 2π√(L/g). With g divided by 4, L/g is 4 times bigger, and √4 = 2.",
  }),
  ap({
    id: "p1-u7-ap06",
    lesson: "7-2",
    d: "medium",
    tags: ["period", "spring vs pendulum"],
    q: "A mass-spring oscillator and a simple pendulum both have period T on Earth. Both are taken to the Moon, where g is smaller. How do their periods change?",
    c: [
      "Both periods increase.",
      "The spring's period is unchanged; the pendulum's period increases.",
      "The spring's period increases; the pendulum's period is unchanged.",
      "Neither period changes.",
    ],
    a: "b",
    why: "The spring's period, 2π√(m/k), has no g in it. The pendulum's, 2π√(L/g), gets longer when g is smaller.",
  }),
  ap({
    id: "p1-u7-ap07",
    lesson: "7-2",
    d: "easy",
    tags: ["period", "amplitude"],
    q: "A block on a spring is pulled twice as far from equilibrium and released. How does the period compare with before?",
    c: [
      "It is half as long.",
      "It is the same.",
      "It is twice as long.",
      "It is √2 times as long.",
    ],
    a: "b",
    why: "For simple harmonic motion the period doesn't depend on amplitude. The block goes twice as far, but at twice the speed.",
  }),
  ap({
    id: "p1-u7-ap08",
    lesson: "7-2",
    d: "hard",
    tags: ["lab", "linearization"],
    q: "Students measure the period T of a pendulum for several string lengths L, shown in the table. They want a straight-line graph whose slope gives the gravitational field strength g. Which graph should they make, and how do they get g?",
    table: {
      headers: ["L (m)", "T (s)"],
      rows: [
        ["0.25", "1.00"],
        ["0.50", "1.42"],
        ["1.00", "2.01"],
        ["1.50", "2.46"],
      ],
    },
    c: [
      "T versus L; g equals the slope",
      "T² versus L; g = 4π² ÷ slope",
      "T² versus L; g = slope ÷ 4π²",
      "T versus L²; g = 4π² × slope",
    ],
    a: "b",
    why: "Squaring T = 2π√(L/g) gives T² = (4π²/g)L, a straight line through the origin with slope 4π²/g. So g = 4π² ÷ slope. With these data the slope is about 4.0 s²/m, giving g ≈ 9.9 m/s².",
  }),
  ap({
    id: "p1-u7-ap09",
    lesson: "7-2",
    d: "easy",
    tags: ["frequency"],
    q: "A student counts 20 complete oscillations of a spring in 10 s. What are the period and frequency?",
    c: [
      "T = 2.0 s, f = 0.50 Hz",
      "T = 0.50 s, f = 2.0 Hz",
      "T = 0.50 s, f = 0.50 Hz",
      "T = 20 s, f = 10 Hz",
    ],
    a: "b",
    why: "T = 10 s ÷ 20 = 0.50 s per oscillation, and f = 1/T = 2.0 Hz (20 oscillations ÷ 10 s).",
  }),

  // ---------------- 7.3 Representing and Analyzing SHM
  ap({
    id: "p1-u7-ap10",
    lesson: "7-3",
    d: "medium",
    tags: ["graph analysis", "speed"],
    graph: shmGraph,
    q: "The graph shows the position of an oscillating cart as a function of time. At which of these times is the cart's speed greatest?",
    c: ["t = 0 s", "t = 1 s", "t = 2 s", "t = 4 s"],
    a: "b",
    why: "Speed is the steepness of the position graph. It's steepest where the curve crosses x = 0 (t = 1 s). At t = 0, 2 and 4 s the cart is at an end (x = ±4 cm), where the graph is flat and the speed is zero.",
  }),
  ap({
    id: "p1-u7-ap11",
    lesson: "7-3",
    d: "easy",
    tags: ["graph analysis", "amplitude", "period"],
    graph: shmGraph,
    q: "Using the same graph, what are the amplitude and period of the oscillation?",
    c: ["4 cm and 4 s", "8 cm and 4 s", "4 cm and 2 s", "8 cm and 8 s"],
    a: "a",
    why: "The amplitude is the maximum distance from equilibrium, 4 cm (not the 8 cm peak-to-peak). The period is the time for one full cycle: from the peak at t = 0 to the next peak at t = 4 s.",
  }),
  ap({
    id: "p1-u7-ap12",
    lesson: "7-3",
    d: "medium",
    tags: ["graph analysis", "acceleration"],
    graph: shmGraph,
    q: "Using the same graph, what is the cart's acceleration at t = 0?",
    c: [
      "Zero, because the cart is at rest",
      "Maximum magnitude, in the positive direction",
      "Maximum magnitude, in the negative direction",
      "Small, in the positive direction",
    ],
    a: "c",
    why: "At t = 0 the cart is at x = +4 cm, its most positive position. The restoring force, and so the acceleration, points back toward equilibrium (negative) and is largest at the ends.",
  }),

  // ---------------- 7.4 Energy of SHM
  ap({
    id: "p1-u7-ap13",
    lesson: "7-4",
    d: "medium",
    tags: ["energy", "amplitude"],
    q: "The amplitude of a mass-spring oscillator is doubled. What happens to its total energy and its maximum speed?",
    c: [
      "Energy ×2; maximum speed ×2",
      "Energy ×4; maximum speed ×2",
      "Energy ×4; maximum speed ×4",
      "Energy ×2; maximum speed ×√2",
    ],
    a: "b",
    why: "E = ½kA², so doubling A quadruples E. At equilibrium all of it is kinetic: ½mv_max² = E, so v_max ∝ A and doubles.",
  }),
  ap({
    id: "p1-u7-ap14",
    lesson: "7-4",
    d: "hard",
    tags: ["energy", "position"],
    q: "A block on a spring oscillates with amplitude A. At what displacement from equilibrium are its kinetic energy and the spring's potential energy equal?",
    c: ["A ÷ 2", "A ÷ √2", "A ÷ 4", "A"],
    a: "b",
    why: "Equal means each is half the total: ½kx² = ½(½kA²), so x² = A²/2 and x = A/√2 ≈ 0.71A. At A/2, the potential energy is only a quarter of the total.",
  }),
  ap({
    id: "p1-u7-ap15",
    lesson: "7-4",
    d: "medium",
    tags: ["maximum speed"],
    q: "A 0.50 kg block is attached to a spring with k = 200 N/m and oscillates with an amplitude of 0.10 m on a frictionless surface. What is its maximum speed?",
    c: ["0.20 m/s", "2.0 m/s", "20 m/s", "4.0 m/s"],
    a: "b",
    why: "½kA² = ½mv_max², so v_max = A√(k/m) = 0.10 × √(200/0.50) = 0.10 × 20 = 2.0 m/s.",
  }),
  ap({
    id: "p1-u7-ap16",
    lesson: "7-4",
    d: "medium",
    tags: ["energy", "fractions"],
    q: "A block on a spring oscillates with amplitude A and total energy E. When the block is at x = A/2, what is its kinetic energy?",
    c: ["E ÷ 4", "E ÷ 2", "3E ÷ 4", "E"],
    a: "c",
    why: "U = ½k(A/2)² = ¼(½kA²) = E/4. The rest is kinetic: K = E − E/4 = 3E/4.",
  }),
];
