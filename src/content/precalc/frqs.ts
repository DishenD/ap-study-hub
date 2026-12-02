import type { Frq, FrqPart } from "@/lib/types";
import { fnGraph } from "./helpers";

// Original free-response questions in the four AP Precalculus formats (CED, Fall 2026).
// Each is worth 6 points, like the real exam:
//   FC  = Function Concepts (Q1, graphing calculator)
//   NPC = Modeling a Non-Periodic Context (Q2, graphing calculator)
//   PC  = Modeling a Periodic Context (Q3, no calculator)
//   SM  = Symbolic Manipulations (Q4, no calculator)
// Scoring guides follow the style of the College Board's published guidelines:
// one point per specific, checkable result. Calculator answers are given to three
// decimal places, as the exam requires. Every value was checked by computer.

const part = (
  label: string,
  prompt: string,
  points: string[],
  example: string,
): FrqPart => ({ label, prompt, points, example });
const base = {
  courseId: "precalc" as const,
  source: "Original AP-style FRQ, written for StudyHub",
  reviewStatus: "unreviewed" as const,
};

export const precalcFrqs: Frq[] = [
  // ======================================================== FC 1
  {
    ...base,
    id: "pc-frq-fc1",
    unitIds: ["unit-1", "unit-2"],
    type: "FC",
    title: "A table, a cubic and a composition",
    setup: [
      "The function g is given by g(x) = 0.5x³ − 2x² + x + 3. The function f is decreasing, and selected values of f are given in the table.",
    ],
    table: {
      headers: ["x", "0", "1", "2", "3", "4"],
      rows: [["f(x)", "16", "8", "4", "2", "1"]],
    },
    parts: [
      part(
        "A (i)",
        "The function h is given by h(x) = g(f(x)). Find the value of h(3) as a decimal approximation or show the work that leads to your answer.",
        ["h(3) = g(f(3)) = g(2) = 1."],
        "f(3) = 2 from the table, so h(3) = g(2) = 0.5(8) − 2(4) + 2 + 3 = 4 − 8 + 2 + 3 = 1.",
      ),
      part(
        "A (ii)",
        "Find all real zeros of g, or show the work that leads to your answer.",
        ["x ≈ −0.920 is the only real zero (with no other values listed)."],
        "Graphing y = 0.5x³ − 2x² + x + 3 shows one x-intercept, at x ≈ −0.920. The local minimum (≈ 0.792 near x = 2.387) is above the x-axis, so there are no others.",
      ),
      part(
        "B (i)",
        "Find all values of x for which g(x) = 2. Give decimal approximations.",
        ["x ≈ −0.481, x ≈ 1.311 and x ≈ 3.170 (all three, no extras)."],
        "Graph y = g(x) and y = 2 and find the intersections: x ≈ −0.481, 1.311 and 3.170.",
      ),
      part(
        "B (ii)",
        "Find f⁻¹(4). Explain why f⁻¹ exists.",
        [
          "f⁻¹(4) = 2, with the reason that f is decreasing (one-to-one), so it has an inverse.",
        ],
        "f is decreasing, so each output comes from exactly one input and f has an inverse. f(2) = 4, so f⁻¹(4) = 2.",
      ),
      part(
        "C",
        "Is f better modeled by a linear function or an exponential function? Give a reason based on the table, then write an expression for a function that fits all of the values in the table.",
        [
          "Exponential, with a reason: over equal-length input intervals the outputs change proportionally (each is ½ of the one before), while the differences are not constant.",
          "f(x) = 16(0.5)ˣ (or an equivalent expression).",
        ],
        "The differences are −8, −4, −2, −1 (not constant), but the ratios are all 8/16 = 4/8 = 2/4 = 1/2 = 0.5. Equal ratios over equal input intervals mean exponential. f(x) = 16(0.5)ˣ.",
      ),
    ],
  },

  // ======================================================== FC 2
  {
    ...base,
    id: "pc-frq-fc2",
    unitIds: ["unit-1"],
    type: "FC",
    title: "Features of a rational function",
    setup: ["The function r is given by r(x) = (2x² − 8)/(x² − x − 6)."],
    parts: [
      part(
        "A (i)",
        "Find all real zeros of r.",
        ["x = 2 only (x = −2 is excluded)."],
        "Factor: r(x) = 2(x − 2)(x + 2) / ((x − 3)(x + 2)). The numerator is 0 at x = 2 and x = −2, but x = −2 is not in the domain. The only zero is x = 2.",
      ),
      part(
        "A (ii)",
        "The graph of r has a hole. Find its coordinates.",
        ["(−2, 8/5), or (−2, 1.6)."],
        "(x + 2) cancels, so there is a hole at x = −2. Its y-value is 2(−2 − 2)/(−2 − 3) = −8/−5 = 8/5.",
      ),
      part(
        "B (i)",
        "Find lim_{x→3⁺} r(x). Explain your reasoning.",
        [
          "∞, with a reason: near x = 3 on the right the numerator is positive (about 2) and the denominator is a small positive number.",
        ],
        "After cancelling, r(x) = 2(x − 2)/(x − 3). For x slightly more than 3 the top is about 2 and the bottom is a tiny positive number, so r(x) → ∞.",
      ),
      part(
        "B (ii)",
        "Find lim_{x→∞} r(x). Explain your reasoning.",
        [
          "2, with a reason based on equal degrees: the ratio of leading terms is 2x²/x² = 2.",
        ],
        "The numerator and denominator have the same degree, so for large x, r(x) ≈ 2x²/x² = 2. The limit is 2 (horizontal asymptote y = 2).",
      ),
      part(
        "C",
        "(i) Solve r(x) = 3. (ii) Find all x for which r(x) < 0.",
        ["(i) x = 5.", "(ii) 2 < x < 3."],
        "(i) 2(x − 2)/(x − 3) = 3 gives 2x − 4 = 3x − 9, so x = 5. (x = 5 is in the domain.)\n(ii) 2(x − 2)/(x − 3) changes sign only at x = 2 and x = 3. Testing x = 2.5: 2(0.5)/(−0.5) = −2 < 0. Outside that interval it's positive (the hole at −2 doesn't change the sign). So 2 < x < 3.",
      ),
    ],
  },

  // ======================================================== FC 3
  {
    ...base,
    id: "pc-frq-fc3",
    unitIds: ["unit-2"],
    type: "FC",
    title: "A logarithm, an exponential and their inverse",
    setup: [
      "The functions f and g are given by f(x) = 2 ln(x + 3) − 1 and g(x) = e^(x/2).",
    ],
    parts: [
      part(
        "A (i)",
        "State the domain of f and the equation of its vertical asymptote.",
        ["Domain x > −3 and vertical asymptote x = −3 (both needed)."],
        "ln needs a positive argument: x + 3 > 0, so x > −3. The graph has a vertical asymptote at x = −3.",
      ),
      part(
        "A (ii)",
        "Find the value of f(g(0)) as a decimal approximation.",
        ["f(g(0)) = f(1) = 2 ln 4 − 1 ≈ 1.773."],
        "g(0) = e⁰ = 1, so f(g(0)) = f(1) = 2 ln 4 − 1 ≈ 1.773.",
      ),
      part(
        "B (i)",
        "Find an expression for f⁻¹(x).",
        ["f⁻¹(x) = e^((x + 1)/2) − 3 (or an equivalent expression)."],
        "Swap: x = 2 ln(y + 3) − 1. Then (x + 1)/2 = ln(y + 3), so y + 3 = e^((x + 1)/2) and y = e^((x + 1)/2) − 3.",
      ),
      part(
        "B (ii)",
        "Find the value of f⁻¹(1).",
        ["f⁻¹(1) = e − 3 ≈ −0.282."],
        "f⁻¹(1) = e^((1 + 1)/2) − 3 = e − 3 ≈ −0.282. Check: f(e − 3) = 2 ln e − 1 = 1.",
      ),
      part(
        "C",
        "(i) Find all values of x where f(x) = g(x). (ii) Which function, f or g, has the greater output for very large x? Explain using the behavior of logarithmic and exponential functions.",
        [
          "(i) x ≈ −0.622 and x ≈ 1.303.",
          "(ii) g, with a reason: exponential functions eventually grow faster than any logarithmic function (f grows ever more slowly).",
        ],
        "(i) Graph both and find the intersections: x ≈ −0.622 and x ≈ 1.303.\n(ii) g. As x increases, g keeps multiplying (by e^(1/2) per unit), while f grows by adding smaller and smaller amounts. So g(x) > f(x) for all x > 1.303.",
      ),
    ],
  },

  // ======================================================== NPC 1
  {
    ...base,
    id: "pc-frq-npc1",
    unitIds: ["unit-2"],
    type: "NPC",
    title: "Fish in a stocked lake",
    setup: [
      "A lake is stocked with fish. The number of fish t months after stocking is modeled by P(t) = abᵗ, where a and b are positive constants. One month after stocking there are 600 fish, and four months after stocking there are 2,025 fish.",
    ],
    parts: [
      part(
        "A (i)",
        "Use the given data to write two equations that can be used to find a and b. Then find a and b.",
        ["Equations 600 = ab and 2025 = ab⁴, with a = 400 and b = 1.5."],
        "600 = ab and 2025 = ab⁴. Dividing: b³ = 2025/600 = 3.375, so b = 1.5. Then a = 600/1.5 = 400. P(t) = 400(1.5)ᵗ.",
      ),
      part(
        "A (ii)",
        "Rewrite P in the form P(t) = ae^(kt). Give k to three decimal places.",
        ["P(t) = 400e^(0.405t) (k = ln 1.5 ≈ 0.405)."],
        "1.5ᵗ = e^(t ln 1.5), and ln 1.5 ≈ 0.405. So P(t) = 400e^(0.405t).",
      ),
      part(
        "B (i)",
        "Find the average rate of change of P from t = 1 to t = 4. Show your work.",
        ["(2025 − 600)/(4 − 1) = 475."],
        "(P(4) − P(1)) ÷ (4 − 1) = (2025 − 600) ÷ 3 = 475.",
      ),
      part(
        "B (ii)",
        "Interpret the meaning of your answer to (B)(i) in the context of the problem.",
        [
          "Interpretation with units and interval: from month 1 to month 4, the fish population increased by an average of 475 fish per month.",
        ],
        "From 1 to 4 months after stocking, the number of fish grew at an average rate of 475 fish per month.",
      ),
      part(
        "C",
        "(i) Use the model to find the time t when the lake has 5,000 fish. (ii) Explain why the model may not be appropriate for large values of t.",
        [
          "(i) t ≈ 6.229 months.",
          "(ii) A valid limitation tied to the context: the model grows without bound, but a lake has limited food and space, so the population cannot keep growing exponentially.",
        ],
        "(i) 400(1.5)ᵗ = 5000 → 1.5ᵗ = 12.5 → t = ln 12.5 ÷ ln 1.5 ≈ 6.229 months.\n(ii) The model says the number of fish keeps multiplying by 1.5 every month forever. A real lake only has room and food for a limited number of fish, so growth must slow down eventually.",
      ),
    ],
  },

  // ======================================================== NPC 2
  {
    ...base,
    id: "pc-frq-npc2",
    unitIds: ["unit-1"],
    type: "NPC",
    title: "A song's weekly plays",
    setup: [
      "A new song's weekly plays, in thousands, t weeks after release are modeled by a quadratic function D(t) = at² + bt + c. The song had 10 thousand plays in its release week (t = 0), 18 thousand at t = 2 and 10 thousand at t = 6.",
    ],
    parts: [
      part(
        "A (i)",
        "Write a system of equations that can be used to find a, b and c. Then find a, b and c.",
        [
          "A correct system (c = 10, 4a + 2b + c = 18, 36a + 6b + c = 10) with a = −1, b = 6, c = 10.",
        ],
        "D(0) = c = 10. D(2): 4a + 2b + 10 = 18 → 4a + 2b = 8. D(6): 36a + 6b + 10 = 10 → 36a + 6b = 0 → b = −6a. Then 4a − 12a = 8 → a = −1, b = 6. D(t) = −t² + 6t + 10.",
      ),
      part(
        "A (ii)",
        "According to the model, in which week are plays highest, and how many thousand plays are there that week?",
        ["t = 3 with D(3) = 19 thousand plays."],
        "The vertex is at t = −6/(2·(−1)) = 3, and D(3) = −9 + 18 + 10 = 19 thousand plays.",
      ),
      part(
        "B (i)",
        "Find the average rate of change of D on 0 ≤ t ≤ 2 and on 2 ≤ t ≤ 6. Include units.",
        [
          "4 thousand plays per week and −2 thousand plays per week (both, with units).",
        ],
        "[0, 2]: (18 − 10)/2 = 4 thousand plays per week. [2, 6]: (10 − 18)/4 = −2 thousand plays per week.",
      ),
      part(
        "B (ii)",
        "Use your answers to (B)(i) to explain whether the graph of D is concave up or concave down.",
        [
          "Concave down, because the average rates of change decrease over consecutive intervals (4 then −2).",
        ],
        "The average rate of change goes from 4 to −2 as t increases, so the rate of change is decreasing. That means the graph is concave down (as expected with a = −1 < 0).",
      ),
      part(
        "C",
        "(i) According to the model, when do weekly plays drop to 0? (ii) Based on (C)(i), give a domain on which the model is reasonable, and explain one limitation of the model.",
        [
          "(i) t ≈ 7.359 weeks.",
          "(ii) Domain 0 ≤ t ≤ 7.359 (or similar), with a limitation: after that the model gives negative plays, which is impossible; real songs usually keep a small number of plays instead of dropping to exactly 0.",
        ],
        "(i) −t² + 6t + 10 = 0 → t = 3 + √19 ≈ 7.359 weeks (the other root is negative).\n(ii) 0 ≤ t ≤ 7.359. Beyond that the model predicts negative plays, which can't happen; in reality plays would level off near some small number rather than fall to zero.",
      ),
    ],
  },

  // ======================================================== NPC 3
  {
    ...base,
    id: "pc-frq-npc3",
    unitIds: ["unit-2"],
    type: "NPC",
    title: "Typing speed with practice",
    setup: [
      "A student's typing speed, in words per minute (wpm), after t weeks of practice is modeled by W(t) = a + b ln(t + 1). At t = 0 the student types 20 wpm, and after 3 weeks the student types 38 wpm.",
    ],
    parts: [
      part(
        "A",
        "Find the values of a and b. Show the work that leads to your answers.",
        ["a = 20 (from W(0) = a + b ln 1 = a).", "b = 18/ln 4 ≈ 12.984."],
        "W(0) = a + b ln 1 = a = 20. W(3) = 20 + b ln 4 = 38, so b = 18/ln 4 ≈ 12.984.",
      ),
      part(
        "B (i)",
        "Find the average rate of change of W from t = 3 to t = 10. Include units.",
        ["≈ 1.876 wpm per week (W(10) ≈ 51.135)."],
        "W(10) = 20 + 12.984 ln 11 ≈ 51.135. AROC = (51.135 − 38)/7 ≈ 1.876 wpm per week.",
      ),
      part(
        "B (ii)",
        "The average rate of change of W from t = 0 to t = 3 is 6 wpm per week. What do the two average rates of change tell you about the student's progress?",
        [
          "The student keeps improving, but more slowly: the average rate of change decreased (6 to 1.876), so W is increasing and concave down.",
        ],
        "Both rates are positive, so the student is still getting faster. But the rate dropped from 6 to about 1.876 wpm per week, so improvement is slowing down, as a logarithmic model predicts.",
      ),
      part(
        "C",
        "(i) According to the model, after how many weeks will the student type 60 wpm? (ii) Describe one limitation of using this model to predict typing speeds far in the future.",
        [
          "(i) t ≈ 20.773 weeks.",
          "(ii) A valid limitation: the model's output keeps increasing without bound, but human typing speed has a physical upper limit.",
        ],
        "(i) 20 + 12.984 ln(t + 1) = 60 → ln(t + 1) = 40/12.984 ≈ 3.081 → t = e^3.081 − 1 ≈ 20.773 weeks.\n(ii) Logarithmic functions are unbounded, so the model predicts speeds that keep growing forever, even 200 wpm after enough years. Real typing speed levels off.",
      ),
    ],
  },

  // ======================================================== PC 1
  {
    ...base,
    id: "pc-frq-pc1",
    unitIds: ["unit-3"],
    type: "PC",
    title: "A windmill blade",
    setup: [
      "The hub of a windmill is 40 feet above the ground. The tip of one blade is 15 feet from the hub, and the blade turns at a constant rate, making one full revolution every 6 seconds. At t = 0 the tip is at its highest point. The sinusoidal function h gives the height of the tip, in feet, t seconds after t = 0.",
      "Over 0 ≤ t ≤ 6, the points F, G, J, K and P are, in order, a maximum, a midline crossing, a minimum, a midline crossing and a maximum of h.",
    ],
    graph: fnGraph({
      xLabel: "t (seconds)",
      yLabel: "h (feet)",
      xMin: 0,
      xMax: 6,
      yMin: 0,
      yMax: 60,
      xStep: 1,
      yStep: 10,
      fns: [(t) => 15 * Math.cos((Math.PI * t) / 3) + 40],
      dashed: { y: [40] },
    }),
    parts: [
      part(
        "A",
        "Give the coordinates of F, G, J, K and P.",
        [
          "Max and min points: F(0, 55), J(3, 25), P(6, 55).",
          "Midline points: G(1.5, 40), K(4.5, 40).",
        ],
        "Highest = 40 + 15 = 55, lowest = 40 − 15 = 25, midline 40. A full cycle is 6 s, so the key points come every 1.5 s: F(0, 55), G(1.5, 40), J(3, 25), K(4.5, 40), P(6, 55).",
      ),
      part(
        "B",
        "The function h can be written in the form h(t) = a sin(b(t + c)) + d. Find values of a, b, c and d.",
        [
          "a = 15 and d = 40.",
          "b = π/3 and c = 1.5 (or another c that gives a maximum at t = 0, such as 1.5 + 6k).",
        ],
        "Amplitude a = 15, midline d = 40, b = 2π/6 = π/3. For a maximum at t = 0 we need (π/3)(0 + c) = π/2, so c = 1.5. h(t) = 15 sin((π/3)(t + 1.5)) + 40.",
      ),
      part(
        "C (i)",
        "On the interval from G to J, is h increasing or decreasing? Is the rate of change of h increasing or decreasing? Give a reason for your answer.",
        [
          "Decreasing, and the rate of change is increasing, with a reason: between G and J the graph is below the midline, so it is concave up.",
        ],
        "From G (midline) to J (minimum), the tip is going down, so h is decreasing. That part of the graph is below the midline and concave up, so the rate of change is increasing (negative, but getting closer to 0 as the tip slows near the bottom).",
      ),
      part(
        "C (ii)",
        "Find all times t in 0 ≤ t ≤ 6 when the tip is 47.5 feet above the ground.",
        ["t = 1 and t = 5."],
        "h(t) = 15 cos(πt/3) + 40 (equivalent to the form in B). 15 cos(πt/3) = 7.5 → cos(πt/3) = 1/2 → πt/3 = π/3 or 5π/3 → t = 1 or t = 5.",
      ),
    ],
  },

  // ======================================================== PC 2
  {
    ...base,
    id: "pc-frq-pc2",
    unitIds: ["unit-3"],
    type: "PC",
    title: "Tides at a harbor",
    setup: [
      "The depth of water at a harbor varies periodically. The depth is 8 feet at t = 0 hours and rising. The first high tide, 12 feet, is at t = 3 hours, and the next low tide, 4 feet, is at t = 9 hours. The sinusoidal function D gives the depth in feet t hours after t = 0.",
      "The points F, G, J, K and P are, in order, the high tide at t = 3 and the next four points where D reaches a midline value, a minimum, a midline value and a maximum.",
    ],
    parts: [
      part(
        "A",
        "Give the coordinates of F, G, J, K and P.",
        [
          "Max and min points: F(3, 12), J(9, 4), P(15, 12).",
          "Midline points: G(6, 8), K(12, 8).",
        ],
        "High to low tide takes 6 hours, which is half a period, so the period is 12. Key points are 3 hours apart: F(3, 12), G(6, 8), J(9, 4), K(12, 8), P(15, 12).",
      ),
      part(
        "B",
        "The function D can be written in the form D(t) = a sin(b(t + c)) + d. Find values of a, b, c and d.",
        [
          "a = 4 and d = 8.",
          "b = π/6 and c = 0 (or any c that is a multiple of 12).",
        ],
        "Amplitude (12 − 4)/2 = 4, midline (12 + 4)/2 = 8, b = 2π/12 = π/6. At t = 0 the depth is on the midline and rising, which is exactly where sine starts, so c = 0: D(t) = 4 sin(πt/6) + 8.",
      ),
      part(
        "C (i)",
        "On the interval from J to K, is D increasing or decreasing? Is the rate of change of D increasing or decreasing? Give a reason for your answer.",
        [
          "Increasing, and the rate of change is increasing, with a reason: from J to K the graph is below the midline, so it is concave up.",
        ],
        "From the low tide J to the midline K, the water is rising, so D is increasing. That part is below the midline and concave up, so the rate of change is increasing: the water rises faster and faster until it passes the midline.",
      ),
      part(
        "C (ii)",
        "A boat needs at least 10 feet of water. Find all times t in 0 ≤ t ≤ 12 when the depth is at least 10 feet.",
        ["1 ≤ t ≤ 5."],
        "4 sin(πt/6) + 8 ≥ 10 → sin(πt/6) ≥ 1/2 → π/6 ≤ πt/6 ≤ 5π/6 → 1 ≤ t ≤ 5.",
      ),
    ],
  },

  // ======================================================== PC 3
  {
    ...base,
    id: "pc-frq-pc3",
    unitIds: ["unit-3"],
    type: "PC",
    title: "A mass on a spring",
    setup: [
      "A mass hangs from a spring and bounces up and down. The function d gives the height of the mass above the floor, in centimeters, t seconds after t = 0. At t = 0 the mass is at its lowest point, 20 cm above the floor. It first reaches its highest point, 50 cm, at t = 0.8 seconds. The function d is sinusoidal.",
      "Over 0 ≤ t ≤ 1.6, the points F, G, J, K and P are, in order, a minimum, a midline crossing, a maximum, a midline crossing and a minimum of d.",
    ],
    parts: [
      part(
        "A",
        "Give the coordinates of F, G, J, K and P.",
        [
          "Max and min points: F(0, 20), J(0.8, 50), P(1.6, 20).",
          "Midline points: G(0.4, 35), K(1.2, 35).",
        ],
        "Lowest to highest is half a period, so the period is 1.6 s and points are 0.4 s apart. Midline (20 + 50)/2 = 35. F(0, 20), G(0.4, 35), J(0.8, 50), K(1.2, 35), P(1.6, 20).",
      ),
      part(
        "B",
        "The function d can be written in the form d(t) = a sin(b(t + c)) + d₀. Find values of a, b, c and d₀.",
        [
          "a = 15 and d₀ = 35 (or a = −15 with a matching c).",
          "b = 5π/4 and c = −0.4 (or another c consistent with a: for example a = −15, c = 0.4).",
        ],
        "Amplitude 15, midline 35, b = 2π/1.6 = 5π/4. The graph crosses the midline going up at t = 0.4, which is where sine starts, so the shift is 0.4 right: c = −0.4. d(t) = 15 sin((5π/4)(t − 0.4)) + 35.",
      ),
      part(
        "C (i)",
        "On the interval from G to J, is d increasing or decreasing? Is the rate of change of d increasing or decreasing? Give a reason for your answer.",
        [
          "Increasing, and the rate of change is decreasing, with a reason: the graph is above the midline there, so it is concave down.",
        ],
        "From the midline G up to the top J, the mass rises, so d is increasing. Above the midline the graph is concave down, so the rate of change is decreasing: the mass slows as it nears the top.",
      ),
      part(
        "C (ii)",
        "Without finding exact values, decide whether the average rate of change of d on 0 ≤ t ≤ 0.2 is greater than, less than, or equal to the average rate of change on 0.2 ≤ t ≤ 0.4. Explain your reasoning.",
        [
          "Less than, with a reason: on 0 ≤ t ≤ 0.4 the graph is increasing and concave up (below the midline), so the rate of change is increasing and the later interval has the greater average rate of change.",
        ],
        "Less than. From F to G the mass is speeding up as it rises toward the midline (concave up, rate of change increasing). So it climbs farther in the second 0.2 s than in the first, and the average rate of change on [0, 0.2] is less than on [0.2, 0.4].",
      ),
    ],
  },

  // ======================================================== SM 1
  {
    ...base,
    id: "pc-frq-sm1",
    unitIds: ["unit-2", "unit-3"],
    type: "SM",
    title: "Logs, exponentials and a trig equation",
    setup: [
      "Answer each part without a calculator. Give exact answers and show the work that leads to them.",
    ],
    parts: [
      part(
        "A (i)",
        "Solve log₂(x + 6) − log₂ x = 2 for x.",
        ["x = 2."],
        "log₂((x + 6)/x) = 2, so (x + 6)/x = 4 → x + 6 = 4x → x = 2. Check: log₂ 8 − log₂ 2 = 3 − 1 = 2. ✓",
      ),
      part(
        "A (ii)",
        "Solve e^(2x) − 5eˣ + 6 = 0 for x.",
        ["x = ln 2 and x = ln 3."],
        "Let u = eˣ: u² − 5u + 6 = (u − 2)(u − 3) = 0. eˣ = 2 → x = ln 2; eˣ = 3 → x = ln 3.",
      ),
      part(
        "B (i)",
        "For x > 0, rewrite 3 log x − log(x²) + log 5 as a single logarithm.",
        ["log(5x)."],
        "3 log x − 2 log x + log 5 = log x + log 5 = log(5x).",
      ),
      part(
        "B (ii)",
        "Rewrite 8^(x/3) · 4^(x − 1) as a single power of 2.",
        ["2^(3x − 2)."],
        "8^(x/3) = 2ˣ and 4^(x − 1) = 2^(2x − 2). Multiply: 2^(x + 2x − 2) = 2^(3x − 2).",
      ),
      part(
        "C (i)",
        "Solve 2sin²x − sin x − 1 = 0 for 0 ≤ x < 2π.",
        ["x = π/2, 7π/6 and 11π/6 (all three, no extras)."],
        "(2 sin x + 1)(sin x − 1) = 0. sin x = 1 → x = π/2. sin x = −1/2 → x = 7π/6 or 11π/6.",
      ),
      part(
        "C (ii)",
        "Rewrite cos x · tan x + sin x as a single term involving sin x, where tan x is defined.",
        ["2 sin x."],
        "cos x · (sin x / cos x) = sin x, so the expression is sin x + sin x = 2 sin x.",
      ),
    ],
  },

  // ======================================================== SM 2
  {
    ...base,
    id: "pc-frq-sm2",
    unitIds: ["unit-2", "unit-3"],
    type: "SM",
    title: "Solving, expanding and rewriting",
    setup: [
      "Answer each part without a calculator. Give exact answers and show the work that leads to them.",
    ],
    parts: [
      part(
        "A (i)",
        "Solve 5^(2x − 1) = 125 for x.",
        ["x = 2."],
        "125 = 5³, so 2x − 1 = 3 and x = 2.",
      ),
      part(
        "A (ii)",
        "Solve ln x + ln(x − 3) = ln 10 for x.",
        ["x = 5 only (x = −2 rejected because it is not in the domain)."],
        "ln(x(x − 3)) = ln 10 → x² − 3x − 10 = 0 → (x − 5)(x + 2) = 0. x = −2 makes ln x undefined, so x = 5.",
      ),
      part(
        "B (i)",
        "For x > 0 and y > 0, rewrite log₂(8x³/√y) as a sum and difference of logarithms with no exponents or roots inside the logs.",
        ["3 + 3 log₂ x − ½ log₂ y."],
        "log₂ 8 + log₂ x³ − log₂ y^(1/2) = 3 + 3 log₂ x − ½ log₂ y.",
      ),
      part(
        "B (ii)",
        "The function f is given by f(x) = 2 · 3^(x + 2). Rewrite f(x) in the form abˣ.",
        ["f(x) = 18 · 3ˣ."],
        "3^(x + 2) = 9 · 3ˣ, so f(x) = 2 · 9 · 3ˣ = 18 · 3ˣ.",
      ),
      part(
        "C (i)",
        "Solve tan²(2x) = 1 for 0 ≤ x < π.",
        ["x = π/8, 3π/8, 5π/8 and 7π/8 (all four, no extras)."],
        "tan(2x) = ±1. With 0 ≤ 2x < 2π: 2x = π/4, 3π/4, 5π/4, 7π/4. Divide by 2: x = π/8, 3π/8, 5π/8, 7π/8.",
      ),
      part(
        "C (ii)",
        "Rewrite sin(2x)/(1 + cos(2x)) in terms of a single trigonometric function of x, where the expression is defined.",
        ["tan x."],
        "sin 2x = 2 sin x cos x and 1 + cos 2x = 1 + (2cos²x − 1) = 2cos²x. So the quotient is (2 sin x cos x)/(2cos²x) = sin x / cos x = tan x.",
      ),
    ],
  },

  // ======================================================== SM 3
  {
    ...base,
    id: "pc-frq-sm3",
    unitIds: ["unit-2", "unit-3"],
    type: "SM",
    title: "An inverse, exact values and a cosine equation",
    setup: [
      "Answer each part without a calculator. Give exact answers and show the work that leads to them.",
    ],
    parts: [
      part(
        "A (i)",
        "Solve 3e^(0.5x) − 4 = 11 for x.",
        ["x = 2 ln 5."],
        "3e^(0.5x) = 15 → e^(0.5x) = 5 → 0.5x = ln 5 → x = 2 ln 5.",
      ),
      part(
        "A (ii)",
        "The function f is given by f(x) = 4 + log₂(x − 1). Find an expression for f⁻¹(x).",
        ["f⁻¹(x) = 2^(x − 4) + 1."],
        "Swap: x = 4 + log₂(y − 1) → x − 4 = log₂(y − 1) → y − 1 = 2^(x − 4) → y = 2^(x − 4) + 1.",
      ),
      part(
        "B (i)",
        "Rewrite (√e)^(4x) · e^(−x) in the form e^(kx).",
        ["e^x (k = 1)."],
        "(√e)^(4x) = (e^(1/2))^(4x) = e^(2x). Then e^(2x) · e^(−x) = e^x.",
      ),
      part(
        "B (ii)",
        "Find the exact value of log₄ 32.",
        ["5/2."],
        "32 = 2⁵ and 4 = 2², so 4^(5/2) = 2⁵ = 32. log₄ 32 = 5/2.",
      ),
      part(
        "C (i)",
        "Solve 2cos²θ − cos θ − 1 = 0 for 0 ≤ θ < 2π.",
        ["θ = 0, 2π/3 and 4π/3 (all three, no extras)."],
        "(2 cos θ + 1)(cos θ − 1) = 0. cos θ = 1 → θ = 0. cos θ = −1/2 → θ = 2π/3 or 4π/3.",
      ),
      part(
        "C (ii)",
        "Rewrite csc θ − sin θ as a product of two trigonometric functions, where it is defined.",
        ["cos θ · cot θ (or an equivalent product, such as cos²θ · csc θ)."],
        "csc θ − sin θ = 1/sin θ − sin θ = (1 − sin²θ)/sin θ = cos²θ/sin θ = cos θ · (cos θ/sin θ) = cos θ · cot θ.",
      ),
    ],
  },
];
