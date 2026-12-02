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

// AP Physics 1, Unit 3 — Work, Energy, and Power (18–23% of the exam).

const unitResources = [
  physicsClassroom(
    "energy",
    "Work, Energy, and Power",
    "Lessons 1–2 cover work, kinetic and potential energy, and energy conservation.",
  ),
  phet(
    "energy-skate-park",
    "Energy Skate Park",
    "Watch kinetic, potential and thermal energy trade off on a track.",
  ),
  textbook("Chapter 7 is work, energy and power."),
  ced,
];

export const unit3Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 3.1
  {
    id: "3-1",
    code: "3.1",
    title: "Translational Kinetic Energy",
    summary:
      "Kinetic energy is the energy of motion. It's a scalar, it's never negative, and it grows with the square of the speed.",
    notes: [
      h("The formula"),
      eq("K = ½mv²", "Translational kinetic energy, in joules (J)"),
      analogy(
        "Doubling your speed doesn't double the damage in a crash; it quadruples it. That's the v² in kinetic energy. It's why stopping distances grow so fast at highway speeds.",
      ),
      list(
        "K is a scalar: it has no direction. A ball moving left at 3 m/s has the same K as one moving right at 3 m/s.",
        "K is never negative (mass and v² are both positive).",
        "Doubling the mass doubles K. Doubling the speed multiplies K by 4.",
      ),
      h("Systems"),
      p(
        "The kinetic energy of a system is the sum of the kinetic energies of its parts. K depends on the reference frame: a passenger sitting in a moving train has zero K relative to the train but lots relative to the ground.",
      ),
      mistake(
        "Kinetic energy and momentum are different. Momentum is a vector (mv) and can cancel out in a system; kinetic energy is a scalar and adds up. Two identical carts moving toward each other at the same speed have zero total momentum but plenty of kinetic energy.",
      ),
    ],
    definitions: [
      {
        term: "Energy",
        meaning:
          "A scalar quantity that a system has, which can be transferred or changed in form but not created or destroyed.",
      },
      { term: "Kinetic energy (K)", meaning: "Energy due to motion, ½mv²." },
      {
        term: "Joule (J)",
        meaning: "The unit of energy: 1 J = 1 kg·m²/s² = 1 N·m.",
      },
    ],
    videos: [
      vid("DyaVgHGssos", "Kinetic Energy and Potential Energy", OCT),
      vid("MR8jQZLcHKM", "Work and Kinetic Energy — Physics", OCT),
      vid("aNQC04CF2hA", "AP Physics 1, Unit 3: Energy Concepts", BETH),
      vid(
        "UpdnJBk2cyM",
        "AP Physics 1 — Unit 3 — Lesson 3 — Kinetic Energy (Work-Energy Process)",
        TSAO,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 3.2
  {
    id: "3-2",
    code: "3.2",
    title: "Work",
    summary:
      "Work is energy transferred by a force acting over a distance. Only the part of the force along the motion counts.",
    notes: [
      h("The definition"),
      eq(
        "W = F d cos θ = F∥ d",
        "θ = angle between the force and the displacement",
      ),
      analogy(
        "Carrying a heavy backpack across a flat hallway at steady speed does no work on the backpack, even though your arms get tired. Your upward force is perpendicular to the motion, so none of it goes into moving the bag forward.",
      ),
      list(
        "Force along the motion (θ = 0°): W = Fd, positive. It adds energy.",
        "Force against the motion (θ = 180°): W = −Fd, negative. It removes energy (friction, brakes).",
        "Force perpendicular to the motion (θ = 90°): W = 0. Normal force on a level floor, tension in a circular orbit string.",
      ),
      h("Work from a graph"),
      p(
        "When the force changes, the work is the area under the force-versus-position graph (area below the axis counts as negative).",
      ),
      h("Work-energy theorem"),
      eq("W_net = ΔK", "Net work equals change in kinetic energy"),
      p(
        "Add up the work done by every force (or find the work done by the net force). That equals how much the kinetic energy changes. Positive net work speeds the object up; negative slows it down.",
      ),
      mistake(
        "Work is done by a specific force on a specific object. Always say which: “the work done by friction on the block,” not just “the work.”",
      ),
    ],
    definitions: [
      {
        term: "Work (W)",
        meaning:
          "Energy transferred into or out of a system by an external force acting through a displacement. A scalar, in joules.",
      },
      {
        term: "Work-energy theorem",
        meaning:
          "The net work on an object equals its change in kinetic energy.",
      },
      {
        term: "Positive / negative work",
        meaning:
          "Positive adds energy (force along the motion); negative removes it (force against the motion).",
      },
    ],
    videos: [
      vid("3gcCKvKzAW0", "Work, Energy, & Power — Formulas and Equations", OCT),
      vid(
        "ZJhE44I3AZE",
        "AP Physics 1, Unit 3: Work — Concepts and Equation",
        BETH,
      ),
      vid(
        "G_GuHykXkDA",
        "AP Physics 1, Unit 3: Work Energy Theorem Concept with a Problem",
        BETH,
      ),
      vid(
        "m-E4mEGzALo",
        "AP Physics 1, Unit 3: Work Problem with Friction, Angled Force, and Total Work",
        BETH,
      ),
      vid("5bzYMvbO6SM", "AP Physics 1 — Unit 3 — Lesson 1 — Work", TSAO),
      vid(
        "PS5NQONxxag",
        "AP Physics 1 — Unit 3 — Lesson 4 — Graphs of Work and Energy",
        TSAO,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 3.3
  {
    id: "3-3",
    code: "3.3",
    title: "Potential Energy",
    summary:
      "Potential energy is stored in the arrangement of a system: a raised object and Earth, or a stretched spring.",
    notes: [
      h("Stored energy belongs to a system"),
      analogy(
        "Potential energy is like money in a savings account. Lifting a book deposits energy into the book-Earth system. Letting it fall withdraws it as kinetic energy. A single object alone can't have potential energy; it takes two interacting things.",
      ),
      eq("ΔU_g = mgΔh", "Gravitational, near Earth's surface"),
      eq("U_s = ½kx²", "Spring, x measured from natural length"),
      eq(
        "U_G = −Gm₁m₂ ÷ r",
        "Gravitational, far from Earth (zero at infinite distance)",
      ),
      h("Where is zero?"),
      p(
        "For mgh, you choose where h = 0. Only changes in potential energy matter, so any choice gives the same physics. Pick the lowest point in the problem to keep the numbers positive.",
      ),
      p(
        "For the general gravity formula, zero is at infinite separation, so the energy is always negative. It gets less negative as objects move apart.",
      ),
      h("Springs"),
      p(
        "Spring energy goes as x², so stretching twice as far stores four times the energy. It's the area under the force-versus-stretch graph: a triangle, ½(kx)(x).",
      ),
      mistake(
        "Compressing a spring and stretching it by the same amount store the same energy. x² is positive either way.",
      ),
    ],
    definitions: [
      {
        term: "Potential energy (U)",
        meaning:
          "Energy stored in a system because of the positions of interacting objects.",
      },
      {
        term: "Conservative force",
        meaning:
          "A force whose work depends only on start and end positions (gravity, springs). It has a potential energy.",
      },
      {
        term: "Elastic potential energy",
        meaning: "Energy stored in a stretched or compressed spring, ½kx².",
      },
    ],
    videos: [
      vid(
        "j8Rf6hXXmUQ",
        "Work Done by Gravity and Gravitational Potential Energy",
        OCT,
      ),
      vid(
        "H5fiVnbHIf4",
        "How to Calculate the Work Required to Compress a Spring",
        OCT,
      ),
      vid(
        "dQ8sTwgT-ZA",
        "AP Physics 1 — Unit 3 — Lesson 7 — Spring Potential Energy",
        TSAO,
      ),
      vid(
        "T5rMF-NnzAY",
        "AP Physics 1 — Unit 3 — Lesson 8 — GPE Far from the Earth's Surface",
        TSAO,
      ),
      vid(
        "Ccxz9WxEYnc",
        "AP Physics 1: Universal Potential Energy — Concept, Equation and Problem",
        BETH,
      ),
    ],
    resources: [
      phet(
        "hookes-law",
        "Hooke's Law",
        "Shows the energy stored in the spring as you stretch it.",
      ),
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 3.4
  {
    id: "3-4",
    code: "3.4",
    title: "Conservation of Energy",
    summary:
      "Energy can move between kinds and between objects, but the total never changes. Choosing the system tells you what to count.",
    notes: [
      h("The big rule"),
      eq("K_i + U_i + W_ext = K_f + U_f + ΔE_internal", "Energy bookkeeping"),
      analogy(
        "Energy is like money moving between accounts. Kinetic, gravitational, spring and thermal are different accounts. A transfer between accounts inside the system doesn't change the total. Only an outside force doing work adds or removes money.",
      ),
      h("Closed vs. open systems"),
      list(
        "If no external force does work on the system, its total energy is constant.",
        "With no friction either: K + U stays the same (mechanical energy is conserved).",
        "Friction converts mechanical energy into internal (thermal) energy: ΔE_internal = f_k d.",
      ),
      h("Picking the system matters"),
      p(
        "Block + Earth: gravity is internal, so use potential energy mgh. Block alone: gravity is external, so it does work −mgΔh instead. Both give the same answer; just don't count it twice.",
      ),
      h("Energy bar charts"),
      p(
        "AP problems love bar charts: one bar for each type of energy at two moments, plus a bar for work done by outside forces. The totals on each side must match. Practice drawing them; they show up on free-response questions.",
      ),
      h("A classic"),
      eq(
        "v = √(2gh)",
        "Speed after dropping height h from rest, with no friction",
      ),
      p(
        "This works for any frictionless path: falling straight, sliding down a curvy ramp, or swinging on a pendulum. Energy doesn't care about the shape of the path.",
      ),
      mistake(
        "Don't use kinematics for a curved ramp. Use energy: the speed at the bottom depends only on the height drop.",
      ),
    ],
    definitions: [
      {
        term: "Conservation of energy",
        meaning:
          "The total energy of a system changes only by work or other transfers from outside it.",
      },
      {
        term: "Mechanical energy",
        meaning: "Kinetic plus potential energy of a system.",
      },
      {
        term: "Internal (thermal) energy",
        meaning:
          "Energy of the random motion of particles. Friction increases it.",
      },
      {
        term: "Closed system",
        meaning: "A system with no transfers of energy in or out.",
      },
    ],
    videos: [
      vid("_DwG8fukuj4", "Conservation of Energy Physics Problems", OCT),
      vid(
        "N7DAqKuSCsk",
        "Conservative & Nonconservative Forces, Mechanical Energy Conservation",
        OCT,
      ),
      vid("DFNTKiOB7t0", "Projectile Motion and Conservation of Energy", OCT),
      vid(
        "R_ETAXd6Xgs",
        "AP Physics 1, Unit 3: Energy Equations and Concepts",
        BETH,
      ),
      vid(
        "KD23CBW1o78",
        "AP Physics 1, Unit 3: Energy Problem with a Roller Coaster",
        BETH,
      ),
      vid(
        "S7X8CBMQmSM",
        "AP Physics 1, Unit 3: Energy Problem with a Spring and a Ramp",
        BETH,
      ),
      vid(
        "vnT1FtnhSqc",
        "AP Physics 1 — Unit 3 — Lesson 10 — Conservation of Energy and Conservative Forces",
        TSAO,
      ),
      vid(
        "oUAzSvKZsTk",
        "AP Physics 1 — Unit 3 — Lesson 2 — Systems Review",
        TSAO,
      ),
    ],
    resources: [
      phet(
        "energy-skate-park-basics",
        "Energy Skate Park: Basics",
        "Turn on the energy bar chart.",
      ),
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 3.5
  {
    id: "3-5",
    code: "3.5",
    title: "Power",
    summary:
      "Power is how fast energy is transferred. Same work done faster means more power.",
    notes: [
      h("Definition"),
      eq("P = ΔE ÷ Δt = W ÷ Δt", "Average power, in watts (W = J/s)"),
      eq("P = Fv∥", "Instantaneous power of a force on a moving object"),
      analogy(
        "Walking up a flight of stairs and running up it take the same work (you gain the same mgh). Running takes less time, so your power is higher, and that's why you're out of breath.",
      ),
      list(
        "1 watt = 1 joule per second.",
        "A 60 W bulb uses 60 J of electrical energy every second.",
        "A car's engine at constant power pushes harder at low speed and less at high speed (F = P/v).",
      ),
      h("From graphs"),
      p(
        "On an energy-versus-time graph, power is the slope. On a power-versus-time graph, the energy transferred is the area.",
      ),
      mistake(
        "Don't mix up W (work, in joules) with W (watts, the unit of power). Read units carefully.",
      ),
    ],
    definitions: [
      {
        term: "Power (P)",
        meaning: "The rate at which energy is transferred or work is done.",
      },
      { term: "Watt (W)", meaning: "Unit of power: 1 W = 1 J/s." },
    ],
    videos: [
      vid("_MR1Dp8-F8w", "Work, Energy, and Power — Basic Introduction", OCT),
      vid(
        "KI4F4JNRagg",
        "AP Physics 1, Unit 3: Power — Equations and Concepts",
        BETH,
      ),
      vid("NSJwgSYOJmM", "AP Physics 1, Unit 3: Power Problems", BETH),
      vid("IGlSi87TOAY", "AP Physics 1 — Unit 3 — Lesson 9 — Power", TSAO),
    ],
    resources: unitResources,
  },
];

export const unit3ReviewVideos = [
  vid(
    "dyueNvRuxic",
    "AP Physics 1 — Unit 3 Review — Work, Energy, and Power — Exam Prep",
    FP,
  ),
  vid(
    "Fmdg0hWox5g",
    "AP Physics 1 Exam Review (2025): Unit 3 Work and Energy",
    TSAO,
  ),
  vid(
    "PI44H2z4kKU",
    "AP Physics 1 Unit 3 FRQ: Pushing a Cart with a Varying Force (MR)",
    TSAO,
  ),
];

export const unit3CollegeBoard = [
  releasedFrq(
    2025,
    2,
    "block on a ramp compressing a spring, with energy bar charts",
  ),
  releasedFrq(
    2024,
    1,
    "block sliding through two loops — energy and circular motion",
  ),
  releasedFrq(
    2026,
    3,
    "block sliding down a curved ramp onto a rough surface (lab)",
  ),
  apClassroom(3),
];
