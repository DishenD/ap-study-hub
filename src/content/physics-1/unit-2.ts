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

// AP Physics 1, Unit 2 — Force and Translational Dynamics (18–23% of the exam).
// Topic numbers and titles follow the AP Physics 1 CED. Notes are original.

const unitResources = [
  physicsClassroom(
    "newtlaws",
    "Newton's Laws",
    "Lessons 1–4 cover inertia, forces, free-body diagrams and net force.",
  ),
  textbook(
    "Chapter 4 is Newton's laws, Chapter 5 is friction and springs, Chapter 6 is circular motion and gravitation.",
  ),
  ced,
];

export const unit2Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 2.1
  {
    id: "2-1",
    code: "2.1",
    title: "Systems and Center of Mass",
    summary:
      "You choose what counts as “the system.” Its center of mass moves as if all the mass were at one point and only outside forces acted on it.",
    notes: [
      h("Choosing a system"),
      analogy(
        "Think of drawing a dotted line around whatever you want to study: one block, two blocks tied together, or a block plus Earth. Everything inside is the system; everything outside is the environment. Forces that cross the line are external. Forces between things inside the line are internal.",
      ),
      p(
        "Internal forces come in Newton's third-law pairs that cancel inside the system, so they can't change how the system as a whole moves. Only external forces can.",
      ),
      list(
        "Two blocks pushed together: if the system is both blocks, the push between them is internal.",
        "If the system is just one block, that same push is external.",
        "Pick the system that makes the unknown you want either appear (to solve for it) or disappear (to skip it).",
      ),
      h("Center of mass"),
      p(
        "The center of mass is the average position of the mass. For objects along a line:",
      ),
      eq("x_cm = (m₁x₁ + m₂x₂ + …) ÷ (m₁ + m₂ + …)", "Center of mass"),
      p(
        "It sits closer to the heavier object. For a uniform, symmetric object (a meterstick, a ball), it's at the geometric center.",
      ),
      eq("a_cm = ΣF_external ÷ m_total", "The system moves like one particle"),
      mistake(
        "The center of mass doesn't have to be inside the object. A ring's center of mass is in the empty middle.",
      ),
      mistake(
        "When the pieces of a system push on each other (an explosion, two skaters pushing apart), the center of mass keeps doing exactly what it was doing. Internal forces can't move it.",
      ),
    ],
    definitions: [
      {
        term: "System",
        meaning: "The object or group of objects you choose to analyze.",
      },
      {
        term: "Internal force",
        meaning: "A force between two objects that are both inside the system.",
      },
      {
        term: "External force",
        meaning: "A force exerted on the system by something outside it.",
      },
      {
        term: "Center of mass",
        meaning:
          "The mass-weighted average position of a system; it moves as if all the mass were there.",
      },
    ],
    videos: [
      vid(
        "2uszSnvzBEU",
        "Center of Mass Physics Problems — Basic Introduction",
        OCT,
      ),
      vid(
        "1IiRaTd27QI",
        "AP Physics 1, Unit 2: Center of Mass — Concepts and Problems",
        BETH,
      ),
      vid(
        "CjO1QEv6ws8",
        "AP Physics 1 — Unit 2 — Lesson 7 — Systems of Objects",
        TSAO,
      ),
      vid(
        "NKW0s_pE5ug",
        "AP Physics 1 — Unit 2 — Lesson 19 — Center of Mass",
        TSAO,
      ),
    ],
    resources: [
      phet(
        "balancing-act",
        "Balancing Act",
        "Place masses on a plank and see where the balance point is.",
      ),
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 2.2
  {
    id: "2-2",
    code: "2.2",
    title: "Forces and Free-Body Diagrams",
    summary:
      "A force is a push or pull from an interaction between two objects. A free-body diagram shows every force on one object, and it's the first step of almost every problem.",
    notes: [
      h("What a force is"),
      analogy(
        "Every force is a two-way handshake between two objects. If you can't name the other object (“the table pushes up on the book”), it isn't a real force. “Force of motion” and “force of the throw after it leaves your hand” don't exist.",
      ),
      list(
        "Contact forces: normal force (surfaces push perpendicular), friction (along surfaces), tension (ropes pull), spring force, applied pushes.",
        "Field forces (act at a distance): gravitational force (weight). In AP Physics 1 that's the only one.",
      ),
      h("Drawing a free-body diagram"),
      list(
        "Draw the object as a dot or box.",
        "Draw one arrow for each force, starting on the object and pointing in the force's direction.",
        "Label each arrow with what exerts it and on what, like F_g (Earth on block) or F_N (table on block).",
        "Make relative lengths sensible: if the object isn't accelerating vertically, the up and down arrows should match.",
        "Don't draw components or the net force as extra arrows. If you need components, draw them dashed on a separate sketch.",
      ),
      eq("F_g = mg", "Weight near Earth's surface (g = 9.8 m/s²)"),
      eq("F_net = ΣF (vector sum)", "Net force"),
      mistake(
        "The normal force is not always equal to mg. It equals whatever it must to stop the object sinking into the surface. On a ramp, in an elevator, or with someone pushing down, it's different.",
      ),
      mistake(
        "Velocity is not a force. A ball flying upward after you throw it has only gravity (and maybe air resistance) on it. There's no upward force.",
      ),
    ],
    definitions: [
      {
        term: "Force",
        meaning:
          "A push or pull from an interaction between two objects. A vector, measured in newtons (N).",
      },
      {
        term: "Free-body diagram",
        meaning:
          "A sketch showing every force exerted on one object, as labeled arrows.",
      },
      {
        term: "Normal force",
        meaning:
          "The perpendicular push a surface exerts on an object touching it.",
      },
      {
        term: "Tension",
        meaning: "The pull a rope, string or cable exerts along its length.",
      },
      {
        term: "Net force",
        meaning: "The vector sum of all forces on an object.",
      },
    ],
    videos: [
      vid(
        "52R61aSWHg0",
        "Free Body Diagrams — Tension, Friction, Inclined Planes, & Net Force",
        OCT,
      ),
      vid(
        "wAygj3fIOcc",
        "Force Formulas — Static Friction, Kinetic Friction, Normal Force, Tension Force",
        OCT,
      ),
      vid(
        "xnRFG4h-jJw",
        "AP Physics 1, Unit 2: Free Body Diagrams (Force Diagrams)",
        BETH,
      ),
      vid("gf1O7nkSK4o", "AP Physics 1, Unit 2: Types of Forces", BETH),
      vid(
        "6zqLji7ngAw",
        "AP Physics 1 — Unit 2 — Lesson 1 — Intro to Forces",
        TSAO,
      ),
    ],
    resources: [
      phet(
        "forces-and-motion-basics",
        "Forces and Motion: Basics",
        "Push carts and pull ropes; watch the net force and motion.",
      ),
      physicsClassroom(
        "newtlaws",
        "Drawing Free-Body Diagrams",
        "Lesson 2 has practice with answers.",
      ),
      ...unitResources.slice(1),
    ],
  },

  // ------------------------------------------------------------------ 2.3
  {
    id: "2-3",
    code: "2.3",
    title: "Newton's Third Law",
    summary:
      "If A pushes on B, B pushes back on A with a force of the same size in the opposite direction. Always, with no exceptions.",
    notes: [
      h("The law"),
      eq("F_A on B = −F_B on A", "Newton's third law"),
      analogy(
        "Push on a wall and the wall pushes back on your hand just as hard. That's why your hand feels it. When a bug hits a truck's windshield, the bug and the truck feel forces of exactly the same size; the bug just has far less mass, so the same force wrecks it.",
      ),
      h("How to spot a third-law pair"),
      list(
        "The two forces act on different objects (A on B, and B on A).",
        "They are the same type of force (both normal, both gravitational, both friction…).",
        "They are equal in size and opposite in direction, at every instant, even during collisions and while accelerating.",
      ),
      p(
        "Because the pair acts on different objects, the two forces never cancel each other. They show up on different free-body diagrams.",
      ),
      mistake(
        "A book's weight and the table's normal force on it are NOT a third-law pair. Both act on the book. The partner of the book's weight is the book pulling Earth up. The partner of the normal force is the book pushing down on the table.",
      ),
      mistake(
        "“The heavier car exerts more force in a crash” is wrong. The forces are equal. The lighter car has the bigger acceleration (a = F/m).",
      ),
    ],
    definitions: [
      {
        term: "Interaction",
        meaning:
          "Two objects exerting forces on each other. Every force is half of one.",
      },
      {
        term: "Third-law pair",
        meaning:
          "The two forces of one interaction: equal size, opposite direction, same type, on different objects.",
      },
    ],
    videos: [
      vid(
        "TxhESW6YtOg",
        "Newton's Third Law of Motion — Action and Reaction Forces",
        OCT,
      ),
      vid(
        "hTSzF4TVmfM",
        "Contact Force Between Blocks With Kinetic Friction — Physics Problems",
        OCT,
      ),
      vid(
        "WOFuXR4PWFY",
        "AP Physics 1, Unit 2: Dynamics — Third Law Force Pairs",
        BETH,
      ),
    ],
    resources: unitResources,
  },

  // ------------------------------------------------------------------ 2.4
  {
    id: "2-4",
    code: "2.4",
    title: "Newton's First Law",
    summary:
      "With zero net force, an object keeps its velocity: at rest stays at rest, moving stays moving in a straight line at constant speed.",
    notes: [
      h("Inertia"),
      analogy(
        "A hockey puck on smooth ice glides almost forever. It doesn't need a force to keep moving; it needs a force to change how it's moving. Friction is the hidden force that makes everyday things stop.",
      ),
      p(
        "Inertia is an object's resistance to changes in its velocity. More mass means more inertia.",
      ),
      h("Equilibrium"),
      eq(
        "ΣF = 0  ⇔  velocity is constant (a = 0)",
        "Translational equilibrium",
      ),
      list(
        "At rest with balanced forces: equilibrium.",
        "Moving at constant speed in a straight line with balanced forces: also equilibrium.",
        "Moving in a circle at constant speed: NOT equilibrium. The direction is changing, so there's a net force.",
      ),
      p(
        "Equilibrium problems: draw the free-body diagram, then set the sum of forces in x to zero and the sum in y to zero.",
      ),
      h("Reference frames"),
      p(
        "The first law holds in inertial reference frames, which are frames that aren't accelerating. In an accelerating car you feel “thrown” backward, but no force pushes you back; the car speeds up and your body tends to keep its old velocity.",
      ),
      mistake(
        "Constant velocity does not need a forward net force. A car cruising at a steady 60 mph has engine force and drag that cancel. Net force is zero.",
      ),
    ],
    definitions: [
      {
        term: "Inertia",
        meaning:
          "The tendency of an object to resist changes in its velocity; measured by mass.",
      },
      {
        term: "Translational equilibrium",
        meaning: "Net force is zero, so velocity is constant (possibly zero).",
      },
      {
        term: "Inertial reference frame",
        meaning: "A frame that is not accelerating; Newton's laws hold in it.",
      },
    ],
    videos: [
      vid("Fr5EMXZaujc", "Newton's First Law of Motion", OCT),
      vid(
        "g550H4e5FCY",
        "Newton's Laws of Motion — First, Second & Third",
        OCT,
      ),
      vid(
        "SEDYF2SGq6k",
        "AP Physics 1, Unit 2: Introduction to Forces and Newton's Laws",
        BETH,
      ),
    ],
    resources: [
      phet("forces-and-motion-basics", "Forces and Motion: Basics"),
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 2.5
  {
    id: "2-5",
    code: "2.5",
    title: "Newton's Second Law",
    summary:
      "Net force causes acceleration: a = ΣF ÷ m. This one equation, plus a good free-body diagram, solves most of Unit 2.",
    notes: [
      h("The law"),
      eq("a_sys = ΣF ÷ m_sys", "Newton's second law"),
      analogy(
        "Pushing an empty shopping cart vs. a full one with the same push: the full cart speeds up more slowly. Double the push, double the acceleration. Double the mass, half the acceleration.",
      ),
      p(
        "The acceleration is in the same direction as the net force, not necessarily the direction of motion.",
      ),
      h("The four-step method"),
      list(
        "1. Choose the system and draw its free-body diagram.",
        "2. Choose axes. Put one axis along the acceleration (along the ramp, toward the pulley).",
        "3. Write ΣF = ma for each axis (ΣF = 0 for any axis with no acceleration).",
        "4. Solve. Check units and extreme cases (what if the angle is 0? what if a mass is 0?).",
      ),
      h("Ramps"),
      eq(
        "F_g∥ = mg sin θ,   F_g⊥ = mg cos θ",
        "Gravity's components on a ramp",
      ),
      p(
        "On a frictionless ramp, a = g sin θ down the slope, whatever the mass.",
      ),
      h("Connected objects"),
      p(
        "Treat everything that moves together as one system to get the acceleration quickly. Then look at one object alone to find the force between them (tension, contact force).",
      ),
      eq(
        "a = (m₂ − m₁)g ÷ (m₁ + m₂)",
        "Two masses over a pulley (Atwood machine)",
      ),
      mistake(
        "Tension in a rope holding a hanging mass is only equal to mg if the mass isn't accelerating. If it accelerates downward, T < mg; upward, T > mg.",
      ),
    ],
    definitions: [
      {
        term: "Acceleration",
        meaning:
          "The rate of change of velocity; points in the direction of the net force.",
      },
      {
        term: "Newton (N)",
        meaning:
          "The force that gives 1 kg an acceleration of 1 m/s²: 1 N = 1 kg·m/s².",
      },
      {
        term: "Atwood machine",
        meaning: "Two masses connected by a string over a pulley.",
      },
    ],
    videos: [
      vid(
        "Ee6CHn0MRKE",
        "Newton's Second Law of Motion — Force, Mass, & Acceleration",
        OCT,
      ),
      vid("ufgY237M5KQ", "Introduction to Inclined Planes", OCT),
      vid(
        "N6IhkTjWrd4",
        "Pulley Physics Problem — Finding Acceleration and Tension Force",
        OCT,
      ),
      vid(
        "I6XikQ7p45A",
        "AP Physics 1, Unit 2: Equations, Strategies, and Example Problem for Forces",
        BETH,
      ),
      vid(
        "JL9Dxi_5evw",
        "AP Physics 1, Unit 2: Dynamics — Forces on a Ramp",
        BETH,
      ),
      vid(
        "fLsMmZVHmN8",
        "AP Physics 1 — Unit 2 — Lesson 6 — Inclined Planes",
        TSAO,
      ),
      vid("eQQTvSAoTYM", "AP Physics 1 — Unit 2 — Lesson 8 — Pulleys", TSAO),
    ],
    resources: [
      phet(
        "forces-and-motion",
        "Forces and Motion",
        "Includes a ramp and friction.",
      ),
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 2.6
  {
    id: "2-6",
    code: "2.6",
    title: "Gravitational Force",
    summary:
      "Every pair of masses attracts. The force falls off with the square of the distance, and it's what we call weight near a planet.",
    notes: [
      h("Universal gravitation"),
      eq("F_g = G m₁m₂ ÷ r²", "G = 6.67 × 10⁻¹¹ N·m²/kg²"),
      p(
        "r is the distance between the centers. Double the distance and the force drops to 1/4. Triple it and the force is 1/9.",
      ),
      analogy(
        "Gravity spreads out like light from a bulb. At twice the distance, the same “amount” of gravity is spread over 4 times the area, so each spot gets 1/4 as much.",
      ),
      h("Gravitational field"),
      eq("g = GM ÷ r²", "Field strength at distance r from a planet's center"),
      p(
        "Near Earth's surface g ≈ 9.8 N/kg (which is the same as 9.8 m/s²). A planet with twice Earth's mass and the same radius has twice the g. Same mass, twice the radius, 1/4 the g.",
      ),
      h("Weight and apparent weight"),
      list(
        "Weight is the gravitational force: F_g = mg.",
        "A scale reads the normal force, which is your apparent weight.",
        "Elevator accelerating up: scale reads more than mg. Accelerating down: less. Free fall: zero (“weightless”), but gravity is still acting.",
      ),
      eq(
        "F_N = m(g + a)",
        "Scale reading, with a positive when accelerating upward",
      ),
      mistake(
        "Astronauts in orbit are not weightless because there's no gravity. At the space station's height, g is still about 90% of its surface value. They feel weightless because they and the station are falling together.",
      ),
    ],
    definitions: [
      {
        term: "Gravitational force",
        meaning: "The attractive force between any two masses, F = Gm₁m₂/r².",
      },
      {
        term: "Gravitational field (g)",
        meaning: "Gravitational force per unit mass at a location, in N/kg.",
      },
      {
        term: "Apparent weight",
        meaning:
          "The normal force (scale reading) on an object; differs from mg when accelerating.",
      },
      {
        term: "Inverse-square law",
        meaning: "A quantity that is proportional to 1/r².",
      },
    ],
    videos: [
      vid("8CykJ3NgBQs", "Gravity and the Universal Law of Gravitation", OCT),
      vid(
        "kubaJtXz0c8",
        "Gravitational Acceleration Physics Problems, Formula & Equations",
        OCT,
      ),
      vid("8AUljAd_AyE", "Gravitational Field Strength", OCT),
      vid(
        "sVVKpRvuNG0",
        "Elevator Physics Problem — Normal Force on a Scale & Apparent Weight",
        OCT,
      ),
      vid(
        "6EPhoCmvXc4",
        "AP Physics 1 — Unit 2 — Lesson 16 — Newton's Law of Gravity",
        TSAO,
      ),
    ],
    resources: [
      phet(
        "gravity-force-lab-basics",
        "Gravity Force Lab: Basics",
        "Change masses and distance and watch the force.",
      ),
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 2.7
  {
    id: "2-7",
    code: "2.7",
    title: "Kinetic and Static Friction",
    summary:
      "Friction acts along surfaces and opposes sliding. Static friction adjusts up to a maximum; kinetic friction has a fixed size once things slide.",
    notes: [
      h("Two kinds"),
      eq("f_k = μ_k F_N", "Kinetic friction (sliding)"),
      eq("f_s ≤ μ_s F_N", "Static friction (not sliding)"),
      analogy(
        "Static friction is like a bouncer who pushes back exactly as hard as you push, up to his limit. Push gently and he pushes gently. Push past his maximum and you get through; after that, kinetic friction is a constant drag.",
      ),
      list(
        "Static friction is only as large as it needs to be to prevent sliding. Don't use μ_s F_N unless the object is just about to slip.",
        "Usually μ_s > μ_k, which is why it's harder to start a heavy box moving than to keep it moving.",
        "Friction depends on the normal force, not on the contact area or (in this model) the speed.",
      ),
      h("Direction"),
      p(
        "Friction opposes the relative sliding (or attempted sliding) between the two surfaces. It does not always oppose motion: when you walk, static friction on your foot points forward, and that is what moves you.",
      ),
      h("On a ramp"),
      eq("a = g(sin θ − μ_k cos θ)", "Sliding down a ramp with friction"),
      p(
        "A block just begins to slide when tan θ = μ_s. That gives an easy lab method to measure μ_s: tilt the ramp until it slips.",
      ),
      mistake(
        "If you push a box with 20 N and it doesn't move, static friction is exactly 20 N, not μ_s F_N.",
      ),
    ],
    definitions: [
      {
        term: "Static friction",
        meaning:
          "Friction between surfaces that are not sliding; adjusts up to μ_s F_N.",
      },
      {
        term: "Kinetic friction",
        meaning: "Friction between sliding surfaces; equals μ_k F_N.",
      },
      {
        term: "Coefficient of friction (μ)",
        meaning: "A unitless number describing how “grippy” two surfaces are.",
      },
    ],
    videos: [
      vid(
        "RIBeeW1DSZg",
        "Static Friction and Kinetic Friction Physics Problems With Free Body Diagrams",
        OCT,
      ),
      vid(
        "pL2YfC-22Uc",
        "Static & Kinetic Friction, Tension, Normal Force, Inclined Plane & Pulley Problems",
        OCT,
        "Almost 3 hours — use it as a problem bank.",
      ),
      vid("dlxnCD_qpSk", "AP Physics 1, Unit 2: Dynamics — Friction", BETH),
      vid(
        "mYD-MqLEY_I",
        "AP Physics 1 — Unit 2 — Lesson 9 — Kinetic Friction",
        TSAO,
      ),
    ],
    resources: [
      phet(
        "friction",
        "Friction",
        "See the atoms in two surfaces rub together and heat up.",
      ),
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 2.8
  {
    id: "2-8",
    code: "2.8",
    title: "Spring Forces",
    summary:
      "An ideal spring pulls or pushes back in proportion to how far it's stretched or compressed: F = kΔx.",
    notes: [
      h("Hooke's law"),
      eq(
        "F_s = −kΔx",
        "Ideal spring (the minus sign: the force opposes the stretch)",
      ),
      analogy(
        "A spring is like a dog on a leash that always tries to return to its resting spot. The farther you drag it, the harder it pulls back.",
      ),
      p(
        "k is the spring constant, in N/m. A stiff spring has a large k. Δx is measured from the spring's natural (unstretched) length, not from the floor or the wall.",
      ),
      h("Reading a force-vs-stretch graph"),
      p(
        "For an ideal spring, a graph of force versus stretch is a straight line through the origin. Its slope is k. This is how labs measure k: hang different masses, measure each stretch, and graph mg versus Δx.",
      ),
      h("A mass hanging at rest"),
      eq("kΔx = mg", "Equilibrium of a hanging mass"),
      h("Springs combined"),
      eq("k_parallel = k₁ + k₂", "Side by side: stiffer"),
      eq("1/k_series = 1/k₁ + 1/k₂", "End to end: softer"),
      p(
        "Two identical springs side by side act like one spring with 2k. End to end, they act like one spring with k/2.",
      ),
      mistake(
        "Don't use the spring's total length in F = kΔx. Use the change from its natural length.",
      ),
    ],
    definitions: [
      {
        term: "Spring constant (k)",
        meaning:
          "Force per meter of stretch for a spring, in N/m. Bigger k = stiffer.",
      },
      {
        term: "Hooke's law",
        meaning:
          "For an ideal spring, the force is proportional to the stretch or compression.",
      },
      {
        term: "Equilibrium length",
        meaning:
          "The length at which the net force on the attached object is zero.",
      },
    ],
    videos: [
      vid("OmMIOZtM1ks", "Hooke's Law and Elastic Potential Energy", OCT),
      vid(
        "HALbtyDUjp0",
        "Elasticity & Hooke's Law",
        OCT,
        "The first part covers Hooke's law; stress and strain go beyond AP Physics 1.",
      ),
      vid(
        "aVPQR7umSf8",
        "AP Physics 1 — Unit 2 — Lesson 12 — Spring Forces",
        TSAO,
      ),
    ],
    resources: [
      phet(
        "hookes-law",
        "Hooke's Law",
        "Includes springs in series and parallel.",
      ),
      ...unitResources.slice(1),
    ],
  },

  // ------------------------------------------------------------------ 2.9
  {
    id: "2-9",
    code: "2.9",
    title: "Circular Motion",
    summary:
      "Moving in a circle means your direction keeps changing, so you're accelerating toward the center. Some real force has to supply that.",
    notes: [
      h("Centripetal acceleration"),
      eq("a_c = v² ÷ r", "Points toward the center"),
      eq("v = 2πr ÷ T", "Speed from the period T"),
      analogy(
        "Swing a ball on a string. The string pulls the ball inward every instant. Let go and the ball flies off in a straight line, tangent to the circle; it doesn't spiral outward. The inward pull was the only thing bending its path.",
      ),
      h("Net force toward the center"),
      eq("ΣF_toward center = mv² ÷ r", "Newton's second law for circles"),
      p(
        "“Centripetal force” is not a new kind of force. It's the job title for whatever real force (or combination) points to the center: tension, gravity, friction, normal force.",
      ),
      list(
        "Car rounding a flat curve: static friction points to the center.",
        "Ball on a string in a horizontal circle: tension (or its horizontal component).",
        "Moon around Earth: gravity.",
        "Top of a roller-coaster loop: gravity and the normal force both point down, toward the center.",
      ),
      h("Vertical circles"),
      list(
        "At the bottom: F_N − mg = mv²/r, so you feel heavier.",
        "At the top (inside a loop): F_N + mg = mv²/r. The minimum speed to stay on the track is when F_N = 0: v = √(gr).",
        "Over a hilltop: mg − F_N = mv²/r, so you feel lighter.",
      ),
      h("Speeding up while turning"),
      p(
        "If the speed changes too, there's also a tangential acceleration along the path. The total acceleration is the vector sum of the two.",
      ),
      mistake(
        "There's no outward “centrifugal force” in an inertial frame. The feeling of being pushed outward is your body trying to go straight while the car turns.",
      ),
    ],
    definitions: [
      {
        term: "Uniform circular motion",
        meaning:
          "Moving in a circle at constant speed. Velocity changes direction, so there's acceleration.",
      },
      {
        term: "Centripetal acceleration",
        meaning: "Acceleration toward the center of the circle, v²/r.",
      },
      { term: "Period (T)", meaning: "Time for one full revolution." },
      {
        term: "Tangential acceleration",
        meaning: "Acceleration along the path; changes the speed.",
      },
    ],
    videos: [
      vid("SQX22VVmRPs", "Physics — What Is a Centripetal Force?", OCT),
      vid("IawY86XveQE", "Uniform Circular Motion Formulas and Equations", OCT),
      vid(
        "K9zIjUeI32k",
        "Uniform Circular Motion — Tension Force in a Horizontal & Vertical Circle",
        OCT,
      ),
      vid(
        "Ec6btKP4qfg",
        "Normal Force on a Hill, Roller Coaster Problem, Vertical Circular Motion",
        OCT,
      ),
      vid("FWXT-IzgbP0", "Banked Turn Physics Problems", OCT),
      vid(
        "eG1n3epL9tY",
        "AP Physics 1, Unit 2: Centripetal Motion — Equations and Concepts",
        BETH,
      ),
      vid(
        "mOqP9FX0l5A",
        "AP Physics 1 — Unit 2 — Lesson 13 — Centripetal Acceleration",
        TSAO,
      ),
    ],
    resources: [
      physicsClassroom("circles", "Circular Motion and Satellite Motion"),
      ...unitResources.slice(1),
    ],
  },
];

export const unit2ReviewVideos = [
  vid(
    "syJ6Bmmquh8",
    "AP Physics 1 — Unit 2a Review — Newton's Laws and Forces — Exam Prep",
    FP,
  ),
  vid(
    "2p-sSRU6WJI",
    "AP Physics 1 — Unit 2b Review — Universal Gravitation, Spring Force, and Circular Motion",
    FP,
  ),
  vid("usMYwy__KnE", "AP Physics 1 Exam Review (2025): Unit 2 Forces", TSAO),
  vid(
    "_U4jSP9nF3E",
    "AP Physics 1: Algebra-based — Unit 2 Review — Dynamics",
    "Lon Cherryholmes",
  ),
  vid("JpFAMNcBrwA", "Fixing Unit 2a Misconceptions in AP Physics 1", FP),
  vid("gs2r6IVL0VU", "Fixing Unit 2b Misconceptions in AP Physics 1", FP),
];

export const unit2CollegeBoard = [
  releasedFrq(
    2026,
    3,
    "measuring the coefficient of friction with a ramp (lab)",
  ),
  releasedFrq(2024, 2, "finding a spring constant (lab)"),
  releasedFrq(2023, 3, "block on a spring moving in a circle"),
  apClassroom(2),
];
