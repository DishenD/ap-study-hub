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
  releasedFrq,
  textbook,
} from "./helpers";
import { moreVideos } from "./videos";

// AP Precalculus, Unit 3 — Trigonometric and Polar Functions (30–35% of the
// multiple-choice section, plus FRQ 3 and much of FRQ 4).

const res = (topic: string, extra: Resource[] = []) => [
  ...flippedPractice(topic),
  ...extra,
  khan(3),
  desmos,
  textbook(
    "Chapters 5–7 cover the unit circle, trig graphs, inverse trig, identities and equations; Chapter 8 covers polar coordinates and polar graphs.",
  ),
  ced,
];
const videos = (topic: string) => [
  ...flippedVideos(topic),
  ...(moreVideos[topic] ?? []),
];

export const unit3Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 3.1
  {
    id: "3-1",
    code: "3.1",
    title: "Periodic Phenomena",
    summary:
      "A periodic function repeats the same output pattern over and over. The length of one repeat is the period.",
    notes: [
      h("What periodic means"),
      eq(
        "f(x + k) = f(x) for every x",
        "k is the period, the length of one cycle",
      ),
      p(
        "Tides, a Ferris wheel seat's height, daylight hours and a heartbeat on an ECG all repeat. If you know one full cycle, you know the whole graph.",
      ),
      h("Describing one cycle"),
      list(
        "Where it increases and decreases.",
        "Where it is concave up and concave down.",
        "Its maximum and minimum, and the midline halfway between them.",
        "Its amplitude: half the distance from max to min.",
      ),
      analogy(
        "A Ferris wheel: every time it goes all the way around, your height runs through the exact same pattern. One trip around is one period.",
      ),
      h("Using the period to predict"),
      p(
        "If a pattern has period 12 and you know f(3), then f(15) = f(27) = f(3). Divide the extra time by the period and keep only the leftover.",
      ),
      mistake(
        "The period is the length of a full cycle (peak to next peak), not peak to trough. Peak to trough is half a period.",
      ),
    ],
    definitions: [
      {
        term: "Periodic function",
        meaning:
          "A function whose output pattern repeats at regular intervals.",
      },
      { term: "Period", meaning: "The length of one complete cycle." },
    ],
    videos: videos("3-1"),
    resources: res("3-1"),
  },

  // ------------------------------------------------------------------ 3.2
  {
    id: "3-2",
    code: "3.2",
    title: "Sine, Cosine, and Tangent",
    summary:
      "Put an angle in standard position on a circle of radius r: sine is y/r, cosine is x/r, tangent is y/x. Radians measure angles by arc length.",
    notes: [
      h("Angles in standard position"),
      p(
        "The vertex is at the origin and the starting side is the positive x-axis. Counterclockwise is positive, clockwise is negative.",
      ),
      h("Radians"),
      eq("θ (radians) = arc length ÷ radius", "one radian ≈ 57.3°"),
      list(
        "A full circle is 2π radians (360°).",
        "π radians = 180°, so π/2 = 90°, π/3 = 60°, π/4 = 45°, π/6 = 30°.",
        "To convert degrees to radians, multiply by π/180.",
      ),
      h("The three ratios"),
      p(
        "For the point (x, y) where the angle's terminal ray meets a circle of radius r:",
      ),
      eq(
        "sin θ = y/r   cos θ = x/r   tan θ = y/x",
        "on the unit circle (r = 1): sin θ = y, cos θ = x",
      ),
      p("tan θ is also the slope of the terminal ray."),
      analogy(
        "Think of the terminal ray as a clock hand of length r. Cosine tells you how far right (or left) the tip is; sine tells you how far up (or down).",
      ),
      mistake(
        "On the AP exam, calculator work uses radian mode. Check the mode before every graphing-calculator question.",
      ),
    ],
    definitions: [
      {
        term: "Radian",
        meaning: "The angle that cuts off an arc equal to the radius.",
      },
      {
        term: "Terminal ray",
        meaning:
          "The side of the angle that rotates away from the positive x-axis.",
      },
      {
        term: "Unit circle",
        meaning: "The circle of radius 1 centered at the origin.",
      },
    ],
    videos: videos("3-2"),
    resources: res("3-2", [
      pauls(
        "Extras/AlgebraTrigReview/TrigFunctions.aspx",
        "Trig function evaluation",
      ),
    ]),
  },

  // ------------------------------------------------------------------ 3.3
  {
    id: "3-3",
    code: "3.3",
    title: "Sine and Cosine Function Values",
    summary:
      "Know exact values for multiples of π/6 and π/4, and use reference angles and quadrant signs for the rest.",
    notes: [
      h("The special values"),
      eq(
        "sin(π/6) = 1/2, sin(π/4) = √2/2, sin(π/3) = √3/2",
        "cos is the same list backwards",
      ),
      eq("cos(π/6) = √3/2, cos(π/4) = √2/2, cos(π/3) = 1/2", ""),
      h("Reference angles and signs"),
      list(
        "The reference angle is the acute angle to the x-axis. It gives the size of the value.",
        "The quadrant gives the sign. Quadrant I: all positive. II: sin positive. III: tan positive. IV: cos positive.",
        "Example: cos(5π/6) has reference angle π/6, is in quadrant II (x negative), so −√3/2.",
      ),
      analogy(
        "Learn the first quadrant like a times table. Every other quadrant is a mirror image with some signs flipped.",
      ),
      h("Coterminal angles"),
      p(
        "Adding or subtracting 2π lands on the same ray: sin(13π/6) = sin(π/6) = 1/2.",
      ),
      mistake(
        "√3/2 ≈ 0.866 is bigger than √2/2 ≈ 0.707, which is bigger than 1/2. Use that to check which value goes with which angle.",
      ),
    ],
    definitions: [
      {
        term: "Reference angle",
        meaning: "The acute angle between the terminal ray and the x-axis.",
      },
      {
        term: "Coterminal angles",
        meaning:
          "Angles that share a terminal ray; they differ by a multiple of 2π.",
      },
    ],
    videos: videos("3-3"),
    resources: res("3-3"),
  },

  // ------------------------------------------------------------------ 3.4
  {
    id: "3-4",
    code: "3.4",
    title: "Sine and Cosine Function Graphs",
    summary:
      "Unwrapping the unit circle gives the sine and cosine waves: period 2π, amplitude 1, midline y = 0.",
    notes: [
      h("Key features"),
      list(
        "sin and cos both have period 2π, amplitude 1, midline y = 0, range [−1, 1].",
        "sin θ starts at 0 and rises: zeros at 0, π, 2π; max 1 at π/2; min −1 at 3π/2.",
        "cos θ starts at its max 1: zeros at π/2 and 3π/2; min −1 at π.",
        "sin is odd (symmetric about the origin); cos is even (symmetric about the y-axis).",
      ),
      h("Rate of change and concavity"),
      p(
        "The graph is steepest where it crosses the midline and flattest at the max and min. Above the midline it's concave down; below, concave up. So the midline crossings are points of inflection.",
      ),
      analogy(
        "A swing: fastest at the bottom of its path (midline), stopping for an instant at each end (max and min) before turning around.",
      ),
      mistake(
        "Rate of change and value are different. At the maximum the value is largest but the rate of change is 0.",
      ),
    ],
    definitions: [
      {
        term: "Amplitude",
        meaning: "Half the distance between the max and min.",
      },
      {
        term: "Midline",
        meaning: "The horizontal line halfway between max and min.",
      },
    ],
    videos: videos("3-4"),
    resources: res("3-4"),
  },

  // ------------------------------------------------------------------ 3.5
  {
    id: "3-5",
    code: "3.5",
    title: "Sinusoidal Functions",
    summary:
      "Any transformation of sine or cosine is a sinusoid. Cosine is just sine shifted left by π/2.",
    notes: [
      h("Sine and cosine are the same shape"),
      eq("cos θ = sin(θ + π/2)", "cosine is sine shifted π/2 left"),
      p(
        "That's why both are called sinusoidal. Each has the same period, amplitude and midline; only the starting point differs.",
      ),
      h("What you read off any sinusoid"),
      list(
        "Period: distance between consecutive peaks.",
        "Amplitude: (max − min) ÷ 2.",
        "Midline: y = (max + min) ÷ 2.",
        "Frequency: 1 ÷ period, the number of cycles per unit.",
      ),
      analogy(
        "Sine and cosine are two runners on the same circular track. Cosine just starts a quarter-lap ahead.",
      ),
      mistake(
        "Frequency and period are reciprocals. A larger frequency means a shorter period.",
      ),
    ],
    definitions: [
      {
        term: "Sinusoidal function",
        meaning:
          "Any function of the form a·sin(b(θ + c)) + d (or the cosine version).",
      },
      { term: "Frequency", meaning: "Cycles per unit of input: 1/period." },
    ],
    videos: videos("3-5"),
    resources: res("3-5"),
  },

  // ------------------------------------------------------------------ 3.6
  {
    id: "3-6",
    code: "3.6",
    title: "Sinusoidal Function Transformations",
    summary:
      "In f(θ) = a·sin(b(θ + c)) + d: |a| is the amplitude, 2π/|b| is the period, −c is the phase shift, and y = d is the midline.",
    notes: [
      h("The four numbers"),
      eq("f(θ) = a·sin(b(θ + c)) + d", ""),
      list(
        "a: amplitude |a|. If a < 0 the graph is flipped over the midline.",
        "b: period 2π/|b|. Bigger b squeezes the wave.",
        "c: horizontal shift (phase shift) of −c. θ + 2 moves left 2.",
        "d: vertical shift. The midline is y = d.",
      ),
      eq(
        "f(θ) = 3 sin(2(θ − π/4)) + 1",
        "amplitude 3, period π, right π/4, midline y = 1",
      ),
      h("Factor b out first"),
      p(
        "sin(2θ + π) is sin(2(θ + π/2)): the shift is π/2 left, not π left. Always factor b out of the parentheses before reading the shift.",
      ),
      analogy(
        "a is volume (how loud), b is tempo (how fast), c is when the song starts, and d is the height of the stage.",
      ),
      mistake("Period = 2π/b, not 2πb. Doubling b halves the period."),
    ],
    definitions: [
      { term: "Phase shift", meaning: "The horizontal shift of a sinusoid." },
      { term: "Vertical shift", meaning: "d: it moves the midline to y = d." },
    ],
    videos: videos("3-6"),
    resources: res("3-6"),
  },

  // ------------------------------------------------------------------ 3.7
  {
    id: "3-7",
    code: "3.7",
    title: "Sinusoidal Function Context and Data Modeling",
    summary:
      "Build h(t) = a sin(b(t + c)) + d from a max, a min and a period. This is FRQ Question 3.",
    notes: [
      h("Building a model from a context"),
      list(
        "d = (max + min) ÷ 2: the midline.",
        "|a| = (max − min) ÷ 2: the amplitude.",
        "b = 2π ÷ period.",
        "c: choose so the model passes through a known point. Starting at the midline going up: sine with no flip. Starting at a max: cosine (or sine shifted).",
      ),
      eq(
        "h(t) = −20 cos(πt/4) + 25",
        "Ferris wheel: radius 20 m, center 25 m up, one turn every 8 min, starting at the bottom",
      ),
      h("The FRQ 3 routine"),
      list(
        "(A) Label 5 key points over a cycle: max, min and midline crossings (often called F, G, J, K, P).",
        "(B) Find a, b, c and d for h(t) = a sin(b(t + c)) + d.",
        "(C) Describe where h is increasing or decreasing, concave up or down, and whether the rate of change is increasing or decreasing on an interval.",
      ),
      analogy(
        "Modeling a tide is like describing a swing: how high and low it goes (amplitude, midline), how long one swing takes (period), and where it is when you start the clock (shift).",
      ),
      mistake(
        "Using the full max − min as the amplitude. The amplitude is half of that.",
      ),
    ],
    definitions: [
      {
        term: "Sinusoidal regression",
        meaning: "Using technology to fit a sinusoid to data.",
      },
    ],
    videos: videos("3-7"),
    resources: res("3-7"),
  },

  // ------------------------------------------------------------------ 3.8
  {
    id: "3-8",
    code: "3.8",
    title: "The Tangent Function",
    summary:
      "tan θ = sin θ / cos θ: period π, vertical asymptotes where cos θ = 0, always increasing between asymptotes.",
    notes: [
      h("Features of y = tan θ"),
      list(
        "Period π (not 2π).",
        "Vertical asymptotes at θ = π/2 + kπ, where cos θ = 0.",
        "Zeros at θ = kπ, where sin θ = 0.",
        "Increasing on every interval between asymptotes; concave down then concave up, with inflection at the zeros.",
        "tan θ is the slope of the terminal ray.",
      ),
      h("Transformations"),
      eq("f(θ) = a·tan(b(θ + c)) + d", "period π/|b|"),
      analogy(
        "Picture a ray spinning from the origin. As it approaches straight up, its slope shoots to infinity. That's the asymptote.",
      ),
      mistake("The period of tan(bθ) is π/|b|, not 2π/|b|."),
    ],
    definitions: [{ term: "Tangent", meaning: "tan θ = sin θ ÷ cos θ = y/x." }],
    videos: videos("3-8"),
    resources: res("3-8"),
  },

  // ------------------------------------------------------------------ 3.9
  {
    id: "3-9",
    code: "3.9",
    title: "Inverse Trigonometric Functions",
    summary:
      "sin⁻¹, cos⁻¹ and tan⁻¹ give an angle back, but only within a restricted range so the answer is unique.",
    notes: [
      h("Restricted ranges"),
      list(
        "sin⁻¹ x (arcsin): input [−1, 1], output [−π/2, π/2].",
        "cos⁻¹ x (arccos): input [−1, 1], output [0, π].",
        "tan⁻¹ x (arctan): input all reals, output (−π/2, π/2).",
      ),
      eq("sin⁻¹(1/2) = π/6, cos⁻¹(−1/2) = 2π/3, tan⁻¹(−1) = −π/4", ""),
      h("Compositions"),
      p(
        "sin(sin⁻¹ x) = x for x in [−1, 1]. But sin⁻¹(sin θ) = θ only if θ is in [−π/2, π/2]: sin⁻¹(sin(5π/6)) = π/6.",
      ),
      analogy(
        "Many angles share the same sine, like many people sharing a last name. The inverse function picks one official answer from a fixed range.",
      ),
      mistake("sin⁻¹ x is not 1/sin x. That's csc x."),
    ],
    definitions: [
      {
        term: "Arcsine",
        meaning: "sin⁻¹ x: the angle in [−π/2, π/2] whose sine is x.",
      },
      {
        term: "Arccosine",
        meaning: "cos⁻¹ x: the angle in [0, π] whose cosine is x.",
      },
      {
        term: "Arctangent",
        meaning: "tan⁻¹ x: the angle in (−π/2, π/2) whose tangent is x.",
      },
    ],
    videos: videos("3-9"),
    resources: res("3-9", [
      pauls(
        "Extras/AlgebraTrigReview/InverseTrig.aspx",
        "Inverse trig functions",
      ),
    ]),
  },

  // ------------------------------------------------------------------ 3.10
  {
    id: "3-10",
    code: "3.10",
    title: "Trigonometric Equations and Inequalities",
    summary:
      "Solve for the angle in one period first, then add multiples of the period to get every solution.",
    notes: [
      h("The method"),
      list(
        "Isolate the trig function.",
        "Find all solutions in one period (usually [0, 2π)). There are often two.",
        "For all solutions, add + 2πk (or + πk for tangent).",
      ),
      eq("2 sin θ + 1 = 0 → sin θ = −1/2 → θ = 7π/6, 11π/6", "in [0, 2π)"),
      eq(
        "4cos²θ = 3 → cos θ = ±√3/2 → θ = π/6, 5π/6, 7π/6, 11π/6",
        "don't forget the ±",
      ),
      h("Multiple angles"),
      p(
        "For sin(2θ) = 1 on [0, 2π), solve 2θ in [0, 4π): 2θ = π/2, 5π/2, so θ = π/4, 5π/4. Doubling the angle doubles the number of solutions.",
      ),
      h("Inequalities"),
      p(
        "Find where it equals, then use the graph or unit circle to see which intervals work. sin θ > 1/2 on [0, 2π) is π/6 < θ < 5π/6.",
      ),
      analogy(
        "A trig equation is like asking when a Ferris wheel seat is at a certain height. It's there twice each turn, and again every turn after.",
      ),
      mistake(
        "Dividing both sides by sin θ or cos θ can throw away solutions where it equals 0. Factor instead.",
      ),
    ],
    definitions: [
      {
        term: "General solution",
        meaning: "Every solution, written with + 2πk (or + πk), k an integer.",
      },
    ],
    videos: videos("3-10"),
    resources: res("3-10", [
      pauls(
        "Extras/AlgebraTrigReview/SolveTrigEqn.aspx",
        "Solving trig equations",
      ),
    ]),
  },

  // ------------------------------------------------------------------ 3.11
  {
    id: "3-11",
    code: "3.11",
    title: "The Secant, Cosecant, and Cotangent Functions",
    summary:
      "sec, csc and cot are reciprocals of cos, sin and tan. They have asymptotes wherever the original function is 0.",
    notes: [
      eq(
        "sec θ = 1/cos θ   csc θ = 1/sin θ   cot θ = 1/tan θ = cos θ/sin θ",
        "",
      ),
      list(
        "sec θ has asymptotes where cos θ = 0 (θ = π/2 + kπ); period 2π.",
        "csc θ has asymptotes where sin θ = 0 (θ = kπ); period 2π.",
        "cot θ has asymptotes where sin θ = 0; period π, and it's always decreasing between asymptotes.",
        "|sec θ| ≥ 1 and |csc θ| ≥ 1: they never land between −1 and 1.",
      ),
      eq("sec(π/3) = 1/cos(π/3) = 2", ""),
      analogy(
        "A reciprocal flips size: when cos is tiny, sec is huge. When cos is 1, sec is also 1.",
      ),
      mistake(
        "sec goes with cos and csc goes with sin, even though the letters seem crossed.",
      ),
    ],
    definitions: [
      { term: "Secant", meaning: "sec θ = 1/cos θ." },
      { term: "Cosecant", meaning: "csc θ = 1/sin θ." },
      { term: "Cotangent", meaning: "cot θ = cos θ/sin θ." },
    ],
    videos: videos("3-11"),
    resources: res("3-11"),
  },

  // ------------------------------------------------------------------ 3.12
  {
    id: "3-12",
    code: "3.12",
    title: "Equivalent Representations of Trigonometric Functions",
    summary:
      "Pythagorean, sum and double-angle identities rewrite trig expressions, which helps solve equations (FRQ 4).",
    notes: [
      h("Pythagorean identities"),
      eq("sin²θ + cos²θ = 1", "from x² + y² = 1"),
      eq("1 + tan²θ = sec²θ", "divide by cos²θ"),
      eq("1 + cot²θ = csc²θ", "divide by sin²θ"),
      h("Sum and difference"),
      eq("sin(α ± β) = sin α cos β ± cos α sin β", ""),
      eq("cos(α ± β) = cos α cos β ∓ sin α sin β", "note the sign flip"),
      h("Double angle"),
      eq("sin 2θ = 2 sin θ cos θ", ""),
      eq("cos 2θ = cos²θ − sin²θ = 2cos²θ − 1 = 1 − 2sin²θ", ""),
      h("Using them to solve"),
      p(
        "Rewrite so only one trig function appears, then factor. 2cos²θ + sin θ − 1 = 0 becomes 2(1 − sin²θ) + sin θ − 1 = 0, so 2sin²θ − sin θ − 1 = 0 and (2 sin θ + 1)(sin θ − 1) = 0.",
      ),
      analogy(
        "Identities are like converting units: 12 inches and 1 foot are the same length written differently. Pick the form that makes the problem easiest.",
      ),
      mistake(
        "sin(α + β) is not sin α + sin β. Check with α = β = π/2: sin π = 0, but 1 + 1 = 2.",
      ),
    ],
    definitions: [
      {
        term: "Identity",
        meaning:
          "An equation true for every input where both sides are defined.",
      },
    ],
    videos: videos("3-12"),
    resources: res("3-12", [
      pauls(
        "Extras/AlgebraTrigReview/TrigFormulas.aspx",
        "Trig formulas and identities",
      ),
    ]),
  },

  // ------------------------------------------------------------------ 3.13
  {
    id: "3-13",
    code: "3.13",
    title: "Trigonometry and Polar Coordinates",
    summary:
      "A polar point (r, θ) is a distance and a direction. Convert with x = r cos θ, y = r sin θ. Complex numbers have polar form too.",
    notes: [
      h("Polar coordinates"),
      p(
        "(r, θ): go out a distance r along the ray at angle θ. A negative r means go the opposite way.",
      ),
      eq("x = r cos θ, y = r sin θ", "polar → rectangular"),
      eq(
        "r² = x² + y², tan θ = y/x",
        "rectangular → polar (check the quadrant)",
      ),
      eq(
        "(4, 2π/3) → (−2, 2√3)",
        "x = 4 cos(2π/3) = −2, y = 4 sin(2π/3) = 2√3",
      ),
      h("Many names for one point"),
      p("(r, θ), (r, θ + 2π) and (−r, θ + π) are all the same point."),
      h("Complex numbers"),
      eq(
        "a + bi = r(cos θ + i sin θ)",
        "plot (a, b); r is the distance from the origin",
      ),
      analogy(
        "Rectangular coordinates are city-block directions (“3 east, 4 north”). Polar is pointing and saying “5 that way.”",
      ),
      mistake(
        "tan⁻¹(y/x) only gives angles in quadrants I and IV. For (−3, 3) the angle is 3π/4, not −π/4.",
      ),
    ],
    definitions: [
      {
        term: "Polar coordinates",
        meaning: "(r, θ): directed distance r from the origin at angle θ.",
      },
      {
        term: "Polar form of a complex number",
        meaning: "r(cos θ + i sin θ), with r = |a + bi|.",
      },
    ],
    videos: videos("3-13"),
    resources: res("3-13", [
      pauls("Problems/CalcII/PolarCoordinates.aspx", "Polar coordinates"),
    ]),
  },

  // ------------------------------------------------------------------ 3.14
  {
    id: "3-14",
    code: "3.14",
    title: "Polar Function Graphs",
    summary:
      "Graph r = f(θ) by thinking of r as a radius that changes as the angle sweeps around: circles, limaçons, cardioids and roses.",
    notes: [
      h("How to sketch"),
      p(
        "Make a table of θ and r, or graph r = f(θ) on rectangular axes first (θ across, r up). Then wrap it around the origin.",
      ),
      h("Common shapes"),
      list(
        "r = a: circle of radius a.",
        "r = a cos θ or r = a sin θ: a circle through the origin.",
        "r = a + b cos θ: a limaçon. If a = b it's a cardioid (heart shape); if |a| < |b| it has an inner loop.",
        "r = a cos(nθ): a rose. n odd gives n petals; n even gives 2n petals.",
      ),
      analogy(
        "A lighthouse beam sweeping around: r says how far the light reaches at each angle. Trace the tip of the beam to draw the graph.",
      ),
      mistake(
        "When r is negative, the point is plotted in the opposite direction, so it shows up across the origin.",
      ),
    ],
    definitions: [
      { term: "Limaçon", meaning: "r = a + b cos θ or r = a + b sin θ." },
      { term: "Rose curve", meaning: "r = a cos(nθ) or r = a sin(nθ)." },
    ],
    videos: videos("3-14"),
    resources: res("3-14"),
  },

  // ------------------------------------------------------------------ 3.15
  {
    id: "3-15",
    code: "3.15",
    title: "Rates of Change in Polar Functions",
    summary:
      "If r is positive and increasing, the point moves away from the origin; if r is positive and decreasing, it moves toward the origin.",
    notes: [
      h("Distance from the origin"),
      p(
        "The distance from the origin is |r|. So the question “is the curve getting farther away?” is the question “is |r| increasing?”",
      ),
      list(
        "r > 0 and increasing → moving away from the origin.",
        "r > 0 and decreasing → moving toward the origin.",
        "r < 0 and decreasing (more negative) → moving away.",
        "r < 0 and increasing (toward 0) → moving toward the origin.",
      ),
      h("Average rate of change"),
      eq(
        "AROC of r on [θ₁, θ₂] = (r(θ₂) − r(θ₁)) ÷ (θ₂ − θ₁)",
        "units: radius per radian",
      ),
      p("The maximum distance from the origin happens where |r| is largest."),
      analogy(
        "Walking around a pond while getting closer to or farther from the center pole: the angle is where you are around the pond, and r is your distance from the pole.",
      ),
      mistake(
        "A negative r that's decreasing means the distance is growing. Look at |r|, not just r.",
      ),
    ],
    definitions: [
      {
        term: "Rate of change of r",
        meaning: "How fast the distance from the origin changes as θ changes.",
      },
    ],
    videos: videos("3-15"),
    resources: res("3-15"),
  },
];

export const unit3ReviewVideos = moreVideos["review-3"] ?? [];

export const unit3Review = [...flippedReview("3a"), ...flippedReview("3b")];

export const unit3CollegeBoard = [
  releasedFrq(2026, 3, "a waterwheel (modeling a periodic context)"),
  releasedFrq(
    2025,
    3,
    "a vibrating guitar string (modeling a periodic context)",
  ),
  releasedFrq(2024, 3, "a rolling tire (modeling a periodic context)"),
  releasedFrq(
    2026,
    4,
    "symbolic manipulation, including tan²(3x) (no calculator)",
  ),
  releasedFrq(
    2024,
    4,
    "symbolic manipulation: exponential, log and trig (no calculator)",
  ),
  apClassroom(3),
];
