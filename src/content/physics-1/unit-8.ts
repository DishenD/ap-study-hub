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

// AP Physics 1, Unit 8 — Fluids (10–15% of the exam).

const unitResources = [
  textbook(
    "Chapter 11 is fluid statics (pressure, buoyancy); Chapter 12 is fluid dynamics (flow, Bernoulli).",
  ),
  ced,
];

export const unit8Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 8.1
  {
    id: "8-1",
    code: "8.1",
    title: "Internal Structure and Density",
    summary:
      "Fluids are liquids and gases: things that flow. Density tells you how much mass is packed into each bit of volume.",
    notes: [
      h("Density"),
      eq("ρ = m ÷ V", "Density, in kg/m³"),
      analogy(
        "A pillow and a brick can be the same size, but the brick has far more mass packed into that space. Density is “how packed” something is, not how big or heavy it is.",
      ),
      list(
        "Water: about 1000 kg/m³ (1 g/cm³).",
        "Air at sea level: about 1.2 kg/m³.",
        "Density is a property of the material: cut a block in half and each half has the same density.",
      ),
      h("The ideal fluid model (AP Physics 1)"),
      list(
        "Incompressible: its density doesn't change.",
        "No viscosity: no internal friction.",
        "Steady flow: the velocity at each point doesn't change over time.",
      ),
      p(
        "Real liquids are close to incompressible. Gases are easy to compress, so the model works less well for them.",
      ),
      mistake(
        "A large object isn't necessarily dense. Compare density by mass per volume, not by size or weight alone.",
      ),
    ],
    definitions: [
      {
        term: "Fluid",
        meaning:
          "A substance that can flow and takes the shape of its container: a liquid or a gas.",
      },
      { term: "Density (ρ)", meaning: "Mass per unit volume, ρ = m/V." },
      {
        term: "Ideal fluid",
        meaning: "An incompressible fluid with no viscosity, flowing steadily.",
      },
    ],
    videos: [
      vid("LiXut4P0drg", "What Is Density?", OCT),
      vid("9CKDQE35qXQ", "Density Practice Problems", OCT),
      vid(
        "AnTll_R2tQ8",
        "AP Physics 1, Unit 8: Density — Equation, Units, Concepts, and Problems",
        BETH,
      ),
    ],
    resources: [
      phet(
        "density",
        "Density",
        "Compare blocks of the same mass or volume in water.",
      ),
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 8.2
  {
    id: "8-2",
    code: "8.2",
    title: "Pressure",
    summary:
      "Pressure is force spread over area. In a fluid, it increases with depth, and only depth matters, not the container's shape.",
    notes: [
      h("Definition"),
      eq("P = F ÷ A", "Pressure, in pascals (1 Pa = 1 N/m²)"),
      analogy(
        "Snowshoes spread your weight over a big area, so the pressure on the snow is low and you don't sink. A high heel puts the same weight on a tiny area, so the pressure is huge.",
      ),
      h("Pressure with depth"),
      eq("P = P₀ + ρgh", "Absolute pressure at depth h"),
      eq("P_gauge = P − P_atm = ρgh", "Gauge pressure"),
      list(
        "Atmospheric pressure at sea level: P_atm ≈ 1.0 × 10⁵ Pa.",
        "In water, pressure rises by about 1 atmosphere for every 10 m of depth.",
        "Pressure in a fluid pushes equally in all directions at a given point.",
        "All points at the same depth in a connected, still fluid have the same pressure, whatever the container's shape.",
      ),
      h("Why ρgh?"),
      p(
        "Picture a column of fluid of height h and area A above a point. Its weight is ρ(Ah)g. Divide by the area and you get ρgh: the extra pressure from the fluid above.",
      ),
      mistake(
        "A tall, narrow vase and a wide pool filled to the same depth have the same pressure at the bottom. Pressure depends on depth, not on the amount of water.",
      ),
    ],
    definitions: [
      {
        term: "Pressure",
        meaning: "Force per unit area, exerted perpendicular to a surface.",
      },
      {
        term: "Absolute pressure",
        meaning: "Total pressure, including atmospheric pressure.",
      },
      {
        term: "Gauge pressure",
        meaning:
          "Pressure above atmospheric pressure (what a tire gauge reads).",
      },
      { term: "Pascal (Pa)", meaning: "Unit of pressure, 1 N/m²." },
    ],
    videos: [
      vid(
        "kkq8ruV8_Jw",
        "Introduction to Pressure & Fluids — Physics Practice Problems",
        OCT,
      ),
      vid(
        "XCiBaFp8L_M",
        "Absolute Pressure vs Gauge Pressure — Fluid Mechanics",
        OCT,
      ),
      vid(
        "12K_aP1KPFk",
        "Water Pressure, Gauge Pressure, Blood Pressure & Density of Unknown Fluid",
        OCT,
      ),
      vid(
        "MZ6GCH2nLy0",
        "Pascal's Principle, Hydraulic Lift System, Fluid Mechanics Problems",
        OCT,
      ),
      vid(
        "nH6mh8vmqOw",
        "AP Physics 1, Unit 8: Pressure — Concepts, Equation, Units, and a Problem",
        BETH,
      ),
      vid(
        "eV-EKG12AuA",
        "AP Physics 1, Unit 8: Absolute Pressure — Concept, Equation and Problem",
        BETH,
      ),
    ],
    resources: [
      phet(
        "under-pressure",
        "Under Pressure",
        "Measure pressure at different depths and in different-shaped tanks.",
      ),
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 8.3
  {
    id: "8-3",
    code: "8.3",
    title: "Fluids and Newton's Laws",
    summary:
      "A fluid pushes up on anything in it with a buoyant force equal to the weight of the fluid it displaces.",
    notes: [
      h("Archimedes' principle"),
      eq("F_b = ρ_fluid V_displaced g", "Buoyant force"),
      analogy(
        "Push a beach ball underwater and you feel the water shove it back up. The water is trying to fill the space the ball took. It pushes with exactly the weight of the water that would have been there.",
      ),
      p(
        "The buoyant force comes from pressure: the fluid pushes harder on the bottom of the object (deeper) than on the top, so the net push is upward.",
      ),
      h("Float or sink?"),
      list(
        "Object denser than the fluid: sinks (buoyant force < weight when fully submerged).",
        "Object less dense: floats, partly submerged, with F_b = mg.",
        "Floating: fraction submerged = ρ_object ÷ ρ_fluid. Ice (917 kg/m³) in water floats about 92% under.",
      ),
      h("Using Newton's second law"),
      eq("F_b − mg = ma", "An object released underwater (up positive)"),
      eq(
        "T = mg − F_b",
        "Tension holding a submerged object at rest (apparent weight)",
      ),
      mistake(
        "The buoyant force depends on the volume displaced and the fluid's density, not on the object's mass or how deep it is (once it's fully underwater).",
      ),
    ],
    definitions: [
      {
        term: "Buoyant force",
        meaning:
          "The upward force a fluid exerts on an object in it, equal to the weight of the displaced fluid.",
      },
      {
        term: "Archimedes' principle",
        meaning: "F_b = weight of the fluid displaced by the object.",
      },
      {
        term: "Apparent weight",
        meaning:
          "The reading of a scale holding a submerged object: true weight minus buoyant force.",
      },
    ],
    videos: [
      vid(
        "Qgl_l0H7Qgc",
        "Archimedes Principle, Buoyant Force, Basic Introduction — Buoyancy & Density",
        OCT,
      ),
      vid("i1pGInNc-hg", "Physics — Intro to Buoyancy", OCT),
      vid(
        "yQIl0HyqlYg",
        "Apparent Weight Physics Problems — Buoyant Force, Tension Force & Apparent Mass",
        OCT,
      ),
      vid(
        "2KG6_N0di14",
        "AP Physics 1, Unit 8: Buoyancy Force and Archimedes Principle — Concepts and Equation",
        BETH,
      ),
      vid(
        "5hEeAOW3uJg",
        "AP Physics 1, Unit 8: Buoyancy Force and Archimedes Principle Problems",
        BETH,
      ),
    ],
    resources: [
      phet(
        "buoyancy",
        "Buoyancy",
        "Change the fluid and block densities and see what floats.",
      ),
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 8.4
  {
    id: "8-4",
    code: "8.4",
    title: "Fluids and Conservation Laws",
    summary:
      "Mass conservation gives the continuity equation; energy conservation gives Bernoulli's equation.",
    notes: [
      h("Continuity (conservation of mass)"),
      eq("A₁v₁ = A₂v₂", "Volume flow rate is the same everywhere in the pipe"),
      analogy(
        "Put your thumb over the end of a garden hose. The same amount of water per second has to get out of a smaller opening, so it shoots out faster.",
      ),
      p(
        "Halve the area and the speed doubles. For a round pipe, A = πr², so halving the radius makes the speed 4 times bigger.",
      ),
      h("Bernoulli's equation (conservation of energy)"),
      eq(
        "P₁ + ρgy₁ + ½ρv₁² = P₂ + ρgy₂ + ½ρv₂²",
        "Along a streamline in an ideal fluid",
      ),
      list(
        "Each term is energy per unit volume: pressure, gravitational, kinetic.",
        "In a level pipe, where the fluid speeds up, its pressure drops.",
        "That's why a shower curtain gets pulled inward, and part of why airplane wings get lift.",
      ),
      h("Torricelli's result"),
      eq(
        "v = √(2gh)",
        "Speed of fluid leaving a hole at depth h below an open surface",
      ),
      p(
        "Same as an object falling height h. The pressure at the hole and at the surface are both atmospheric, so they cancel.",
      ),
      mistake(
        "Faster flow means LOWER pressure, not higher. People often guess the opposite.",
      ),
    ],
    definitions: [
      {
        term: "Volume flow rate",
        meaning: "Volume of fluid passing a point per second, Av, in m³/s.",
      },
      {
        term: "Continuity equation",
        meaning: "A₁v₁ = A₂v₂ for an incompressible fluid.",
      },
      {
        term: "Bernoulli's equation",
        meaning:
          "Conservation of energy for a moving ideal fluid: P + ρgy + ½ρv² is constant.",
      },
    ],
    videos: [
      vid(
        "DxX6XLEdcAw",
        "Continuity Equation, Volume Flow Rate & Mass Flow Rate Physics Problems",
        OCT,
      ),
      vid(
        "xTAfyc06ZxQ",
        "Bernoulli's Equation Example Problems, Fluid Mechanics",
        OCT,
      ),
      vid(
        "lyk_HloXz-E",
        "Venturi Meter Problems, Bernoulli's Principle, Equation of Continuity",
        OCT,
      ),
      vid(
        "FsVhvf5yIk8",
        "AP Physics 1, Unit 8: Continuity Equation — Concepts and Equation",
        BETH,
      ),
      vid(
        "gNmLp1Kb6Xg",
        "AP Physics 1, Unit 8: Bernoulli's Principle — Concepts, Equation, and Problem",
        BETH,
      ),
      vid(
        "lB8JHVL46yY",
        "AP Physics 1, Unit 8: Bernoulli's Principle — Application with a Change in Height",
        BETH,
      ),
    ],
    resources: [
      phet(
        "fluid-pressure-and-flow",
        "Fluid Pressure and Flow",
        "Change a pipe's width and watch speed and pressure.",
      ),
      ...unitResources,
    ],
  },
];

export const unit8ReviewVideos = [
  vid("C9JgVBg7L7Q", "AP Physics 1 — Unit 8 Review — Fluids — Exam Prep", FP),
  vid("VM9d_InwG_k", "AP Physics 1 Exam Review (2025): Unit 8 Fluids", TSAO),
  vid(
    "nUKUzpRgdbY",
    "Fluid Pressure, Density, Archimedes & Pascal's Principle, Buoyant Force, Bernoulli's Equation",
    OCT,
    "A 4-hour problem collection covering the whole unit.",
  ),
];

export const unit8CollegeBoard = [
  releasedFrq(
    2025,
    4,
    "a block released underwater in fresh vs. salt water (buoyancy)",
  ),
  apClassroom(8),
];
