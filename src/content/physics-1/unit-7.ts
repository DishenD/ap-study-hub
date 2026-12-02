import type { Lesson } from "@/lib/types";
import {
  analogy,
  apClassroom,
  BETH,
  ced,
  eq,
  FP,
  h,
  list,
  mistake,
  OCT,
  p,
  phet,
  physicsClassroom,
  releasedFrq,
  textbook,
  TSAO,
  vid,
} from "./helpers";

// AP Physics 1, Unit 7 — Oscillations (5–8% of the exam).

const unitResources = [
  phet(
    "masses-and-springs",
    "Masses and Springs",
    "Hang masses, change k, and watch the period and energy.",
  ),
  phet(
    "pendulum-lab",
    "Pendulum Lab",
    "Change the length, mass and gravity and time the period.",
  ),
  physicsClassroom(
    "waves",
    "Vibrations and Waves",
    "Lesson 0 covers vibrations and the pendulum.",
  ),
  textbook("Chapter 16 is oscillatory motion."),
  ced,
];

export const unit7Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 7.1
  {
    id: "7-1",
    code: "7.1",
    title: "Defining Simple Harmonic Motion",
    summary:
      "Simple harmonic motion happens when the restoring force is proportional to the displacement and points back toward equilibrium.",
    notes: [
      h("What makes it simple harmonic"),
      eq(
        "F = −kx",
        "Restoring force: proportional to displacement, opposite in direction",
      ),
      analogy(
        "Think of a marble in a bowl. Push it off center and it rolls back, overshoots, rolls back again. The farther it is from the bottom, the harder the bowl pushes it back. That “push back in proportion to how far you are” is the signature of simple harmonic motion.",
      ),
      list(
        "Equilibrium position: where the net force is zero.",
        "Restoring force: always points toward equilibrium.",
        "Amplitude A: the maximum distance from equilibrium.",
      ),
      h("Examples"),
      list(
        "A mass on an ideal spring, horizontal or vertical.",
        "A simple pendulum, for small angles (about 15° or less). Then the restoring force is approximately proportional to the displacement.",
      ),
      h("Where things are biggest"),
      list(
        "At the ends (x = ±A): speed is zero, and the force and acceleration are at their maximum.",
        "At equilibrium (x = 0): speed is at its maximum, and the force and acceleration are zero.",
      ),
      mistake(
        "At the turning points, the object is momentarily at rest but its acceleration is at its largest, not zero.",
      ),
    ],
    definitions: [
      {
        term: "Simple harmonic motion (SHM)",
        meaning:
          "Oscillation caused by a restoring force proportional to the displacement from equilibrium.",
      },
      {
        term: "Equilibrium position",
        meaning: "The position where the net force on the oscillator is zero.",
      },
      {
        term: "Amplitude (A)",
        meaning: "The maximum displacement from equilibrium.",
      },
      {
        term: "Restoring force",
        meaning: "A force that points back toward equilibrium.",
      },
    ],
    videos: [
      vid(
        "_Gnke2x3vT8",
        "How to Solve Simple Harmonic Motion Problems in Physics",
        OCT,
      ),
      vid(
        "gK1XvjhwxhQ",
        "The Restoring Force — Spring Equation and Simple Pendulums",
        OCT,
      ),
      vid(
        "bxIZkXj2Bo8",
        "AP Physics 1, Unit 7: Oscillations (Simple Harmonic Motion) — Concept, Equations, and Problems",
        BETH,
      ),
      vid("BEdXshn0uTo", "Simple Harmonic Motion Made Easy", TSAO),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 7.2
  {
    id: "7-2",
    code: "7.2",
    title: "Frequency and Period of SHM",
    summary:
      "The period of a spring depends on mass and stiffness; the period of a pendulum depends on length and gravity. Neither depends on the amplitude.",
    notes: [
      h("Definitions"),
      eq("T = 1 ÷ f", "Period (s) and frequency (Hz)"),
      h("Mass on a spring"),
      eq("T_s = 2π√(m ÷ k)", "Spring"),
      p(
        "More mass → slower (longer period). Stiffer spring → faster (shorter period). Gravity doesn't appear, so a spring oscillates with the same period on the Moon, and the same period hanging vertically or lying horizontally.",
      ),
      h("Simple pendulum"),
      eq("T_p = 2π√(L ÷ g)", "Pendulum (small angles)"),
      p(
        "Longer string → longer period. Stronger gravity → shorter period. The mass doesn't appear: a heavy bob and a light bob on the same string swing together.",
      ),
      analogy(
        "A grandfather clock is a pendulum. To fix a clock that runs slow (period too long), you shorten the pendulum. Taking it to the Moon would make it run very slow, because g is smaller.",
      ),
      h("Amplitude doesn't matter"),
      p(
        "Pull a spring twice as far: it travels twice as far each cycle, but it also moves twice as fast, so the period is the same.",
      ),
      h("Proportional reasoning practice"),
      list(
        "Spring: 4 × the mass → 2 × the period.",
        "Pendulum: 4 × the length → 2 × the period.",
        "Pendulum: g one-quarter as large → 2 × the period.",
      ),
      mistake(
        "Mass matters for a spring but not for a pendulum. Length matters for a pendulum; a spring's length doesn't appear (k does).",
      ),
    ],
    definitions: [
      { term: "Period (T)", meaning: "Time for one complete oscillation." },
      {
        term: "Frequency (f)",
        meaning: "Number of oscillations per second, in hertz (Hz). f = 1/T.",
      },
      {
        term: "Simple pendulum",
        meaning:
          "A small mass on a light string, swinging through small angles.",
      },
    ],
    videos: [
      vid("1Q15fgz-lUk", "The Simple Pendulum", OCT),
      vid(
        "YKFFvN9ii9E",
        "AP Physics 1, Unit 7: Period and Angular Frequency of a Spring",
        BETH,
      ),
      vid(
        "aN3jez3zZ2Q",
        "AP Physics 1, Unit 7: Period and Angular Frequency of a Pendulum",
        BETH,
      ),
      vid("uVw_dxvSCVU", "Simple Pendulum Explained", TSAO),
      vid("17HD9cZ5HSg", "Horizontal Mass–Spring System Explained", TSAO),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 7.3
  {
    id: "7-3",
    code: "7.3",
    title: "Representing and Analyzing SHM",
    summary:
      "Position, velocity and acceleration in SHM are sine or cosine curves, shifted from each other by a quarter cycle.",
    notes: [
      h("The equation"),
      eq("x(t) = A cos(2πft)", "If released from rest at x = +A at t = 0"),
      eq("x(t) = A sin(2πft)", "If passing through equilibrium at t = 0"),
      analogy(
        "Shine a light on a ball going around a turntable and watch its shadow on the wall. The shadow moves back and forth in simple harmonic motion. That's why SHM graphs are sine and cosine curves: they're circular motion seen edge-on.",
      ),
      h("Reading the graphs"),
      list(
        "Position graph: peaks at ±A. The time between peaks is the period.",
        "Velocity is the slope of the position graph: zero at the peaks, largest where x crosses zero.",
        "Acceleration is opposite to the position (a = −(k/m)x): when x is at +A, a is at its most negative.",
      ),
      h("A quick check"),
      p(
        "If x is a cosine starting at +A, then v starts at 0 and goes negative (it's moving back toward equilibrium), and a starts at its most negative value.",
      ),
      mistake(
        "Don't confuse the period on a graph with the time from a peak to the next zero crossing. That's only a quarter period.",
      ),
    ],
    definitions: [
      { term: "Phase", meaning: "Where an oscillator is in its cycle." },
      { term: "Sinusoidal", meaning: "Shaped like a sine or cosine curve." },
    ],
    videos: [
      vid(
        "iubb3eFBQ9U",
        "Simple Harmonic Motion, Mass Spring System — Amplitude, Frequency, Velocity",
        OCT,
        "A 2-hour problem set on position, velocity and acceleration.",
      ),
      vid(
        "0VWHqnUY-oE",
        "AP Physics 1, Unit 7: Graphing Position vs Time for Simple Harmonic Motion",
        BETH,
      ),
      vid(
        "4H8qCiWiNL4",
        "AP Physics 1, Unit 7: Creating Graphs for Simple Harmonic Motion",
        BETH,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 7.4
  {
    id: "7-4",
    code: "7.4",
    title: "Energy of Simple Harmonic Oscillators",
    summary:
      "An oscillator's total energy stays constant, sloshing between kinetic and potential. It's set by the amplitude.",
    notes: [
      h("Total energy"),
      eq("E = ½kA²", "Total energy of a mass-spring oscillator"),
      eq("½kA² = ½kx² + ½mv²", "At any position x"),
      eq("v_max = A√(k ÷ m)", "Maximum speed, at equilibrium"),
      analogy(
        "A swing at the playground: at the top it's all potential energy and you pause; at the bottom it's all kinetic energy and you're fastest. The total stays the same unless someone pushes or friction slows you.",
      ),
      list(
        "At x = ±A: all potential energy, K = 0.",
        "At x = 0: all kinetic energy, U = 0.",
        "At x = A/2: U = ¼E and K = ¾E.",
      ),
      h("Changing the amplitude"),
      p(
        "Doubling the amplitude quadruples the energy and doubles the maximum speed, but leaves the period alone.",
      ),
      h("Pendulums"),
      p(
        "For a pendulum the same idea holds with gravitational potential energy: mgh at the ends becomes ½mv² at the bottom.",
      ),
      mistake(
        "Kinetic and potential energy each oscillate twice per period, because they peak at both ends (U) or both directions through the middle (K).",
      ),
    ],
    definitions: [
      {
        term: "Mechanical energy of an oscillator",
        meaning:
          "Kinetic plus potential energy; constant without friction, equal to ½kA².",
      },
    ],
    videos: [
      vid(
        "QvnmfBqdVIQ",
        "Energy in a Simple Harmonic Oscillator — Maximum Velocity & Acceleration Calculations",
        OCT,
      ),
      vid(
        "COmPovUGWo8",
        "AP Physics 1, Unit 7: A Simple Harmonic Motion Problem with a Spring",
        BETH,
      ),
    ],
    resources: unitResources,
  },
];

export const unit7ReviewVideos = [
  vid(
    "wgEyKvMN2ME",
    "AP Physics 1 — Unit 7 Review — Oscillations — Exam Prep",
    FP,
  ),
  vid(
    "j-zNiHRDU3c",
    "AP Physics 1 Exam Review (2025): Simple Harmonic Motion",
    TSAO,
    "Covers this unit; the channel labels it Unit 5.",
  ),
];

export const unit7CollegeBoard = [
  releasedFrq(
    2023,
    1,
    "cart on a spring — kinetic vs. potential energy, then a block is added",
  ),
  releasedFrq(2024, 4, "a pendulum on a planet with weaker gravity"),
  releasedFrq(
    2024,
    2,
    "finding a spring constant with masses and a stopwatch (lab)",
  ),
  apClassroom(7),
];
