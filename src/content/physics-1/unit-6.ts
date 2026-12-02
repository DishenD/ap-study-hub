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

// AP Physics 1, Unit 6 — Energy and Momentum of Rotating Systems (5–8% of the exam).

const unitResources = [
  textbook(
    "Chapter 10 is rotational motion and angular momentum; Chapter 6 covers gravitation and orbits.",
  ),
  ced,
];

export const unit6Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 6.1
  {
    id: "6-1",
    code: "6.1",
    title: "Rotational Kinetic Energy",
    summary:
      "A spinning object has kinetic energy even if its center isn't moving. Rotational inertia plays the role of mass.",
    notes: [
      h("The formula"),
      eq("K_rot = ½Iω²", "Rotational kinetic energy"),
      analogy(
        "A spinning flywheel stores energy like a battery, which is why some race cars and buses use them to save braking energy. Its center stays put, but every bit of it is moving.",
      ),
      list(
        "Same swap as before: m → I and v → ω.",
        "Doubling ω quadruples the rotational kinetic energy.",
        "An object that both moves and spins has both kinds: K = ½mv_cm² + ½Iω².",
      ),
      h("Energy conservation with rotation"),
      p(
        "When a system includes something that spins (a pulley with mass, a rolling ball), include ½Iω² in the energy bookkeeping. A falling block attached to a heavy pulley lands slower than a dropped block, because some of the energy goes into spinning the pulley.",
      ),
      mistake(
        "Don't forget the pulley. If its mass isn't negligible, its ½Iω² is part of the system's kinetic energy.",
      ),
    ],
    definitions: [
      {
        term: "Rotational kinetic energy",
        meaning: "Kinetic energy due to rotation about an axis, ½Iω².",
      },
      {
        term: "Total kinetic energy",
        meaning: "Translational (½mv²) plus rotational (½Iω²) kinetic energy.",
      },
    ],
    videos: [
      vid(
        "REIP2mf6sIQ",
        "Rotational Kinetic Energy and Moment of Inertia Examples & Physics Problems",
        OCT,
      ),
      vid(
        "48yhz1UjC7U",
        "AP Physics 1, Unit 6: Rotational Kinetic Energy",
        BETH,
      ),
      vid(
        "b4_YErogM8w",
        "AP Physics 1, Unit 6: Rotational Kinetic Energy with Conservation of Mechanical Energy",
        BETH,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 6.2
  {
    id: "6-2",
    code: "6.2",
    title: "Torque and Work",
    summary:
      "A torque acting through an angle does work, which changes rotational kinetic energy.",
    notes: [
      h("Rotational work"),
      eq("W = τΔθ", "Work done by a constant torque (Δθ in radians)"),
      eq("W_net = ΔK_rot", "Rotational work-energy theorem"),
      eq("P = τω", "Power delivered by a torque"),
      analogy(
        "It's Unit 3 again with rotational parts: W = Fd becomes W = τθ, and P = Fv becomes P = τω. A drill motor that turns faster at the same torque delivers more power.",
      ),
      h("From a graph"),
      p(
        "On a torque-versus-angle graph, the work done is the area under the curve, just like the area under a force-versus-position graph.",
      ),
      mistake("Use radians for Δθ. One revolution is 2π rad, not 360."),
    ],
    definitions: [
      {
        term: "Rotational work",
        meaning:
          "Energy transferred by a torque acting through an angular displacement, τΔθ.",
      },
      { term: "Rotational power", meaning: "Rate of rotational work, τω." },
    ],
    videos: [
      vid(
        "-DPthKuQGyQ",
        "Work Done by a Constant Torque — Power & Moment of Inertia",
        OCT,
      ),
      vid(
        "KbYejyiRsFw",
        "Rotational Power, Work, Energy, Torque & Moment of Inertia — Physics Problems",
        OCT,
      ),
      vid(
        "xJTqYglbaio",
        "AP Physics 1, Unit 6: Work and Work Energy Theorem in Rotational Motion",
        BETH,
      ),
      vid("PwYVsy-Fp8o", "AP Physics 1: Power and Torque", BETH),
      vid("eGn8jcLe-1g", "Rotational Form of Work Simplified", TSAO),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 6.3
  {
    id: "6-3",
    code: "6.3",
    title: "Angular Momentum and Angular Impulse",
    summary:
      "Angular momentum is the rotational version of momentum. A torque acting for a time changes it.",
    notes: [
      h("Rigid objects"),
      eq("L = Iω", "Angular momentum of a rotating rigid body"),
      h("A point particle"),
      eq(
        "L = m v r⊥",
        "r⊥ = perpendicular distance from the axis to the line of motion",
      ),
      p(
        "Even something moving in a straight line has angular momentum about a point it doesn't pass through. That's what lets a ball hitting the edge of a door start the door spinning.",
      ),
      h("Angular impulse"),
      eq("ΔL = τ_avg Δt", "Angular impulse-momentum theorem"),
      analogy(
        "Same idea as Unit 4. Linear impulse FΔt changes linear momentum; angular impulse τΔt changes angular momentum. On a τ-versus-t graph, the area is the change in L.",
      ),
      mistake(
        "Angular momentum depends on the axis you pick. Say “about point P.”",
      ),
    ],
    definitions: [
      {
        term: "Angular momentum (L)",
        meaning: "Iω for a rigid body, or mvr⊥ for a particle; units kg·m²/s.",
      },
      {
        term: "Angular impulse",
        meaning:
          "Torque times the time it acts; equals the change in angular momentum.",
      },
    ],
    videos: [
      vid("4GgJ6EgAmFg", "What Is Angular Momentum?", OCT),
      vid("QghXDDJtJeQ", "Angular Momentum Physics Practice Problems", OCT),
      vid(
        "-hKbnOXGOws",
        "AP Physics 1, Unit 6: Angular Momentum — Concepts, Equations, and Problems",
        BETH,
      ),
      vid(
        "UuSNVdSmwMY",
        "AP Physics 1, Unit 6: Angular Impulse and Change in Angular Momentum",
        BETH,
      ),
      vid("ZD2IdlQOpgQ", "Angular Impulse & Momentum Made Easy", TSAO),
      vid(
        "_UctsbV2On4",
        "Calculating Angular Momentum — Straight Line Motion",
        TSAO,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 6.4
  {
    id: "6-4",
    code: "6.4",
    title: "Conservation of Angular Momentum",
    summary:
      "With no net external torque, angular momentum stays constant. Pull mass inward and you spin faster.",
    notes: [
      h("The law"),
      eq("I_i ω_i = I_f ω_f", "When the net external torque is zero"),
      analogy(
        "A figure skater spinning with arms out pulls them in and spins much faster. Pulling the arms in shrinks I, so ω has to grow to keep L = Iω the same.",
      ),
      list(
        "Spinning skater, diver tucking, a cat righting itself: all change I to change ω.",
        "A blob of clay dropped onto a spinning turntable: I goes up, ω goes down.",
        "A ball hitting a door and sticking: the ball's angular momentum about the hinge becomes the door's.",
      ),
      h("Kinetic energy doesn't have to be conserved"),
      p(
        "When the skater pulls their arms in, K = L²/2I goes up. The extra energy comes from the work their muscles do. When clay sticks to a turntable, kinetic energy is lost, like an inelastic collision.",
      ),
      mistake(
        "Angular momentum is conserved about an axis only if the net external torque about that axis is zero. Friction at an axle, for example, breaks it.",
      ),
    ],
    definitions: [
      {
        term: "Conservation of angular momentum",
        meaning:
          "The total angular momentum of a system is constant if no net external torque acts on it.",
      },
    ],
    videos: [
      vid(
        "WzjIMuf-yuo",
        "Angular Momentum — Basic Introduction, Torque, Inertia, Conservation of Angular Momentum",
        OCT,
      ),
      vid(
        "epIT9oHTUHI",
        "AP Physics 1, Unit 6: Conservation of Angular Momentum — Concepts, Equation, and a Sample Problem",
        BETH,
      ),
      vid(
        "HFm_1c4YHBM",
        "AP Physics 1, Unit 6: Conservation of Angular Momentum in a Collision with Rotating Motion",
        BETH,
      ),
      vid(
        "TTTVt6aSLK8",
        "AP Physics 1, Unit 6: Conservation of Angular Momentum in a Rebound Collision",
        BETH,
      ),
      vid(
        "bSWjUmSRaXQ",
        "Conservation of Angular Momentum (Non-Collisions)",
        TSAO,
      ),
      vid(
        "PaI7lBj_8yI",
        "Conservation of Angular Momentum for Collisions",
        TSAO,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 6.5
  {
    id: "6-5",
    code: "6.5",
    title: "Rolling",
    summary:
      "A ball rolling without slipping both moves and spins, with v = Rω. Shape decides how fast it rolls down a hill.",
    notes: [
      h("Rolling without slipping"),
      eq("v_cm = Rω", "No-slip condition"),
      eq("K = ½Mv² + ½Iω²", "Total kinetic energy of a rolling object"),
      analogy(
        "Rolling objects split their energy between moving forward and spinning. Energy spent on spinning can't go into forward speed. So an object that's “harder to spin” (more mass at the rim) rolls downhill more slowly.",
      ),
      h("The incline race"),
      p(
        "Released from rest at the same height, rolling without slipping, the finish order is: solid sphere, then solid cylinder, then hoop. Mass and radius don't matter; only the shape does.",
      ),
      eq("v = √(2gh ÷ (1 + I/MR²))", "Speed at the bottom"),
      list(
        "Solid sphere (I/MR² = 2/5): v = √(10gh/7), fastest.",
        "Solid cylinder (1/2): v = √(4gh/3).",
        "Hoop (1): v = √(gh), slowest.",
        "A block sliding without friction: v = √(2gh), faster than any rolling object.",
      ),
      h("Friction in rolling"),
      p(
        "Static friction is what makes a ball roll instead of slide. If there's no slipping, the contact point is momentarily at rest, so static friction does no work and mechanical energy is conserved.",
      ),
      mistake(
        "If an object slips while rolling, v ≠ Rω and kinetic friction does turn some energy into heat.",
      ),
    ],
    definitions: [
      {
        term: "Rolling without slipping",
        meaning: "The contact point doesn't slide, so v_cm = Rω.",
      },
      {
        term: "Contact point",
        meaning:
          "The point of a rolling object touching the ground; it's momentarily at rest.",
      },
    ],
    videos: [
      vid(
        "SPSvosj6Snc",
        "Torque, Moment of Inertia, Rotational Kinetic Energy, Pulley, Incline, Angular Acceleration",
        OCT,
        "A 3.5-hour collection; the incline problems cover rolling. This channel has no shorter video on rolling.",
      ),
      vid(
        "MLkYkQ9NoD0",
        "AP Physics 1, Unit 6: Rolling Without Slipping Concepts",
        BETH,
      ),
      vid(
        "LYYFMRDO0nc",
        "AP Physics 1 — Rolling Motion & Friction — Exam Prep",
        TSAO,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 6.6
  {
    id: "6-6",
    code: "6.6",
    title: "Motion of Orbiting Satellites",
    summary:
      "Gravity supplies the centripetal force for an orbit. Energy and angular momentum explain why satellites speed up when they're closer.",
    notes: [
      h("Circular orbits"),
      eq("GMm ÷ r² = mv² ÷ r  →  v = √(GM ÷ r)", "Orbital speed"),
      eq("T² = (4π² ÷ GM) r³", "Period (Kepler's third law)"),
      analogy(
        "Newton imagined a cannon on a mountain. Fire the ball faster and faster and it lands farther away, until the ground curves away as fast as the ball falls. Then it never lands: it's in orbit, always falling but always missing.",
      ),
      list(
        "Orbital speed doesn't depend on the satellite's mass.",
        "Higher orbits are slower and take longer.",
      ),
      h("Elliptical orbits"),
      list(
        "Gravity points at the planet, so it exerts no torque about the planet: angular momentum is conserved. So mvr is constant, and the satellite moves fastest at its closest point and slowest at its farthest.",
        "Mechanical energy is conserved: closer means more negative potential energy, so more kinetic energy.",
      ),
      h("Energy and escape"),
      eq("E = ½mv² − GMm ÷ r", "Total energy of the satellite-planet system"),
      eq(
        "v_escape = √(2GM ÷ r)",
        "Speed needed to reach E = 0 and never come back",
      ),
      p(
        "A bound orbit has negative total energy. Escape speed is √2 times the circular orbit speed at the same radius.",
      ),
      mistake(
        "Satellites don't need a constant engine push to stay in orbit. With no air, nothing slows them down.",
      ),
    ],
    definitions: [
      {
        term: "Orbit",
        meaning:
          "The path of an object moving under the gravity of another, such as a circle or an ellipse.",
      },
      {
        term: "Kepler's third law",
        meaning: "For orbits around the same body, T² is proportional to r³.",
      },
      {
        term: "Escape speed",
        meaning:
          "The minimum speed to get infinitely far from a planet, √(2GM/r).",
      },
    ],
    videos: [
      vid(
        "QIaAleG0Eb4",
        "Speed of a Satellite in Circular Orbit, Orbital Velocity, Period, Centripetal Force",
        OCT,
      ),
      vid(
        "CCsbSq9wlyI",
        "Kepler's Third Law of Planetary Motion Explained, Period & Orbital Radius",
        OCT,
      ),
      vid("NoVCtNvRtRI", "Escape Velocity", OCT),
      vid("fLSmcbNM5qU", "AP Physics 1 — Unit 2 — Lesson 18 — Orbits", TSAO),
      vid(
        "Ccxz9WxEYnc",
        "AP Physics 1, Unit 6: Universal Potential Energy — Concept, Equation and Problem",
        BETH,
      ),
    ],
    resources: [
      phet(
        "gravity-and-orbits",
        "Gravity and Orbits",
        "Change the masses and watch orbits change.",
      ),
      phet(
        "my-solar-system",
        "My Solar System",
        "Make elliptical orbits and watch the speed change.",
      ),
      physicsClassroom(
        "circles",
        "Circular and Satellite Motion",
        "Lesson 4 is planetary and satellite motion.",
      ),
      ...unitResources,
    ],
  },
];

export const unit6ReviewVideos = [
  vid(
    "ktMu1bXQbks",
    "AP Physics 1 — Unit 6 Review — Energy and Momentum of Rotating Systems — Exam Prep",
    FP,
  ),
];

export const unit6CollegeBoard = [
  releasedFrq(
    2026,
    4,
    "two toys spun by strings — torque, work and angular speed",
  ),
  releasedFrq(
    2023,
    5,
    "rod-sphere system rotating under gravity — rotational kinetic energy",
  ),
  apClassroom(6),
];
