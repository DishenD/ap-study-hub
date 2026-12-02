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

// AP Physics 1, Unit 4 — Linear Momentum (10–15% of the exam).

const unitResources = [
  physicsClassroom("momentum", "Momentum and Its Conservation"),
  phet(
    "collision-lab",
    "Collision Lab",
    "Set the elasticity from 0% to 100% and watch momentum and kinetic energy.",
  ),
  textbook("Chapter 8 is linear momentum and collisions."),
  ced,
];

export const unit4Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 4.1
  {
    id: "4-1",
    code: "4.1",
    title: "Linear Momentum",
    summary:
      "Momentum is mass times velocity. It's a vector, and a system's total momentum tells you how its center of mass moves.",
    notes: [
      h("Definition"),
      eq("p = mv", "Momentum, in kg·m/s"),
      analogy(
        "Momentum is “how hard it is to stop something.” A slow truck and a fast baseball can be equally hard to stop. A bowling ball rolling slowly can have more momentum than a tennis ball moving fast.",
      ),
      list(
        "Momentum is a vector: it points in the direction of the velocity. In 1D, use + and − signs.",
        "Total momentum of a system is the vector sum of every object's momentum.",
        "Two objects moving in opposite directions can have a total momentum of zero.",
      ),
      h("Momentum and the center of mass"),
      eq("p_sys = m_total · v_cm", "System momentum"),
      p(
        "If you know the total momentum, you know the velocity of the center of mass, even if the pieces are moving in complicated ways.",
      ),
      mistake(
        "Don't drop the signs. A ball bouncing off a wall goes from +v to −v. Its momentum changed by 2mv, not zero.",
      ),
    ],
    definitions: [
      {
        term: "Momentum (p)",
        meaning: "Mass times velocity; a vector, in kg·m/s.",
      },
      {
        term: "System momentum",
        meaning: "The vector sum of the momenta of all objects in the system.",
      },
    ],
    videos: [
      vid(
        "NIVNfI0RN2k",
        "Introduction to Momentum, Force, Newton's Second Law, Conservation of Linear Momentum",
        OCT,
      ),
      vid("FYKoU0sb9ks", "Impulse and Momentum — Formulas and Equations", OCT),
      vid(
        "J2Ac3rBliUE",
        "AP Physics 1, Unit 4: Momentum — Equation, Concepts, and Problems",
        BETH,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 4.2
  {
    id: "4-2",
    code: "4.2",
    title: "Change in Momentum and Impulse",
    summary:
      "A force acting for a time changes momentum. Spreading the same change over more time means a smaller force, which is the idea behind airbags.",
    notes: [
      h("Impulse"),
      eq("J = F_avg Δt = Δp", "Impulse-momentum theorem"),
      eq("F_net = Δp ÷ Δt", "Newton's second law in momentum form"),
      analogy(
        "Catching an egg: if you hold your hand stiff, the egg stops in a split second and the big force cracks it. If you pull your hand back as you catch, the same change in momentum happens over a longer time, so the force is small. Airbags, padded gloves and bending your knees when you land all work this way.",
      ),
      h("From a graph"),
      p(
        "On a force-versus-time graph, the impulse is the area under the curve. Two collisions with the same area give the same change in momentum, even if one is short and spiky and the other is long and gentle.",
      ),
      h("Bouncing vs. stopping"),
      p(
        "A ball that bounces back has a bigger change in momentum than one that stops dead: from +mv to −mv is a change of 2mv, compared with mv for stopping. So bouncing takes a bigger impulse.",
      ),
      mistake(
        "Impulse is not a force. It's force × time, with units of N·s (the same as kg·m/s).",
      ),
    ],
    definitions: [
      {
        term: "Impulse (J)",
        meaning:
          "Average force times the time it acts; equals the change in momentum.",
      },
      {
        term: "Impulse-momentum theorem",
        meaning: "The net impulse on an object equals its change in momentum.",
      },
    ],
    videos: [
      vid("hODlmGK7pl8", "Introduction to Impulse & Momentum — Physics", OCT),
      vid(
        "1WIECGg71WY",
        "Impulse Momentum Theorem Physics Problems — Average Force & Contact Time",
        OCT,
      ),
      vid(
        "qHGWt-ajPg0",
        "AP Physics 1, Unit 4: Impulse — Equation, Concepts, Graphing, and Problems",
        BETH,
      ),
      vid(
        "fiTU5U5F_AM",
        "AP Physics 1 — Unit 4 — Lesson 1 — Impulse-Momentum",
        TSAO,
      ),
      vid(
        "fcaoxzpIF8U",
        "AP Physics 1 — Unit 4 — Lesson 2 — Graphs of Impulse-Momentum",
        TSAO,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 4.3
  {
    id: "4-3",
    code: "4.3",
    title: "Conservation of Linear Momentum",
    summary:
      "If no net external force acts on a system, its total momentum never changes, no matter how violently the parts push on each other.",
    notes: [
      h("The law"),
      eq(
        "p_total, before = p_total, after",
        "When the net external force is zero",
      ),
      analogy(
        "Two people on skateboards push off each other. Before, total momentum is zero. After, one rolls left and one rolls right, and their momenta still add up to zero. The lighter one rolls faster.",
      ),
      p(
        "Internal forces come in third-law pairs, so they give equal and opposite impulses and can't change the system's total momentum.",
      ),
      h("When can you use it?"),
      list(
        "No external forces, or they cancel (gravity and normal on a level track).",
        "During a very short collision, external forces like friction are usually tiny compared with the collision forces, so momentum is conserved “just before” to “just after.”",
        "In 2D, conserve the x-component and the y-component separately.",
      ),
      h("Explosions"),
      eq("0 = m₁v₁ + m₂v₂  →  v₁ ÷ v₂ = −m₂ ÷ m₁", "Two pieces from rest"),
      mistake(
        "Momentum of a single object usually isn't conserved; the system's is. A ball's momentum changes when it hits a wall; the ball + wall + Earth system's doesn't.",
      ),
    ],
    definitions: [
      {
        term: "Conservation of momentum",
        meaning:
          "The total momentum of a system stays constant if no net external force acts on it.",
      },
      {
        term: "Isolated system",
        meaning: "A system with zero net external force.",
      },
      {
        term: "Explosion",
        meaning:
          "Internal forces push parts of a system apart; total momentum is unchanged.",
      },
    ],
    videos: [
      vid(
        "Fp7D5D8Bqjc",
        "Conservation of Momentum Physics Problems — Basic Introduction",
        OCT,
      ),
      vid(
        "XxRqmr3UZ8U",
        "AP Physics 1, Unit 4: Conservation of Momentum in Explosions",
        BETH,
      ),
      vid(
        "VA89zVdPwF0",
        "AP Physics 1 — Unit 4 — Lesson 3 — Conservation of Momentum and Collisions",
        TSAO,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 4.4
  {
    id: "4-4",
    code: "4.4",
    title: "Elastic and Inelastic Collisions",
    summary:
      "Momentum is conserved in every collision. Kinetic energy is conserved only in elastic ones.",
    notes: [
      h("Types of collisions"),
      list(
        "Elastic: momentum AND kinetic energy conserved. Objects bounce apart (billiard balls, approximately).",
        "Inelastic: momentum conserved, kinetic energy NOT conserved. Some becomes heat, sound and deformation.",
        "Perfectly inelastic: the objects stick together. This loses the most kinetic energy possible.",
      ),
      analogy(
        "Think of a collision as a deal where momentum is the money that always balances out, while kinetic energy is cash that can “leak” as heat and sound. In an elastic collision nothing leaks. When objects stick, the most leaks.",
      ),
      h("Sticking together"),
      eq("m₁v₁ + m₂v₂ = (m₁ + m₂)v_f", "Perfectly inelastic"),
      h("Elastic shortcuts"),
      list(
        "Equal masses, one at rest: they swap velocities. The first stops; the second moves off with the first one's speed.",
        "In any 1D elastic collision, the relative speed of approach equals the relative speed of separation.",
      ),
      h("Checking a collision"),
      p(
        "Compute total K before and after. If K_after = K_before, it was elastic. If K_after is less, inelastic. If K_after is more, energy came from somewhere inside (an explosion or a released spring).",
      ),
      h("2D collisions"),
      p(
        "Conserve momentum in x and in y separately. A common setup: one puck hits another at rest and they fly off at angles; the y-momenta of the two after must cancel.",
      ),
      mistake(
        "“Momentum isn't conserved in an inelastic collision” is wrong. It's kinetic energy that isn't conserved.",
      ),
    ],
    definitions: [
      {
        term: "Elastic collision",
        meaning:
          "Both momentum and kinetic energy of the system are conserved.",
      },
      {
        term: "Inelastic collision",
        meaning:
          "Momentum is conserved but some kinetic energy is converted to other forms.",
      },
      {
        term: "Perfectly inelastic collision",
        meaning: "The objects stick together and move with one velocity.",
      },
      {
        term: "Ballistic pendulum",
        meaning:
          "A block hit by a projectile that sticks in it; used to measure the projectile's speed.",
      },
    ],
    videos: [
      vid(
        "C1XuwHLacao",
        "Inelastic Collision Physics Problems in One Dimension",
        OCT,
      ),
      vid(
        "CFbo_nBdBco",
        "Elastic Collisions in One Dimension — Conservation of Momentum & Kinetic Energy",
        OCT,
      ),
      vid(
        "9YRgHikdcqs",
        "Conservation of Momentum in Two Dimensions — 2D Elastic & Inelastic Collisions",
        OCT,
      ),
      vid(
        "PUNKqLkELbQ",
        "Ballistic Pendulum Physics Problems — Conservation of Momentum & Energy",
        OCT,
      ),
      vid(
        "08TUHW_DQhc",
        "AP Physics 1, Unit 4: Collisions and Types of Collisions",
        BETH,
      ),
      vid(
        "zftXjC_v0e0",
        "AP Physics 1, Unit 4: Finding Final Velocities in an Elastic Collision",
        BETH,
      ),
      vid(
        "K1Q4mfuCnHQ",
        "AP Physics 1, Unit 4: Collision Concept Problem",
        BETH,
      ),
      vid("tAfi5ixaGjU", "AP Physics 1, Unit 4: Ballistic Pendulum", BETH),
      vid(
        "dsqQ_Xdxcuc",
        "AP Physics 1, Unit 4: 2 Dimensional Collision Problem with Concepts",
        BETH,
      ),
      vid(
        "6JHZqGvXrcI",
        "AP Physics 1 — Unit 4 — Lesson 5 — Combining Linear Momentum and Energy",
        TSAO,
      ),
      vid(
        "2x-n5zwxctU",
        "AP Physics 1 — Unit 4 — Lesson 6 — 2D Collisions",
        TSAO,
      ),
    ],
    resources: unitResources,
  },
];

export const unit4ReviewVideos = [
  vid(
    "ufXw3CgzJCk",
    "AP Physics 1 — Unit 4 Review — Linear Momentum — Exam Prep",
    FP,
  ),
  vid(
    "R-dfdco3fQM",
    "AP Physics 1 Exam Review (2025): Unit 4 Linear Momentum",
    TSAO,
  ),
];

export const unit4CollegeBoard = [
  releasedFrq(
    2025,
    1,
    "block dropped onto a moving cart (momentum graphs and derivation)",
  ),
  releasedFrq(2026, 2, "two disks colliding (momentum vector diagrams)"),
  releasedFrq(2024, 5, "elastic collision and center-of-mass motion"),
  apClassroom(4),
];
