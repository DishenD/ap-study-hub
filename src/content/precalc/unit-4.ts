import type { Lesson, Resource } from "@/lib/types";
import {
  analogy,
  apClassroom,
  ced,
  desmos,
  eq,
  flippedPractice,
  flippedReview,
  flippedVideos,
  h,
  khan,
  list,
  mistake,
  p,
  pauls,
  textbook,
} from "./helpers";
import { moreVideos } from "./videos";

// AP Precalculus, Unit 4 — Functions Involving Parameters, Vectors, and
// Matrices. Not on the AP exam: the CED lists it as an additional topic that
// schools may teach. It is great preparation for AP Calculus BC and physics.

const res = (topic: string, extra: Resource[] = []) => [
  ...flippedPractice(topic),
  ...extra,
  khan(4),
  desmos,
  textbook(
    "Chapter 8 covers parametric equations and vectors; Chapter 9 covers matrices and systems; Chapter 10 covers conic sections.",
  ),
  ced,
];
const videos = (topic: string) => [
  ...flippedVideos(topic),
  ...(moreVideos[topic] ?? []),
];

const notOnExam = p(
  "Unit 4 is not tested on the AP Precalculus exam. Learn it if your class covers it, or as a head start for calculus and physics.",
);

export const unit4Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 4.1
  {
    id: "4-1",
    code: "4.1",
    title: "Parametric Functions",
    summary:
      "A parametric function gives x and y separately in terms of a third variable t, so a curve can loop, cross itself and have a direction.",
    notes: [
      notOnExam,
      h("The idea"),
      eq("f(t) = (x(t), y(t))", "each value of t gives a point"),
      p(
        "Make a table of t, x and y, plot the points in order, and draw arrows showing the direction as t increases.",
      ),
      eq(
        "x(t) = t², y(t) = t − 1 for −2 ≤ t ≤ 2",
        "t = −2 → (4, −3); t = 0 → (0, −1); t = 2 → (4, 1)",
      ),
      analogy(
        "t is the clock time and (x, y) is where a bug is on a table at that time. The curve is the bug's trail; the arrows show which way it walked.",
      ),
      mistake(
        "The t-values don't appear on the graph. Two different t's can land on the same point.",
      ),
    ],
    definitions: [
      { term: "Parameter", meaning: "The extra input variable, usually t." },
      {
        term: "Parametric function",
        meaning: "A function that gives x and y each in terms of t.",
      },
    ],
    videos: videos("4-1"),
    resources: res("4-1", [
      pauls(
        "Problems/CalcII/ParametricEqn.aspx",
        "Parametric equations and curves",
      ),
    ]),
  },

  // ------------------------------------------------------------------ 4.2
  {
    id: "4-2",
    code: "4.2",
    title: "Parametric Functions Modeling Planar Motion",
    summary:
      "x(t) and y(t) describe horizontal and vertical motion separately: moving right when x is increasing, up when y is increasing.",
    notes: [
      notOnExam,
      list(
        "x(t) increasing → the particle moves right; decreasing → left.",
        "y(t) increasing → moving up; decreasing → down.",
        "The extremes of x(t) and y(t) tell how far left, right, up and down the particle goes.",
      ),
      eq(
        "x(t) = 3 cos t, y(t) = 2 sin t",
        "an ellipse traced counterclockwise",
      ),
      analogy(
        "A drone's position: one controller sets left-right, another sets up-down. Each stick on its own is a simple function of time.",
      ),
      mistake(
        "A particle can be moving left and up at the same time. Check x and y separately.",
      ),
    ],
    definitions: [
      {
        term: "Planar motion",
        meaning: "Motion in a 2-D plane, described by (x(t), y(t)).",
      },
    ],
    videos: videos("4-2"),
    resources: res("4-2"),
  },

  // ------------------------------------------------------------------ 4.3
  {
    id: "4-3",
    code: "4.3",
    title: "Parametric Functions and Rates of Change",
    summary:
      "The average rate of change of y with respect to x along a parametric curve is Δy ÷ Δx, the slope between two points.",
    notes: [
      notOnExam,
      eq(
        "AROC of x on [t₁, t₂] = (x(t₂) − x(t₁)) ÷ (t₂ − t₁)",
        "horizontal speed on average",
      ),
      eq(
        "slope between points = (y(t₂) − y(t₁)) ÷ (x(t₂) − x(t₁))",
        "change in y per change in x",
      ),
      p(
        "The slope of y with respect to x can also be found as (AROC of y) ÷ (AROC of x) over the same t-interval.",
      ),
      analogy(
        "A hiker's trail: Δy/Δx is how steep the trail is, while Δx/Δt and Δy/Δt are how fast they move east and north.",
      ),
      mistake(
        "Don't divide by Δt when you want the slope of the path. Slope is Δy ÷ Δx.",
      ),
    ],
    definitions: [
      {
        term: "Slope of a parametric curve",
        meaning: "Change in y divided by change in x between two values of t.",
      },
    ],
    videos: videos("4-3"),
    resources: res("4-3"),
  },

  // ------------------------------------------------------------------ 4.4
  {
    id: "4-4",
    code: "4.4",
    title: "Parametrically Defined Circles and Lines",
    summary:
      "Circles: x = h + r cos t, y = k + r sin t. Lines through two points: start at one and add t times the change.",
    notes: [
      notOnExam,
      eq(
        "x(t) = h + r cos t, y(t) = k + r sin t, 0 ≤ t ≤ 2π",
        "circle, center (h, k), radius r, counterclockwise",
      ),
      eq(
        "x(t) = x₁ + (x₂ − x₁)t, y(t) = y₁ + (y₂ − y₁)t, 0 ≤ t ≤ 1",
        "the segment from (x₁, y₁) to (x₂, y₂)",
      ),
      list(
        "Swap cos and sin (or use −t) to go clockwise.",
        "Replace t with 2t to go around twice as fast.",
      ),
      analogy(
        "A clock hand of length r pinned at (h, k): cos t and sin t say where the tip is at angle t.",
      ),
      mistake(
        "In the line form, t = 0 must give the starting point and t = 1 the ending point. Check both.",
      ),
    ],
    definitions: [
      {
        term: "Parametrization",
        meaning: "A parametric function that traces a given curve.",
      },
    ],
    videos: videos("4-4"),
    resources: res("4-4", [pauls("Problems/Alg/Circles.aspx", "Circles")]),
  },

  // ------------------------------------------------------------------ 4.5
  {
    id: "4-5",
    code: "4.5",
    title: "Implicitly Defined Functions",
    summary:
      "An equation in x and y, like x² + y² = 25, defines a curve without solving for y. It may fail the vertical line test.",
    notes: [
      notOnExam,
      p(
        "To find points, plug in a value of x (or y) and solve for the other. One x can give several y's.",
      ),
      eq("x² + y² = 25 at x = 3 → y = ±4", "two points: (3, 4) and (3, −4)"),
      p(
        "Pieces of an implicit curve can be functions: the top half of the circle is y = √(25 − x²).",
      ),
      analogy(
        "An implicit equation is a rule a point must obey, not a recipe for computing y. Any point that obeys the rule is on the curve.",
      ),
      mistake(
        "Taking a square root gives ±. Forgetting the negative loses half the curve.",
      ),
    ],
    definitions: [
      {
        term: "Implicitly defined",
        meaning:
          "A relation given by an equation in x and y, not solved for y.",
      },
    ],
    videos: videos("4-5"),
    resources: res("4-5"),
  },

  // ------------------------------------------------------------------ 4.6
  {
    id: "4-6",
    code: "4.6",
    title: "Conic Sections",
    summary:
      "Parabolas, ellipses and hyperbolas each have a standard form that shows their center, size and direction.",
    notes: [
      notOnExam,
      eq("(x − h)² = 4p(y − k)", "parabola opening up or down; vertex (h, k)"),
      eq("(x − h)²/a² + (y − k)²/b² = 1", "ellipse; center (h, k)"),
      eq("(x − h)²/a² − (y − k)²/b² = 1", "hyperbola opening left and right"),
      list(
        "Ellipse: a is the horizontal half-width, b the vertical half-height. If a = b it's a circle.",
        "Hyperbola: the subtraction makes two branches. The positive term tells which way they open.",
        "Parabola: only one variable is squared.",
      ),
      analogy(
        "Slice a cone with a knife: tilted a little gives an ellipse, parallel to the side gives a parabola, steeper gives a hyperbola.",
      ),
      mistake("In (x − 2)²/9 + …, the horizontal half-width is 3 (√9), not 9."),
    ],
    definitions: [
      {
        term: "Ellipse",
        meaning: "An oval: the sum of squared terms equals 1.",
      },
      {
        term: "Hyperbola",
        meaning: "Two branches: the difference of squared terms equals 1.",
      },
      { term: "Parabola", meaning: "A U shape: only one variable is squared." },
    ],
    videos: videos("4-6"),
    resources: res("4-6", [
      pauls("Problems/Alg/Parabolas.aspx", "Parabolas"),
      pauls("Problems/Alg/Ellipses.aspx", "Ellipses"),
      pauls("Problems/Alg/Hyperbolas.aspx", "Hyperbolas"),
    ]),
  },

  // ------------------------------------------------------------------ 4.7
  {
    id: "4-7",
    code: "4.7",
    title: "Parametrization of Implicitly Defined Functions",
    summary:
      "Turn an implicit equation into a parametric one, often with cos and sin, and go back by eliminating the parameter.",
    notes: [
      notOnExam,
      eq(
        "x²/a² + y²/b² = 1 → x = a cos t, y = b sin t",
        "uses cos²t + sin²t = 1",
      ),
      eq(
        "x²/a² − y²/b² = 1 → x = a sec t, y = b tan t",
        "uses sec²t − tan²t = 1",
      ),
      eq("y = f(x) → x = t, y = f(t)", "any function can be parametrized"),
      h("Eliminating the parameter"),
      p(
        "Solve one equation for t and substitute, or use an identity. x = 2 + t, y = t² → y = (x − 2)².",
      ),
      analogy(
        "Implicit form is a map of the whole road; parametric form is a GPS route that also tells you where you are at each moment.",
      ),
      mistake(
        "Eliminating t can hide restrictions. If x = cos t, then x can only be between −1 and 1.",
      ),
    ],
    definitions: [
      {
        term: "Eliminating the parameter",
        meaning: "Rewriting x(t), y(t) as one equation in x and y.",
      },
    ],
    videos: videos("4-7"),
    resources: res("4-7"),
  },

  // ------------------------------------------------------------------ 4.8
  {
    id: "4-8",
    code: "4.8",
    title: "Vectors",
    summary:
      "A vector has a size (magnitude) and a direction. Add, scale and take dot products using components.",
    notes: [
      notOnExam,
      eq("v = ⟨a, b⟩, |v| = √(a² + b²)", "components and magnitude"),
      eq("v = |v|⟨cos θ, sin θ⟩", "from magnitude and direction"),
      eq("u + v = ⟨u₁ + v₁, u₂ + v₂⟩, k·v = ⟨ka, kb⟩", "add and scale"),
      eq("u · v = u₁v₁ + u₂v₂ = |u||v| cos θ", "dot product"),
      list(
        "Unit vector: v ÷ |v| (length 1, same direction).",
        "u · v = 0 means the vectors are perpendicular.",
      ),
      analogy(
        "A vector is an arrow you can slide around but not stretch or turn: “walk 5 m northeast” is the same instruction wherever you start.",
      ),
      mistake("The dot product is a number, not a vector."),
    ],
    definitions: [
      { term: "Magnitude", meaning: "The length of a vector, |v|." },
      { term: "Unit vector", meaning: "A vector of length 1." },
      { term: "Dot product", meaning: "u₁v₁ + u₂v₂; zero when perpendicular." },
    ],
    videos: videos("4-8"),
    resources: res("4-8", [
      pauls("Problems/CalcII/Vectors_Basics.aspx", "Vector basics"),
      pauls("Problems/CalcII/VectorArithmetic.aspx", "Vector arithmetic"),
      pauls("Problems/CalcII/DotProduct.aspx", "Dot product"),
    ]),
  },

  // ------------------------------------------------------------------ 4.9
  {
    id: "4-9",
    code: "4.9",
    title: "Vector-Valued Functions",
    summary:
      "p(t) = ⟨x(t), y(t)⟩ is a position vector that changes with t: the same idea as parametric functions, written as vectors.",
    notes: [
      notOnExam,
      eq("p(t) = ⟨x(t), y(t)⟩", "the arrow from the origin to the particle"),
      p(
        "The displacement from t₁ to t₂ is p(t₂) − p(t₁). Its magnitude is the straight-line distance between the two positions.",
      ),
      eq("p(t) = ⟨2t, t² − 1⟩: p(3) − p(1) = ⟨4, 8⟩", "distance √80 ≈ 8.944"),
      analogy(
        "Imagine a string tied from the origin to a moving bead. The string is the position vector; it swings and stretches as the bead moves.",
      ),
      mistake(
        "Displacement isn't the same as distance traveled along a curved path; it's only the straight-line shortcut.",
      ),
    ],
    definitions: [
      {
        term: "Vector-valued function",
        meaning: "A function whose output is a vector.",
      },
    ],
    videos: videos("4-9"),
    resources: res("4-9"),
  },

  // ------------------------------------------------------------------ 4.10
  {
    id: "4-10",
    code: "4.10",
    title: "Matrices",
    summary:
      "A matrix is a rectangular grid of numbers. Multiply by taking each row of the first times each column of the second.",
    notes: [
      notOnExam,
      p(
        "A matrix with m rows and n columns is m × n. An (m × n) times an (n × p) gives an (m × p): the inside numbers must match.",
      ),
      eq(
        "[[1, 2], [3, 4]] · [[5], [6]] = [[1·5 + 2·6], [3·5 + 4·6]] = [[17], [39]]",
        "row times column",
      ),
      list(
        "Matrix multiplication is usually not commutative: AB ≠ BA.",
        "The identity matrix I (1s on the diagonal) leaves matrices unchanged: AI = IA = A.",
      ),
      analogy(
        "Each entry of the product is a dot product: row from the first matrix “dot” column from the second.",
      ),
      mistake(
        "You can't multiply a 2 × 3 by a 2 × 3: the inside numbers (3 and 2) don't match.",
      ),
    ],
    definitions: [
      { term: "Dimensions", meaning: "Rows × columns." },
      {
        term: "Identity matrix",
        meaning: "1s on the main diagonal, 0s elsewhere.",
      },
    ],
    videos: videos("4-10"),
    resources: res("4-10"),
  },

  // ------------------------------------------------------------------ 4.11
  {
    id: "4-11",
    code: "4.11",
    title: "The Inverse and Determinant of a Matrix",
    summary:
      "For a 2 × 2 matrix, det = ad − bc. If det ≠ 0, the inverse swaps a and d, negates b and c, and divides by det.",
    notes: [
      notOnExam,
      eq("A = [[a, b], [c, d]], det A = ad − bc", ""),
      eq("A⁻¹ = (1/(ad − bc)) · [[d, −b], [−c, a]]", "only when det A ≠ 0"),
      list(
        "|det A| is the area of the parallelogram made by the column vectors.",
        "det A = 0 means no inverse: the matrix squashes the plane flat.",
        "A·A⁻¹ = I.",
      ),
      analogy(
        "The determinant is the area-scaling factor. A determinant of 3 means every shape's area triples; 0 means everything is crushed onto a line.",
      ),
      mistake(
        "Swap the main diagonal (a and d) but only negate the other diagonal (b and c).",
      ),
    ],
    definitions: [
      { term: "Determinant", meaning: "ad − bc for a 2 × 2 matrix." },
      { term: "Inverse matrix", meaning: "A⁻¹ with A·A⁻¹ = I." },
    ],
    videos: videos("4-11"),
    resources: res("4-11"),
  },

  // ------------------------------------------------------------------ 4.12
  {
    id: "4-12",
    code: "4.12",
    title: "Linear Transformations and Matrices",
    summary:
      "A 2 × 2 matrix moves every point in the plane: rotations, reflections, stretches. Its columns show where ⟨1, 0⟩ and ⟨0, 1⟩ go.",
    notes: [
      notOnExam,
      eq("L(⟨x, y⟩) = [[a, b], [c, d]] · ⟨x, y⟩ = ⟨ax + by, cx + dy⟩", ""),
      eq("[[cos θ, −sin θ], [sin θ, cos θ]]", "rotation counterclockwise by θ"),
      list(
        "Column 1 is where ⟨1, 0⟩ lands; column 2 is where ⟨0, 1⟩ lands.",
        "[[k, 0], [0, k]] dilates by k.",
        "[[1, 0], [0, −1]] reflects over the x-axis.",
      ),
      analogy(
        "The matrix is a recipe that tells each point where to move. Knowing where the two basic arrows go tells you everything.",
      ),
      mistake(
        "The rotation matrix has −sin θ in the top right, not the bottom left.",
      ),
    ],
    definitions: [
      {
        term: "Linear transformation",
        meaning: "A function on vectors given by multiplying by a matrix.",
      },
    ],
    videos: videos("4-12"),
    resources: res("4-12"),
  },

  // ------------------------------------------------------------------ 4.13
  {
    id: "4-13",
    code: "4.13",
    title: "Matrices as Functions",
    summary:
      "Doing transformation B then A is the single matrix AB. The inverse matrix undoes the transformation.",
    notes: [
      notOnExam,
      eq("A(Bv) = (AB)v", "apply B first, then A"),
      list(
        "Composition: the matrix of “B then A” is AB (right to left, like f(g(x))).",
        "Inverse: A⁻¹ maps the output back to the input.",
        "Rotating by θ twice is the same as rotating by 2θ.",
      ),
      analogy(
        "Like composing functions: read right to left. AB means do B, then A.",
      ),
      mistake(
        "Order matters: rotating then reflecting is usually different from reflecting then rotating.",
      ),
    ],
    definitions: [
      {
        term: "Composition of transformations",
        meaning:
          "Applying one transformation after another; given by a matrix product.",
      },
    ],
    videos: videos("4-13"),
    resources: res("4-13"),
  },

  // ------------------------------------------------------------------ 4.14
  {
    id: "4-14",
    code: "4.14",
    title: "Matrices Modeling Contexts",
    summary:
      "A transition matrix moves a population between states each step. Multiplying by it repeatedly predicts the future; a steady state doesn't change.",
    notes: [
      notOnExam,
      p(
        "Each column of a transition matrix shows where one state's members go next step, so the columns add to 1.",
      ),
      eq(
        "T = [[0.9, 0.2], [0.1, 0.8]], start ⟨600, 400⟩",
        "T·⟨600, 400⟩ = ⟨620, 380⟩",
      ),
      list(
        "After n steps: Tⁿ · (starting vector).",
        "Steady state: a vector s with T·s = s.",
        "Going back a step uses T⁻¹.",
      ),
      analogy(
        "Two coffee shops: each week 10% of shop A's customers switch to B and 20% of B's switch to A. The matrix keeps track of everyone at once.",
      ),
      mistake(
        "Check whether your matrix uses columns or rows for “from.” The product only works if it matches the vector.",
      ),
    ],
    definitions: [
      {
        term: "Transition matrix",
        meaning:
          "A matrix of probabilities for moving between states in one step.",
      },
      {
        term: "Steady state",
        meaning: "A distribution that stays the same after a step.",
      },
    ],
    videos: videos("4-14"),
    resources: res("4-14"),
  },
];

export const unit4ReviewVideos = moreVideos["review-4"] ?? [];

export const unit4Review = [...flippedReview("4a"), ...flippedReview("4b")];

export const unit4CollegeBoard = [apClassroom(4)];
