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
  releasedFrq,
  textbook,
  TSAO,
  vid,
} from "./helpers";

// AP Physics 1, Unit 5 — Torque and Rotational Dynamics (10–15% of the exam).

const unitResources = [
  phet(
    "torque",
    "Torque",
    "Apply forces to a turntable and see torque, rotational inertia and angular acceleration.",
  ),
  textbook("Chapter 9 is statics and torque; Chapter 10 is rotational motion."),
  ced,
];

export const unit5Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 5.1
  {
    id: "5-1",
    code: "5.1",
    title: "Rotational Kinematics",
    summary:
      "Spinning motion has its own versions of position, velocity and acceleration: angle, angular velocity and angular acceleration. The same four equations work.",
    notes: [
      h("The rotational quantities"),
      list(
        "Angular position θ, in radians. One full turn = 2π rad = 360°.",
        "Angular velocity ω = Δθ ÷ Δt, in rad/s.",
        "Angular acceleration α = Δω ÷ Δt, in rad/s².",
      ),
      analogy(
        "Rotational kinematics is Unit 1 in disguise. Swap x → θ, v → ω and a → α, and every equation you already know still works.",
      ),
      eq("ω = ω₀ + αt", "Like v = v₀ + at"),
      eq("θ = θ₀ + ω₀t + ½αt²", "Like x = x₀ + v₀t + ½at²"),
      eq("ω² = ω₀² + 2α(θ − θ₀)", "Like v² = v₀² + 2aΔx"),
      h("Direction"),
      p(
        "For a rigid object turning about a fixed axis, pick counterclockwise or clockwise as positive and stick with it. Speeding up means ω and α have the same sign.",
      ),
      h("Graphs"),
      p(
        "Same rules as Unit 1: the slope of θ vs t is ω, the slope of ω vs t is α, and the area under ω vs t is the angular displacement.",
      ),
      mistake(
        "Use radians, not degrees or revolutions, in these equations. To convert revolutions: multiply by 2π.",
      ),
    ],
    definitions: [
      {
        term: "Radian",
        meaning:
          "The angle where the arc length equals the radius. 2π rad = one revolution.",
      },
      {
        term: "Angular velocity (ω)",
        meaning: "Rate of change of angular position, in rad/s.",
      },
      {
        term: "Angular acceleration (α)",
        meaning: "Rate of change of angular velocity, in rad/s².",
      },
      {
        term: "Rigid body",
        meaning:
          "An object whose shape doesn't change; every point turns through the same angle.",
      },
    ],
    videos: [
      vid(
        "0El-DqrCTZM",
        "Rotational Kinematics Physics Problems, Basic Introduction, Equations & Formulas",
        OCT,
      ),
      vid(
        "gbFKZwpLzxI",
        "AP Physics 1, Unit 5: Angular Displacement — Concepts and Equation",
        BETH,
      ),
      vid(
        "FA7clWZozUw",
        "Complete Rotational Kinematics Concepts in Just 12 Minutes",
        TSAO,
      ),
      vid(
        "f_7PntXy0eA",
        "AP Physics 1 — Unit 5 Lesson 3 — Rotational Kinematics Graphs Explained",
        TSAO,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 5.2
  {
    id: "5-2",
    code: "5.2",
    title: "Connecting Linear and Rotational Motion",
    summary:
      "Every point on a spinning object has the same angular speed, but points farther from the axis move faster.",
    notes: [
      h("The connecting equations"),
      eq("s = rθ", "Arc length"),
      eq("v = rω", "Tangential speed"),
      eq("a_t = rα", "Tangential acceleration"),
      eq("a_c = v² ÷ r = ω²r", "Centripetal acceleration"),
      analogy(
        "On a merry-go-round, a kid at the edge and a kid near the middle both go around once in the same time (same ω). The kid at the edge travels a bigger circle in that time, so they're moving faster (bigger v) and feel a stronger pull outward.",
      ),
      list(
        "All points on a rigid object: same θ, ω and α.",
        "Points farther out: larger s, v, a_t and a_c (all proportional to r).",
        "The axis itself doesn't move.",
      ),
      h("Strings and wheels"),
      p(
        "A string unwinding from a spool without slipping moves at v = rω, where r is the spool's radius. Gears and belts that touch without slipping share the same edge speed, so the smaller gear spins faster.",
      ),
      mistake("These equations only work with angles in radians."),
    ],
    definitions: [
      {
        term: "Tangential speed",
        meaning: "The speed of a point along its circular path, v = rω.",
      },
      {
        term: "Tangential acceleration",
        meaning: "The rate of change of tangential speed, a_t = rα.",
      },
    ],
    videos: [
      vid(
        "WQ9AH2S8B6Y",
        "Rotational Motion Physics, Basic Introduction, Angular Velocity & Tangential Acceleration",
        OCT,
      ),
      vid("FgTvlGm9jgE", "Linear Speed and Angular Velocity", OCT),
      vid(
        "BkJKU1To3Ek",
        "AP Physics 1, Unit 5: Angular Acceleration and Tangential Acceleration",
        BETH,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 5.3
  {
    id: "5-3",
    code: "5.3",
    title: "Torque",
    summary:
      "Torque is the turning effect of a force. It depends on how hard you push, how far from the axis, and at what angle.",
    notes: [
      h("Definition"),
      eq("τ = r F sin θ = r⊥ F", "θ = angle between r and F; r⊥ = lever arm"),
      analogy(
        "Opening a door: push near the hinges and it barely moves; push at the handle, far from the hinges, and it swings easily. Push straight toward the hinges and nothing happens at all. Torque captures all three effects.",
      ),
      list(
        "Bigger force → more torque.",
        "Farther from the axis → more torque (that's why wrenches have long handles).",
        "Force perpendicular to the lever → most torque. Force pointing through the axis → zero torque.",
      ),
      h("Lever arm"),
      p(
        "The lever arm r⊥ is the perpendicular distance from the axis to the line the force acts along. Often it's easier to find than the angle.",
      ),
      h("Direction and net torque"),
      p(
        "Call counterclockwise + and clockwise − (or the other way, consistently). Net torque is the sum of all torques about the same axis.",
      ),
      p(
        "Gravity on an extended object acts at its center of mass. For a uniform rod, that's the middle.",
      ),
      mistake(
        "Torque depends on which axis you choose. Always say “torque about point P.”",
      ),
    ],
    definitions: [
      {
        term: "Torque (τ)",
        meaning: "The rotational effect of a force about an axis, in N·m.",
      },
      {
        term: "Lever arm (moment arm)",
        meaning:
          "The perpendicular distance from the axis to the line of action of the force.",
      },
      {
        term: "Line of action",
        meaning:
          "The line through the point where a force acts, along the force's direction.",
      },
    ],
    videos: [
      vid(
        "jg4e8W44_E4",
        "Torque, Basic Introduction, Lever Arm, Moment of Force, Simple Machines",
        OCT,
      ),
      vid(
        "GgoP7gjHVSk",
        "AP Physics 1, Unit 5: Torque — Concepts, Equation, and Example Problem",
        BETH,
      ),
      vid("kYphDHVXjFM", "AP Physics 1, Unit 5: Finding Net Torque", BETH),
      vid(
        "HBapFmWZjQ0",
        "AP Physics 1 — Unit 5 Lesson 4 — How to Calculate Torque in Rotational Motion",
        TSAO,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 5.4
  {
    id: "5-4",
    code: "5.4",
    title: "Rotational Inertia",
    summary:
      "Rotational inertia is how hard it is to change an object's spin. It depends on the mass and, even more, on how far that mass is from the axis.",
    notes: [
      h("Definition"),
      eq("I = Σ m r²", "For point masses"),
      analogy(
        "Try spinning a broom by holding it in the middle, then by holding one end. Same mass, but it's much harder from the end, because more mass is far from your hand. Mass far from the axis counts a lot, because of the r².",
      ),
      list(
        "Same mass, farther from the axis → bigger I.",
        "A hoop has more rotational inertia than a solid disk of the same mass and radius (all its mass is at the rim).",
        "The same object has different I about different axes.",
      ),
      h("Common shapes (given on the exam when needed)"),
      list(
        "Hoop or thin ring about its center: I = MR²",
        "Solid disk or cylinder about its center: I = ½MR²",
        "Solid sphere: I = (2/5)MR²",
        "Thin rod about its center: I = (1/12)ML²; about one end: I = (1/3)ML²",
      ),
      h("Parallel-axis theorem"),
      eq("I = I_cm + Md²", "Axis a distance d from the center of mass"),
      p(
        "Check: a rod about its end, d = L/2: (1/12)ML² + M(L/2)² = (1/3)ML². ✓",
      ),
      mistake(
        "Rotational inertia is not the same as mass. Two objects of the same mass can have very different I.",
      ),
    ],
    definitions: [
      {
        term: "Rotational inertia (I)",
        meaning:
          "Resistance to changes in rotation; depends on mass and how it's spread from the axis. Units kg·m².",
      },
      {
        term: "Parallel-axis theorem",
        meaning:
          "I about any axis = I about a parallel axis through the center of mass + Md².",
      },
    ],
    videos: [
      vid(
        "Ic_wFYu8xVs",
        "Inertia — Basic Introduction, Torque, Angular Acceleration, Rotational Motion",
        OCT,
      ),
      vid(
        "JrkimXqnCLw",
        "Parallel Axis Theorem & Moment of Inertia — Physics Practice Problems",
        OCT,
      ),
      vid(
        "OYvcFyjB98M",
        "AP Physics 1 — Unit 5 Lesson 6 — Rotational Inertia — Exam Prep",
        TSAO,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 5.5
  {
    id: "5-5",
    code: "5.5",
    title: "Rotational Equilibrium and Newton's First Law in Rotational Form",
    summary:
      "With zero net torque, an object's angular velocity stays constant. For something at rest, net force AND net torque must both be zero.",
    notes: [
      h("Rotational first law"),
      eq("Στ = 0  ⇔  ω is constant", "Rotational equilibrium"),
      h("Static equilibrium"),
      list("ΣF_x = 0", "ΣF_y = 0", "Στ = 0 about ANY point you choose"),
      analogy(
        "A seesaw balances when the torques match, not the weights. A small kid far from the pivot can balance a big kid close to it: (small weight)(long distance) = (big weight)(short distance).",
      ),
      h("Solving a beam problem"),
      list(
        "Draw the beam with every force where it acts (weight at the center for a uniform beam).",
        "Choose a pivot point where an unknown force acts. That force then has zero torque and drops out.",
        "Set the clockwise torques equal to the counterclockwise torques.",
        "Use ΣF = 0 to find any remaining force.",
      ),
      eq("m₁d₁ = m₂d₂", "Balance on a pivot"),
      mistake(
        "A nonzero net force with zero net torque (or the reverse) is not equilibrium. Static equilibrium needs both.",
      ),
    ],
    definitions: [
      {
        term: "Rotational equilibrium",
        meaning: "Net torque is zero, so angular velocity is constant.",
      },
      {
        term: "Static equilibrium",
        meaning: "At rest with zero net force and zero net torque.",
      },
      {
        term: "Pivot",
        meaning:
          "The point about which you calculate torques; any point works in equilibrium.",
      },
    ],
    videos: [
      vid(
        "qGvFAl5CK_c",
        "Static Equilibrium — Tension, Torque, Lever, Beam, & Ladder Problem",
        OCT,
      ),
      vid(
        "5A1-EmQ0byY",
        "AP Physics 1, Unit 5: Rotational Dynamics with a Balanced Beam",
        BETH,
      ),
      vid(
        "3y31bK1xLUg",
        "AP Physics 1, Unit 5: Balancing an Object with Torque (Mobile Problem)",
        BETH,
      ),
      vid(
        "6Rm2Okznq4c",
        "AP Physics 1 — Unit 5 Lesson 5 — Rotational Statics Explained",
        TSAO,
      ),
    ],
    resources: [
      phet(
        "balancing-act",
        "Balancing Act",
        "Balance masses on a plank and check torque.",
      ),
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 5.6
  {
    id: "5-6",
    code: "5.6",
    title: "Newton's Second Law in Rotational Form",
    summary:
      "Net torque causes angular acceleration: α = Στ ÷ I. Same idea as a = F ÷ m, with rotational versions of each piece.",
    notes: [
      h("The law"),
      eq("α = Στ ÷ I", "Rotational second law"),
      analogy(
        "Force is to mass as torque is to rotational inertia. A bigger twist spins things up faster; a bigger rotational inertia spins up more slowly.",
      ),
      h("Pulleys with mass"),
      p(
        "If the pulley has mass, the tensions on its two sides are different. That difference is what creates the net torque that spins it up.",
      ),
      list(
        "Hanging block: mg − T = ma",
        "Pulley: TR = Iα",
        "No slipping: a = Rα",
      ),
      eq(
        "a = mg ÷ (m + I/R²)",
        "Block hanging from a string wrapped on a pulley",
      ),
      p(
        "If the pulley had no rotational inertia, a would be g. The bigger I is, the smaller a and the larger T.",
      ),
      mistake(
        "With a massive pulley, don't assume the tension equals mg, or that the tension is the same on both sides.",
      ),
    ],
    definitions: [
      {
        term: "Rotational second law",
        meaning:
          "Net torque on a rigid body = rotational inertia × angular acceleration.",
      },
      {
        term: "No-slip condition",
        meaning:
          "A string or rolling object moves with the rim: a = Rα and v = Rω.",
      },
    ],
    videos: [
      vid("dbvr-L5rxdg", "Rotational Dynamics — Basic Introduction", OCT),
      vid(
        "SPSvosj6Snc",
        "Torque, Moment of Inertia, Rotational Kinetic Energy, Pulley, Incline, Angular Acceleration",
        OCT,
        "A 3.5-hour problem collection — jump to the pulley section.",
      ),
      vid(
        "WOAi-djdq6I",
        "AP Physics 1, Unit 5: Torque — Pulley with Mass Problem",
        BETH,
      ),
      vid("XDKYmNIZFZE", "Rotational Dynamics Complete Breakdown", TSAO),
    ],
    resources: unitResources,
  },
];

export const unit5ReviewVideos = [
  vid(
    "ZdnVrZ0Z3nY",
    "AP Physics 1 — Unit 5a Review — Rotational Kinematics — Exam Prep",
    FP,
  ),
  vid(
    "uZCqkfmFkCU",
    "AP Physics 1 — Unit 5b Review — Torque and Rotational Inertia — Exam Prep",
    FP,
  ),
  vid(
    "W_DnVqeWAl4",
    "AP Physics 1 Exam Review (2025): Rotational Kinematics and Dynamics",
    TSAO,
    "Covers this unit; the channel labels it Unit 6.",
  ),
];

export const unit5CollegeBoard = [
  releasedFrq(2025, 3, "balancing a meterstick to find a block's mass (lab)"),
  releasedFrq(2024, 3, "hinged beam held by a string (static equilibrium)"),
  releasedFrq(
    2023,
    4,
    "block falling from a string wrapped on a disk-shaped pulley",
  ),
  releasedFrq(2023, 5, "rod-sphere system rotating under gravity"),
  apClassroom(5),
];
