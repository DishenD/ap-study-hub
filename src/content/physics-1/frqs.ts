import type { Frq, FrqPart } from "@/lib/types";

// Original free-response questions in the four AP Physics 1 formats (CED 2026):
// MR = Mathematical Routines (10 pts), TBR = Translation Between Representations (12),
// LAB = Experimental Design and Analysis (10), QQT = Qualitative/Quantitative Translation (8).
// Scoring guides follow the style of the College Board's published guidelines:
// one point per specific, checkable criterion. All answers worked by hand.

const part = (
  label: string,
  prompt: string,
  points: string[],
  example: string,
): FrqPart => ({ label, prompt, points, example });
const base = {
  courseId: "physics-1" as const,
  source: "Original AP-style FRQ, written for StudyHub",
  reviewStatus: "unreviewed" as const,
};

export const physicsFrqs: Frq[] = [
  // ======================================================== Unit 1 — MR
  {
    ...base,
    id: "p1-frq-u1-mr",
    unitIds: ["unit-1"],
    type: "MR",
    title: "A ball rolls off a lab table",
    setup: [
      "A small ball rolls off the edge of a horizontal lab table of height H with speed v₀. Air resistance is negligible. Take up as the positive vertical direction and the ball's initial direction of motion as positive horizontally.",
    ],
    parts: [
      part(
        "A",
        "On separate axes, sketch graphs of the ball's horizontal velocity vₓ and vertical velocity v_y as functions of time, from when it leaves the table until just before it lands.",
        [
          "vₓ graph: a horizontal line at a positive, nonzero value (constant horizontal velocity).",
          "v_y graph: a straight line starting at zero with a constant negative slope.",
        ],
        "vₓ stays at v₀ the whole time, because no horizontal force acts. v_y starts at 0 and becomes more and more negative at a steady rate (slope −g), because gravity is the only force.",
      ),
      part(
        "B",
        "Derive an expression for the horizontal distance D from the table edge to where the ball lands. Express your answer in terms of v₀, H and physical constants, as appropriate. Begin your derivation with a fundamental equation.",
        [
          "Uses vertical kinematics from rest vertically to find the fall time, e.g. H = ½gt², so t = √(2H/g).",
          "Uses constant horizontal velocity: D = v₀t.",
          "Correct final answer: D = v₀√(2H/g).",
        ],
        "Vertically: Δy = v_y0·t + ½a_y t² → −H = 0 − ½gt² → t = √(2H/g).\nHorizontally: D = v₀t = v₀√(2H/g).",
      ),
      part(
        "C",
        "The table is 0.80 m high and the ball leaves it at 2.5 m/s. Calculate D.",
        [
          "Correct substitution into a correct expression (or correct t ≈ 0.40 s).",
          "D ≈ 1.0 m, with units.",
        ],
        "t = √(2 × 0.80 ÷ 9.8) = √0.163 ≈ 0.40 s.\nD = 2.5 × 0.40 ≈ 1.0 m.",
      ),
      part(
        "D",
        "A student claims: “If the ball rolled off a table twice as high, at the same speed, it would land twice as far away.” Is the student correct? Justify your answer.",
        [
          "States the claim is incorrect: the distance increases by a factor of √2 (about 1.4), not 2.",
          "Justifies that the fall time is proportional to √H, so doubling H multiplies the time by √2.",
          "Connects this to the horizontal motion: the horizontal speed is unchanged, so the distance is proportional to the time in the air.",
        ],
        "No. The horizontal speed stays v₀, so the distance depends only on how long the ball is in the air. From H = ½gt², the fall time grows with √H, so a table twice as high gives √2 times the time and √2 times the distance, about 1.4D, not 2D.",
      ),
    ],
  },

  // ======================================================== Unit 2 — TBR
  {
    ...base,
    id: "p1-frq-u2-tbr",
    unitIds: ["unit-2"],
    type: "TBR",
    title: "A cart pulled by a hanging block",
    setup: [
      "A cart of mass M sits on a horizontal table with negligible friction. A light string attached to the cart passes over a light, frictionless pulley at the table's edge and is tied to a block of mass m that hangs below the pulley. The cart is released from rest, and the block falls.",
    ],
    parts: [
      part(
        "A",
        "Draw free-body diagrams for the cart and for the block. Draw each force as an arrow starting on the object and pointing away from it, and label each force. Draw the relative lengths of the arrows sensibly.",
        [
          "Cart: gravitational force down, normal force up (equal lengths), and tension toward the pulley, with no other forces.",
          "Block: gravitational force down and tension up, with the tension arrow shorter than the gravitational force arrow.",
        ],
        "Cart: F_g (Earth on cart) down, F_N (table on cart) up, same length; F_T (string on cart) horizontal toward the pulley.\nBlock: F_g (Earth on block) down, longer; F_T (string on block) up, shorter, because the block accelerates downward.",
      ),
      part(
        "B",
        "Derive an expression for the magnitude of the acceleration of the block. Express your answer in terms of M, m and physical constants, as appropriate. Begin your derivation by applying Newton's second law.",
        [
          "Applies Newton's second law to the cart: F_T = Ma.",
          "Applies Newton's second law to the block: mg − F_T = ma.",
          "Correct final answer: a = mg ÷ (M + m).",
        ],
        "Cart: F_T = Ma.\nBlock: mg − F_T = ma.\nAdd them: mg = (M + m)a → a = mg/(M + m).",
      ),
      part(
        "C",
        "Derive an expression for the tension in the string, in terms of M, m and physical constants.",
        ["Correct expression consistent with Part B: F_T = Mmg ÷ (M + m)."],
        "F_T = Ma = Mmg/(M + m). This is less than mg, as it must be for the block to accelerate downward.",
      ),
      part(
        "D",
        "Taking downward as positive, sketch a graph of the block's velocity as a function of time from release until just before the cart reaches the pulley.",
        [
          "A straight line starting at the origin (released from rest).",
          "A constant positive slope (constant acceleration).",
        ],
        "A straight line from (0, 0) rising with constant slope a = mg/(M + m).",
      ),
      part(
        "E",
        "The block is replaced with one of mass 2m, and the experiment is repeated. (i) Indicate whether the new acceleration is greater than, less than, or equal to twice the original acceleration. (ii) Justify using your expression from Part B. (iii) Describe how your graph from Part D would change.",
        [
          "Claims the new acceleration is less than twice the original.",
          "Justifies with the expression: the numerator (pulling force) doubles but the denominator (total mass) also increases, from M + m to M + 2m.",
          "Graph: still a straight line through the origin, but with a steeper slope.",
          "Graph: the new slope is less than twice the original slope (consistent with the claim).",
        ],
        "(i) Less than twice.\n(ii) a = mg/(M + m) becomes 2mg/(M + 2m). The pulling force doubles, but there's also more mass to accelerate, so the acceleration grows by less than a factor of 2.\n(iii) The v-t graph is still a straight line from the origin, steeper than before, but not twice as steep.",
      ),
    ],
  },

  // ======================================================== Unit 2 — QQT
  {
    ...base,
    id: "p1-frq-u2-qqt",
    unitIds: ["unit-2"],
    type: "QQT",
    title: "Two blocks sliding down the same ramp",
    setup: [
      "Block 1 of mass m and Block 2 of mass 2m are made of the same material. Each is released from rest on the same ramp, inclined at angle θ above the horizontal, and slides down. The coefficient of kinetic friction between each block and the ramp is μₖ. Block 1 has acceleration a₁ and Block 2 has acceleration a₂.",
    ],
    parts: [
      part(
        "A",
        "Indicate whether a₂ is greater than, less than, or equal to a₁. Justify your answer using qualitative reasoning beyond referencing equations.",
        [
          "Indicates a₂ = a₁.",
          "Justification states that both the component of the gravitational force along the ramp and the friction force (which depends on the normal force) are twice as large for Block 2.",
          "Justification states that Block 2 also has twice the inertia (mass), so twice the net force on twice the mass gives the same acceleration.",
        ],
        "a₂ = a₁. Block 2's weight is twice as big, so the part of gravity pulling it down the ramp doubles. Its normal force also doubles, so friction doubles too. The net force is therefore twice as big, but Block 2 has twice the mass to accelerate, so its acceleration is the same.",
      ),
      part(
        "B",
        "Derive an expression for the acceleration of a block of mass m down the ramp. Express your answer in terms of θ, μₖ and physical constants, as appropriate. Begin your derivation by writing Newton's second law.",
        [
          "Writes Newton's second law along the ramp, including mg sin θ.",
          "Uses a normal force of mg cos θ, so friction is μₖmg cos θ.",
          "Correct final answer: a = g(sin θ − μₖ cos θ).",
        ],
        "Along the ramp: ma = mg sin θ − f_k.\nPerpendicular: F_N = mg cos θ, so f_k = μₖmg cos θ.\nma = mg sin θ − μₖmg cos θ → a = g(sin θ − μₖ cos θ).",
      ),
      part(
        "C",
        "Explain how your expression from Part B is consistent with your answer to Part A.",
        [
          "Attempts to use functional dependence to relate the acceleration to the mass (e.g. notes whether m appears in the expression).",
          "Correctly states that the mass cancels, so the acceleration doesn't depend on mass, which agrees with a₂ = a₁.",
        ],
        "The mass cancels out of a = g(sin θ − μₖ cos θ); the acceleration depends only on θ, μₖ and g. Both blocks are on the same ramp with the same μₖ, so they have the same acceleration, which matches Part A.",
      ),
    ],
  },

  // ======================================================== Unit 3 — LAB
  {
    ...base,
    id: "p1-frq-u3-lab",
    unitIds: ["unit-3", "unit-2"],
    type: "LAB",
    title: "A spring launcher",
    setup: [
      "Students have a vertical spring launcher that shoots a small ball straight up. They can compress the spring by different amounts before launching. They have a ball of known mass m, a meterstick and a video camera. They want to determine the spring constant k of the launcher's spring. Friction and air resistance are negligible.",
    ],
    parts: [
      part(
        "A",
        "Describe an experimental procedure the students could use to collect data that would allow them to determine k using a linear graph. Include the quantities they would measure and any steps to reduce experimental uncertainty.",
        [
          "Varies the compression x of the spring over several values (one independent variable) and measures each with the meterstick.",
          "Measures the maximum height h the ball rises above its launch position for each compression.",
          "Includes a valid step to reduce uncertainty, e.g. repeating trials and averaging h, or filming against the meterstick to read the peak height.",
        ],
        "1. Compress the spring by x (measured with the meterstick) and launch the ball.\n2. Film the flight next to a vertical meterstick and read the maximum height h above the launch point.\n3. Repeat 3 times for that x and average h.\n4. Do this for at least 5 different compressions.",
      ),
      part(
        "B",
        "Describe how the students could graph their data to get a straight line, and how they would use the graph to find k.",
        [
          "Graphs h versus x² (or an equivalent linearization, such as mgh versus x²).",
          "States how to get k from the slope, e.g. slope = k/(2mg), so k = 2mg × slope.",
        ],
        "Energy: ½kx² = mgh, so h = (k/2mg)x². Plot h on the vertical axis against x² on the horizontal. The slope is k/(2mg), so k = 2mg × slope.",
      ),
      part(
        "C",
        "In a related experiment, a different launcher with a known spring constant k = 250 N/m is used to find the unknown mass of a ball. The data are shown. (i) Plot a graph that can be used to find the ball's mass, label the axes with quantities and units, and draw a best-fit line. (ii) Use your graph to calculate the ball's mass.",
        [
          "Graph: axes labeled with quantities and units, with sensible scales (e.g. h in m versus x² in m²).",
          "Graph: data plotted correctly (x² values: 0.0004, 0.0009, 0.0016, 0.0025, 0.0036 m²).",
          "Graph: a single straight best-fit line that follows the trend of the data.",
          "Uses the slope of the best-fit line (not a single data point) with m = k ÷ (2g × slope).",
          "Mass between about 0.045 kg and 0.055 kg.",
        ],
        "x² (m²): 0.0004, 0.0009, 0.0016, 0.0025, 0.0036 against h (m): 0.10, 0.24, 0.40, 0.65, 0.91.\nBest-fit slope ≈ 255 m⁻¹.\nslope = k/(2mg) → m = k ÷ (2g × slope) = 250 ÷ (2 × 9.8 × 255) ≈ 0.050 kg.",
      ),
    ],
    table: {
      headers: ["Compression x (m)", "Max height h (m)"],
      rows: [
        ["0.020", "0.10"],
        ["0.030", "0.24"],
        ["0.040", "0.40"],
        ["0.050", "0.65"],
        ["0.060", "0.91"],
      ],
    },
  },

  // ======================================================== Unit 3 — TBR
  {
    ...base,
    id: "p1-frq-u3-tbr",
    unitIds: ["unit-3", "unit-2"],
    type: "TBR",
    title: "A block on a track with a rough finish",
    setup: [
      "A block of mass m is released from rest at height 3h on a track. The track has negligible friction until the block reaches a long, horizontal section at height h. On that horizontal section, the coefficient of kinetic friction is μₖ, and the block slides a distance d before stopping. Define gravitational potential energy as zero at height 0.",
    ],
    parts: [
      part(
        "A",
        "Describe energy bar charts for the block-Earth system (i) at the moment of release and (ii) just as the block reaches the horizontal section at height h. Use the energy at release, 3mgh, as 3 units.",
        [
          "At release: kinetic energy 0, gravitational potential energy 3 units (total 3 units).",
          "Arriving at height h: gravitational potential energy 1 unit and kinetic energy 2 units (total still 3 units).",
        ],
        "(i) K = 0, U_g = 3 units.\n(ii) U_g = 1 unit (it's at h, one-third of its starting height), K = 2 units. The total is unchanged because the track is frictionless up to this point.",
      ),
      part(
        "B",
        "Derive an expression for the block's speed when it reaches the horizontal section, in terms of h and physical constants. Begin with a fundamental principle.",
        [
          "Uses conservation of energy, e.g. mg(3h) = mgh + ½mv².",
          "Correct answer: v = √(4gh) = 2√(gh).",
        ],
        "mg(3h) = mg(h) + ½mv² → ½mv² = 2mgh → v = √(4gh) = 2√(gh).",
      ),
      part(
        "C",
        "Derive an expression for the stopping distance d in terms of h, μₖ and physical constants.",
        [
          "Uses the work done by friction, with friction = μₖmg (normal force mg on a level surface).",
          "Sets the energy removed by friction equal to the kinetic energy at the start of the rough section: μₖmgd = 2mgh.",
          "Correct answer: d = 2h/μₖ.",
        ],
        "On the level rough section, F_N = mg, so f_k = μₖmg.\nThe friction removes all the kinetic energy: μₖmg·d = ½mv² = 2mgh.\nd = 2h/μₖ.",
      ),
      part(
        "D",
        "Sketch a graph of the block's kinetic energy as a function of distance traveled along the rough section, from where the rough section starts until the block stops.",
        [
          "A straight line with constant negative slope.",
          "Starts at 2mgh and reaches zero at d = 2h/μₖ.",
        ],
        "A straight line from K = 2mgh at distance 0 down to K = 0 at distance 2h/μₖ. The slope is −μₖmg, the friction force.",
      ),
      part(
        "E",
        "The block is now released from height 5h instead. Predict the new stopping distance compared with d, and justify your prediction using your answers to Parts C and D.",
        [
          "Predicts the new stopping distance is 2d (4h/μₖ).",
          "Justifies that the kinetic energy at the start of the rough section doubles, from 2mgh to 4mgh.",
          "Connects to the graph or derivation: friction removes energy at a constant rate per meter (constant slope), so twice the energy takes twice the distance.",
        ],
        "The block arrives at height h with K = mg(5h) − mgh = 4mgh, twice as much as before. Friction removes μₖmg of energy per meter no matter how fast the block goes (the K-versus-distance graph has the same constant slope), so it now takes twice as far to stop: 4h/μₖ = 2d.",
      ),
    ],
  },

  // ======================================================== Unit 4 — QQT
  {
    ...base,
    id: "p1-frq-u4-qqt",
    unitIds: ["unit-4"],
    type: "QQT",
    title: "Sticky vs. bouncy collisions",
    setup: [
      "Cart A of mass m moves with speed v₀ toward identical Cart B, which is at rest, on a level track with negligible friction.",
      "Scenario 1: Velcro on the carts makes them stick together after the collision.",
      "Scenario 2: The Velcro is replaced with magnets, and the collision is elastic. After the collision, Cart A is at rest.",
    ],
    parts: [
      part(
        "A",
        "Indicate whether the impulse exerted on Cart B is greater in Scenario 1, greater in Scenario 2, or the same in both. Justify your answer using qualitative reasoning beyond referencing equations.",
        [
          "Indicates the impulse on Cart B is greater in Scenario 2.",
          "States that the impulse on Cart B equals Cart B's change in momentum.",
          "States that Cart B ends up moving faster in Scenario 2, because in Scenario 1 the momentum is shared by both carts moving together.",
        ],
        "Greater in Scenario 2. The impulse on Cart B equals its change in momentum, and B starts at rest in both cases. In Scenario 1 the two carts move off together, sharing the momentum, so B moves slowly. In Scenario 2, A stops and B carries all the momentum, so B ends up faster and its momentum changes more.",
      ),
      part(
        "B",
        "Derive expressions for the magnitude of the impulse exerted on Cart B in each scenario, in terms of m and v₀. Begin with a fundamental principle.",
        [
          "Uses conservation of momentum in Scenario 1: mv₀ = 2mv, so v = v₀/2.",
          "Impulse in Scenario 1: J₁ = mv₀/2.",
          "Impulse in Scenario 2: J₂ = mv₀ (B leaves with speed v₀).",
        ],
        "Scenario 1: mv₀ = (2m)v_f → v_f = v₀/2. J₁ = Δp_B = m(v₀/2) − 0 = mv₀/2.\nScenario 2: momentum conservation with A at rest afterward: mv₀ = m·v_B → v_B = v₀. J₂ = mv₀.",
      ),
      part(
        "C",
        "Explain how your expressions from Part B are consistent with your claim in Part A.",
        [
          "Attempts to compare the two expressions (e.g. writes a ratio or says which is larger).",
          "Correctly shows J₂ = 2J₁, so the impulse is greater in Scenario 2, matching Part A.",
        ],
        "J₂ = mv₀ and J₁ = mv₀/2, so J₂ = 2J₁. The impulse on B is twice as large in Scenario 2, which agrees with the claim in Part A.",
      ),
    ],
  },

  // ======================================================== Unit 4 — MR
  {
    ...base,
    id: "p1-frq-u4-mr",
    unitIds: ["unit-4", "unit-3"],
    type: "MR",
    title: "A ballistic pendulum",
    setup: [
      "A projectile of mass m moving horizontally with speed v strikes and embeds itself in a wooden block of mass M that hangs at rest from light strings. The block and projectile then swing upward together, rising a maximum height h above the block's starting position. Air resistance is negligible.",
    ],
    parts: [
      part(
        "A",
        "(i) Derive an expression for the speed V of the block-projectile system just after the collision, in terms of m, M and v. (ii) Derive an expression for h in terms of m, M, v and physical constants. Begin each derivation with a fundamental principle.",
        [
          "Uses conservation of momentum for the collision: mv = (m + M)V.",
          "Correct V = mv ÷ (m + M).",
          "Uses conservation of mechanical energy for the swing: ½(m + M)V² = (m + M)gh.",
          "Correct h = m²v² ÷ [2g(m + M)²].",
        ],
        "(i) Collision: mv = (m + M)V → V = mv/(m + M).\n(ii) Swing: ½(m + M)V² = (m + M)gh → h = V²/2g = m²v²/[2g(m + M)²].",
      ),
      part(
        "B",
        "In one trial, m = 0.010 kg, M = 1.99 kg and h = 0.050 m. Calculate the projectile's initial speed v.",
        ["Correct V = √(2gh) ≈ 0.99 m/s.", "Correct v ≈ 200 m/s, with units."],
        "V = √(2 × 9.8 × 0.050) = √0.98 ≈ 0.99 m/s.\nv = V(m + M)/m = 0.99 × (2.00 ÷ 0.010) ≈ 198 ≈ 200 m/s.",
      ),
      part(
        "C",
        "Calculate the kinetic energy of the system just before and just after the collision.",
        [
          "Kinetic energy before ≈ 196 J (about 200 J).",
          "Kinetic energy after ≈ 0.98 J (about 1 J), showing over 99% was lost.",
        ],
        "Before: ½(0.010)(198)² ≈ 196 J.\nAfter: ½(2.00)(0.99)² ≈ 0.98 J. About 99.5% of the kinetic energy became internal energy (heat, deformation of the wood).",
      ),
      part(
        "D",
        "A student says: “Momentum is conserved in the collision, so kinetic energy is too. I can skip the momentum step and just use ½mv² = (m + M)gh.” Explain what is wrong with the student's reasoning.",
        [
          "States the collision is (perfectly) inelastic, so kinetic energy is converted to internal energy and is not conserved, even though momentum is.",
          "Explains momentum is conserved because external forces are negligible during the brief collision, and notes the student's equation would give a much too small value for v.",
        ],
        "Momentum and kinetic energy are separate conservation laws. During the short collision there's no significant external horizontal force, so momentum is conserved. But the projectile tears into the wood, so most of the kinetic energy becomes internal energy; the collision is perfectly inelastic. Using ½mv² = (m + M)gh assumes all of that energy survives, which would make v come out about 14 times too small.",
      ),
    ],
  },

  // ======================================================== Unit 5 — LAB
  {
    ...base,
    id: "p1-frq-u5-lab",
    unitIds: ["unit-5"],
    type: "LAB",
    title: "Measuring a wheel's rotational inertia",
    setup: [
      "Students want to determine the rotational inertia I of a wheel that turns on a low-friction axle. A light string is wrapped around the wheel's hub, which has radius r = 0.050 m. The free end of the string hangs straight down, and different blocks can be hung from it. The students have a set of blocks, a digital scale, a meterstick and a stopwatch.",
    ],
    parts: [
      part(
        "A",
        "Describe an experimental procedure to collect data that would let the students determine I using a linear graph. Include the quantities measured and a step to reduce experimental uncertainty.",
        [
          "Varies the hanging mass m over several values (measured with the scale).",
          "Determines the block's acceleration for each mass, e.g. by timing a fall of measured distance D from rest and using a = 2D/t².",
          "Includes a valid step to reduce uncertainty, such as repeating timing trials and averaging, or using a long fall distance.",
        ],
        "1. Hang a block of mass m (weighed on the scale), hold it at rest, and measure a fall distance D = 1.0 m with the meterstick.\n2. Release and time the fall with the stopwatch. Repeat 3 times and average t.\n3. a = 2D/t².\n4. Repeat for at least 5 different masses.",
      ),
      part(
        "B",
        "Describe how the students could graph their data to get a straight line whose slope gives I.",
        [
          "Graphs a quantity that is linear in a, such as m(g − a) versus a (or equivalent).",
          "States the relation to I: the slope equals I/r², so I = slope × r².",
        ],
        "Block: mg − T = ma. Wheel: Tr = Iα = I(a/r) → T = Ia/r². Combine: m(g − a) = (I/r²)a. Graph m(g − a) on the vertical axis versus a on the horizontal; the slope is I/r², so I = slope × r².",
      ),
      part(
        "C",
        "The students' data are shown in the table. (i) Calculate the quantity needed for your graph, plot the graph with labeled axes and units, and draw a best-fit line. (ii) Use the slope to find I.",
        [
          "Correctly calculates m(g − a) for the data (≈ 0.478, 0.934, 1.37, 1.78, 2.18 N).",
          "Axes labeled with quantities and units, with sensible scales.",
          "Data plotted correctly with a single straight best-fit line.",
          "Slope of the best-fit line ≈ 2.0 kg (accept 1.9–2.1 kg).",
          "I = slope × r² ≈ 0.0050 kg·m² (accept 0.0047–0.0053 kg·m²).",
        ],
        "m(g − a): 0.050(9.8 − 0.24) = 0.478 N; 0.10(9.34) = 0.934 N; 0.15(9.11) = 1.37 N; 0.20(8.91) = 1.78 N; 0.25(8.70) = 2.18 N.\nPlotted against a (m/s²): 0.24, 0.46, 0.69, 0.89, 1.10 → slope ≈ 2.0 kg.\nI = 2.0 × (0.050)² = 0.0050 kg·m².",
      ),
    ],
    table: {
      headers: ["Hanging mass m (kg)", "Acceleration a (m/s²)"],
      rows: [
        ["0.050", "0.24"],
        ["0.10", "0.46"],
        ["0.15", "0.69"],
        ["0.20", "0.89"],
        ["0.25", "1.10"],
      ],
    },
  },

  // ======================================================== Unit 5 — QQT
  {
    ...base,
    id: "p1-frq-u5-qqt",
    unitIds: ["unit-5"],
    type: "QQT",
    title: "A painter on a plank",
    setup: [
      "A uniform plank of mass M and length L rests horizontally on two supports. Support 1 is at the plank's left end. Support 2 is a distance 3L/4 from the left end, so part of the plank hangs past it. A painter of mass m starts at the left end and walks slowly to the right, toward Support 2. The plank stays at rest.",
    ],
    parts: [
      part(
        "A",
        "As the painter walks from the left end toward Support 2, indicate whether the force exerted on the plank by Support 1 increases, decreases or stays the same. Justify your answer using qualitative reasoning beyond referencing equations.",
        [
          "Indicates the force from Support 1 decreases.",
          "Justifies using torques about Support 2: the painter's lever arm about Support 2 shrinks, so Support 1 needs to exert less torque (and so less force) to balance.",
          "Notes the total upward force still equals the total weight, so Support 2's force increases as Support 1's decreases.",
        ],
        "It decreases. Think of torques about Support 2. The plank's weight and the painter's weight both try to rotate the plank one way about Support 2, and Support 1 balances them. As the painter walks toward Support 2, their lever arm about it gets shorter, so their torque shrinks and Support 1 needs to push less. The supports together must still hold up M + m, so Support 2 takes over the difference.",
      ),
      part(
        "B",
        "Derive an expression for the force F₁ exerted by Support 1 when the painter is a distance x from the left end. Express your answer in terms of M, m, L, x and physical constants, as appropriate.",
        [
          "Applies Στ = 0 about a chosen point (e.g. Support 2).",
          "Correct torques of the plank's weight (lever arm L/4 about Support 2) and the painter's weight (lever arm 3L/4 − x).",
          "Correct expression: F₁ = Mg/3 + mg(3L − 4x)/(3L) (or equivalent).",
        ],
        "Torques about Support 2 (at 3L/4):\nF₁(3L/4) = Mg(3L/4 − L/2) + mg(3L/4 − x)\nF₁(3L/4) = Mg(L/4) + mg(3L/4 − x)\nF₁ = Mg/3 + mg(1 − 4x/3L) = Mg/3 + mg(3L − 4x)/(3L).",
      ),
      part(
        "C",
        "Explain how your expression from Part B is consistent with your claim in Part A.",
        [
          "Attempts to use functional dependence to relate F₁ to x.",
          "Correctly states F₁ decreases linearly as x increases (the x term is subtracted), consistent with Part A.",
        ],
        "In F₁ = Mg/3 + mg − (4mg/3L)x, x appears in a term that's subtracted, so as the painter walks right (x increases), F₁ gets smaller at a steady rate, which matches the claim in Part A. (If F₁ ever reached zero, the plank would start to tip.)",
      ),
    ],
  },

  // ======================================================== Unit 6 — QQT
  {
    ...base,
    id: "p1-frq-u6-qqt",
    unitIds: ["unit-6", "unit-5"],
    type: "QQT",
    title: "The rolling race",
    setup: [
      "A solid sphere and a thin hoop have the same mass M and radius R. They are released from rest at the same height H on an incline and roll down without slipping. The rotational inertia of the sphere is (2/5)MR² and that of the hoop is MR².",
    ],
    parts: [
      part(
        "A",
        "Indicate which object reaches the bottom first, or whether they arrive together. Justify your answer using qualitative reasoning beyond referencing equations.",
        [
          "Indicates the sphere reaches the bottom first.",
          "States that the hoop has more rotational inertia, because its mass is farther from the axis.",
          "Explains that both have the same energy available, and the hoop needs more of it to spin, leaving less for forward motion, so it is slower at every height.",
        ],
        "The sphere wins. Both lose the same gravitational potential energy, MgH. The hoop's mass is all at the rim, so it has more rotational inertia and needs more energy to spin at a given speed. That leaves less energy for moving forward, so at every point on the incline the hoop is slower and falls behind.",
      ),
      part(
        "B",
        "For a round object with rotational inertia I = βMR² rolling without slipping, derive an expression for its speed at the bottom of the incline. Express your answer in terms of β, H and physical constants. Begin with a fundamental principle.",
        [
          "Uses conservation of energy including both translational and rotational kinetic energy.",
          "Uses the no-slip condition v = Rω.",
          "Correct answer: v = √(2gH ÷ (1 + β)).",
        ],
        "MgH = ½Mv² + ½(βMR²)ω², with ω = v/R:\nMgH = ½Mv² + ½βMv² = ½Mv²(1 + β)\nv = √(2gH/(1 + β)).",
      ),
      part(
        "C",
        "Explain how your expression from Part B is consistent with your claim in Part A.",
        [
          "Attempts to use functional dependence: v decreases as β increases (β is in the denominator).",
          "Correctly applies it: the hoop (β = 1) has a smaller final speed than the sphere (β = 2/5), consistent with the sphere arriving first.",
        ],
        "β is in the denominator, so a larger β means a smaller speed. Sphere: v = √(2gH/1.4) = √(10gH/7). Hoop: v = √(gH), which is smaller. The hoop is slower, so the sphere gets to the bottom first, matching Part A. M and R cancel, so only the shape matters.",
      ),
    ],
  },

  // ======================================================== Unit 6 — MR
  {
    ...base,
    id: "p1-frq-u6-mr",
    unitIds: ["unit-6"],
    type: "MR",
    title: "Dropping a disk onto a spinning disk",
    setup: [
      "A uniform disk of rotational inertia I spins freely on a frictionless vertical axle with angular speed ω₀. A second, identical disk, not rotating, is dropped onto it along the same axle. Friction between the disks makes them slip briefly and then rotate together.",
    ],
    parts: [
      part(
        "A",
        "(i) Derive an expression for the final angular speed of the two disks. (ii) Derive an expression for the fraction of the original kinetic energy that remains. Begin with a fundamental principle.",
        [
          "Uses conservation of angular momentum: Iω₀ = (2I)ω_f.",
          "Correct ω_f = ω₀/2.",
          "Correct final kinetic energy: ½(2I)(ω₀/2)² = ¼Iω₀².",
          "Correct fraction remaining: 1/2.",
        ],
        "(i) Iω₀ = (I + I)ω_f → ω_f = ω₀/2.\n(ii) K_i = ½Iω₀². K_f = ½(2I)(ω₀/2)² = ¼Iω₀². K_f/K_i = 1/2.",
      ),
      part(
        "B",
        "Sketch a graph of the angular speed of the bottom disk as a function of time, from before the top disk is dropped until well after they rotate together.",
        [
          "Constant at ω₀ before the top disk lands.",
          "Decreases during the short slipping interval.",
          "Constant at ω₀/2 after the disks rotate together.",
        ],
        "A horizontal line at ω₀, then a short downward slope while the disks slip, then a horizontal line at ω₀/2.",
      ),
      part(
        "C",
        "Each disk has mass 2.0 kg and radius 0.10 m (I = ½MR²), and ω₀ = 20 rad/s. Calculate how much mechanical energy is converted to internal energy.",
        [
          "Correct I = 0.010 kg·m² and K_i = 2.0 J.",
          "Energy converted ≈ 1.0 J.",
        ],
        "I = ½(2.0)(0.10)² = 0.010 kg·m².\nK_i = ½(0.010)(20)² = 2.0 J. Half remains, so 1.0 J becomes internal energy.",
      ),
      part(
        "D",
        "Explain why the angular momentum of the two-disk system is conserved even though its kinetic energy is not.",
        [
          "States that the friction torques between the disks are internal (equal and opposite), so there is no net external torque, while kinetic friction during slipping converts mechanical energy into internal energy.",
        ],
        "The disks exert equal and opposite friction torques on each other, which are internal to the system, and the axle is frictionless, so no external torque acts and L is conserved. But while they slip, kinetic friction turns mechanical energy into heat, so K drops.",
      ),
    ],
  },

  // ======================================================== Unit 7 — LAB
  {
    ...base,
    id: "p1-frq-u7-lab",
    unitIds: ["unit-7"],
    type: "LAB",
    title: "Finding g with a pendulum",
    setup: [
      "Students want to measure the gravitational field strength g. They have a small metal bob, string, a stand, a meterstick and a stopwatch.",
    ],
    parts: [
      part(
        "A",
        "Describe an experimental procedure the students could use to determine g using a linear graph. Include the quantities they would measure and steps to reduce experimental uncertainty.",
        [
          "Varies the pendulum length L over several values, measuring L from the pivot to the center of the bob.",
          "Measures the period T for each length using small release angles (about 15° or less).",
          "Reduces uncertainty by timing many oscillations (e.g. 10) and dividing, and/or repeating and averaging.",
        ],
        "1. Make a pendulum and measure L from the pivot to the center of the bob.\n2. Pull it to a small angle (under 15°) and release.\n3. Time 10 full swings and divide by 10 to get T. Repeat 3 times and average.\n4. Repeat for at least 5 lengths.",
      ),
      part(
        "B",
        "Describe how to graph the data to get a straight line and how to find g from it.",
        [
          "Graphs T² versus L.",
          "States that slope = 4π²/g, so g = 4π² ÷ slope.",
        ],
        "T = 2π√(L/g) → T² = (4π²/g)L. Plot T² versus L. It's a straight line through the origin with slope 4π²/g, so g = 4π²/slope.",
      ),
      part(
        "C",
        "In a related experiment, students hang different masses m from one spring and measure the period T of vertical oscillations to find the spring constant k. Their data are shown. (i) Plot a graph that can be used to find k, with labeled axes, units and a best-fit line. (ii) Use the graph to calculate k.",
        [
          "Correctly calculates T² for the data (≈ 0.20, 0.40, 0.59, 0.77, 1.00 s²).",
          "Axes labeled T² (s²) versus m (kg), with sensible scales.",
          "Data plotted correctly with a single straight best-fit line.",
          "Slope of the best-fit line ≈ 2.0 s²/kg (accept 1.9–2.1).",
          "k = 4π² ÷ slope ≈ 20 N/m (accept 19–21 N/m).",
        ],
        "T² (s²): 0.20, 0.40, 0.59, 0.77, 1.00 against m: 0.10, 0.20, 0.30, 0.40, 0.50 kg.\nSlope ≈ 2.0 s²/kg. Since T² = (4π²/k)m, k = 4π² ÷ 2.0 ≈ 20 N/m.",
      ),
    ],
    table: {
      headers: ["Mass m (kg)", "Period T (s)"],
      rows: [
        ["0.10", "0.45"],
        ["0.20", "0.63"],
        ["0.30", "0.77"],
        ["0.40", "0.88"],
        ["0.50", "1.00"],
      ],
    },
  },

  // ======================================================== Unit 7 — QQT
  {
    ...base,
    id: "p1-frq-u7-qqt",
    unitIds: ["unit-7", "unit-2"],
    type: "QQT",
    title: "One spring or two?",
    setup: [
      "In Scenario 1, a block of mass m hangs from one ideal spring of spring constant k and oscillates vertically with frequency f₁. In Scenario 2, the same block hangs from two identical springs, each of spring constant k, attached side by side, and oscillates with frequency f₂.",
    ],
    parts: [
      part(
        "A",
        "Indicate whether f₂ is greater than, less than, or equal to f₁. Justify your answer using qualitative reasoning beyond referencing equations.",
        [
          "Indicates f₂ > f₁.",
          "States that two springs side by side exert twice the restoring force for the same displacement (the system is stiffer).",
          "Explains that with the same mass, a bigger restoring force gives a bigger acceleration at every position, so each cycle takes less time.",
        ],
        "f₂ > f₁. With two springs side by side, both stretch the same amount, so at any displacement the block feels twice the restoring force. The block's mass hasn't changed, so its acceleration is twice as large at every position. It gets back and forth faster, so it oscillates more often.",
      ),
      part(
        "B",
        "Derive an expression for f₂ in terms of k, m and physical constants.",
        [
          "Shows the effective spring constant is 2k (forces add: F = kx + kx).",
          "Uses T = 2π√(m/k_eff) (or the equivalent for frequency).",
          "Correct answer: f₂ = (1/2π)√(2k/m).",
        ],
        "Both springs stretch x, so F = kx + kx = 2kx: k_eff = 2k.\nT₂ = 2π√(m/2k), so f₂ = 1/T₂ = (1/2π)√(2k/m).",
      ),
      part(
        "C",
        "Explain how your expression from Part B is consistent with your answer to Part A.",
        [
          "Attempts to use functional dependence: frequency is proportional to √k_eff.",
          "Correctly concludes f₂ = √2 f₁, which is greater than f₁, consistent with Part A.",
        ],
        "f₁ = (1/2π)√(k/m). f₂ has 2k in place of k, so f₂ = √2 f₁ ≈ 1.4f₁. A stiffer system means a higher frequency, matching Part A.",
      ),
    ],
  },

  // ======================================================== Unit 8 — MR
  {
    ...base,
    id: "p1-frq-u8-mr",
    unitIds: ["unit-8", "unit-2"],
    type: "MR",
    title: "Weighing a rock underwater",
    setup: [
      "A rock hangs from a spring scale. In air, the scale reads W_a. The rock is then lowered until it is completely underwater in fresh water (density ρ_w), not touching the bottom, and the scale reads W_w. The rock is at rest in both cases.",
    ],
    parts: [
      part(
        "A",
        "Draw a free-body diagram of the rock while it is underwater and at rest. Label each force.",
        [
          "Shows the gravitational force (down), the tension from the scale (up) and the buoyant force (up), and no other forces.",
          "The two upward arrows together are about as long as the downward arrow (equilibrium).",
        ],
        "F_g (Earth on rock) down; F_T (string on rock) up; F_b (water on rock) up. F_T + F_b = F_g.",
      ),
      part(
        "B",
        "Derive an expression for the density of the rock in terms of W_a, W_w and ρ_w. Begin with a fundamental principle.",
        [
          "Uses equilibrium to find the buoyant force: F_b = W_a − W_w.",
          "Uses Archimedes' principle to find the volume: V = (W_a − W_w) ÷ (ρ_w g).",
          "Correct density: ρ_rock = ρ_w W_a ÷ (W_a − W_w).",
        ],
        "Underwater: W_w + F_b = W_a → F_b = W_a − W_w.\nF_b = ρ_w V g → V = (W_a − W_w)/(ρ_w g).\nρ_rock = m/V = (W_a/g) ÷ [(W_a − W_w)/(ρ_w g)] = ρ_w W_a/(W_a − W_w).",
      ),
      part(
        "C",
        "In air the scale reads 12.0 N; underwater it reads 7.5 N. Calculate the rock's density.",
        [
          "Correct buoyant force: 4.5 N.",
          "Density ≈ 2.7 × 10³ kg/m³, with units.",
        ],
        "F_b = 12.0 − 7.5 = 4.5 N.\nρ = 1000 × 12.0 ÷ 4.5 ≈ 2700 kg/m³ (about the density of granite).",
      ),
      part(
        "D",
        "The rock is lowered deeper, still fully underwater and not touching the bottom. Does the scale reading change? Justify your answer.",
        [
          "Claims the reading does not change.",
          "Justifies that the buoyant force depends only on the displaced volume and the fluid's density, not on depth.",
          "Explains why: the pressure at the top and the bottom of the rock both increase by the same amount with depth, so the difference (which gives the buoyant force) stays the same, since water is incompressible.",
        ],
        "No. F_b = ρ_w V g doesn't include depth. Deeper down, the water pushes harder on both the top and the bottom of the rock, but both pressures rise by the same ρgΔh, so the difference between them, which is what pushes the rock up, doesn't change. Water is essentially incompressible, so ρ_w is the same too.",
      ),
    ],
  },

  // ======================================================== Unit 8 — TBR
  {
    ...base,
    id: "p1-frq-u8-tbr",
    unitIds: ["unit-8", "unit-1"],
    type: "TBR",
    title: "Where does the water land?",
    setup: [
      "A large open tank on the floor is filled with water to a height H above the floor. A small hole is made in the side of the tank at a height y above the floor, and water squirts out horizontally. The tank is large enough that the water level drops very slowly. Treat water as an ideal fluid and ignore air resistance.",
    ],
    parts: [
      part(
        "A",
        "Sketch a graph of the absolute pressure in the water as a function of depth below the surface, from the surface to the floor.",
        [
          "Starts at atmospheric pressure (not zero) at the surface.",
          "A straight line increasing with depth (slope ρg).",
        ],
        "A straight line starting at P_atm at depth 0 and rising steadily with depth, with slope ρg.",
      ),
      part(
        "B",
        "Derive an expression for the speed of the water as it leaves the hole, in terms of H, y and physical constants. Begin with a fundamental principle.",
        [
          "Applies Bernoulli's equation between the water surface and the hole.",
          "Uses atmospheric pressure at both points and a negligible speed at the surface.",
          "Correct answer: v = √(2g(H − y)).",
        ],
        "Bernoulli: P_atm + ρgH + 0 = P_atm + ρgy + ½ρv².\nThe pressures cancel: ½v² = g(H − y) → v = √(2g(H − y)).",
      ),
      part(
        "C",
        "Derive an expression for the horizontal distance x from the tank where the water lands, in terms of H and y.",
        ["Finds the fall time t = √(2y/g).", "Correct x = 2√(y(H − y))."],
        "Fall time: y = ½gt² → t = √(2y/g).\nx = vt = √(2g(H − y)) · √(2y/g) = 2√(y(H − y)).",
      ),
      part(
        "D",
        "Sketch a graph of the landing distance x as a function of the hole height y, for y from 0 to H.",
        [
          "x is zero at both y = 0 and y = H.",
          "A curve symmetric about y = H/2, with its maximum x = H at y = H/2.",
        ],
        "An arch: zero at y = 0, rising to a maximum of x = H at y = H/2, and back to zero at y = H.",
      ),
      part(
        "E",
        "A student says: “A hole near the bottom of the tank squirts water the farthest, because the water comes out fastest there.” Evaluate the claim using your work from Parts C and D.",
        [
          "States that the claim is incorrect: the farthest distance is from a hole at half the height, y = H/2.",
          "Explains that near the bottom the exit speed is largest, but the water has almost no height to fall, so it's in the air for almost no time.",
          "Connects to the derivation or graph: x = 2√(y(H − y)) goes to zero as y → 0.",
        ],
        "The student is half right: the speed is highest near the bottom. But a jet from near the floor only has a tiny height to fall, so it lands almost at once. Distance depends on speed × time, and x = 2√(y(H − y)) shrinks to zero as y → 0. The best balance of speed and fall time is at y = H/2, where x = H.",
      ),
    ],
  },
];
