import type { Lesson } from "@/lib/types";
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

// AP Precalculus, Unit 1 — Polynomial and Rational Functions (30–40% of the
// multiple-choice section). Topic numbers and wording follow the CED (Fall 2026).

const res = (topic: string, extra: ReturnType<typeof pauls>[] = []) => [
  ...flippedPractice(topic),
  ...extra,
  khan(1),
  desmos,
  textbook(
    "Chapter 3 covers polynomial and rational functions; Chapter 1 covers functions and transformations.",
  ),
  ced,
];
const videos = (topic: string) => [
  ...flippedVideos(topic),
  ...(moreVideos[topic] ?? []),
];

export const unit1Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 1.1
  {
    id: "1-1",
    code: "1.1",
    title: "Change in Tandem",
    summary:
      "A function pairs each input with exactly one output. Reading a function means asking how the outputs change as the inputs increase: up or down, and bending which way.",
    notes: [
      h("What a function is"),
      p(
        "A function maps each input value to exactly one output value. The inputs make up the domain and the outputs make up the range. The input is the independent variable and the output is the dependent variable.",
      ),
      analogy(
        "A vending machine is a function: press B4 and you always get the same snack. If pressing B4 sometimes gave chips and sometimes gave a cookie, it wouldn't be a function. Two different buttons giving the same snack is fine.",
      ),
      h("Increasing and decreasing"),
      list(
        "Increasing on an interval: as x goes up, f(x) always goes up. For a < b in the interval, f(a) < f(b).",
        "Decreasing on an interval: as x goes up, f(x) always goes down. For a < b, f(a) > f(b).",
        "Always read a graph left to right, the way the inputs increase.",
      ),
      h("Concavity: how the graph bends"),
      list(
        "Concave up: the rate of change is increasing. The graph bends like a cup (∪).",
        "Concave down: the rate of change is decreasing. The graph bends like a frown (∩).",
        "A graph can be increasing and concave down at the same time, like a car still speeding up but less and less each second.",
      ),
      h("Zeros"),
      p(
        "The zeros of f are the inputs where f(x) = 0. They're the x-intercepts of the graph.",
      ),
      h("Reading a table"),
      p(
        "Look at the differences between outputs for equally spaced inputs. If the differences are all positive, f is increasing. If the differences themselves are growing, the rate of change is increasing, so the graph is concave up.",
      ),
      mistake(
        "Concave down doesn't mean decreasing. Concavity is about whether the rate of change is going up or down, not whether the function is.",
      ),
    ],
    definitions: [
      {
        term: "Function",
        meaning:
          "A rule that maps each input value to exactly one output value.",
      },
      { term: "Domain", meaning: "The set of input values of a function." },
      { term: "Range", meaning: "The set of output values of a function." },
      {
        term: "Increasing",
        meaning:
          "On an interval, if a < b then f(a) < f(b): outputs rise as inputs rise.",
      },
      {
        term: "Concave up / concave down",
        meaning:
          "The rate of change is increasing / decreasing on the interval.",
      },
      { term: "Zero", meaning: "An input x where f(x) = 0 (an x-intercept)." },
    ],
    videos: videos("1-1"),
    resources: res("1-1", [
      pauls("Problems/Alg/Graphing_Functions.aspx", "Graphing functions"),
    ]),
  },

  // ------------------------------------------------------------------ 1.2
  {
    id: "1-2",
    code: "1.2",
    title: "Rates of Change",
    summary:
      "The average rate of change is the slope between two points. The rate of change at a point can be estimated with tiny intervals around it.",
    notes: [
      h("Average rate of change (AROC)"),
      eq(
        "AROC on [a, b] = (f(b) − f(a)) ÷ (b − a)",
        "The change in output divided by the change in input",
      ),
      p(
        "It's the constant rate that would produce the same total change over the interval. On a graph it's the slope of the secant line through (a, f(a)) and (b, f(b)).",
      ),
      analogy(
        "If you drive 120 miles in 2 hours, your average speed is 60 mph, even if you sat in traffic for part of it. The average rate of change hides what happened in between and only compares the start and the end.",
      ),
      h("Rate of change at a point"),
      p(
        "You can't divide by zero to get the rate at a single point, so you estimate it with the AROC over a very small interval that contains the point, such as [2, 2.001].",
      ),
      h("What the sign tells you"),
      list(
        "Positive rate: the quantities move the same way (one rises, the other rises).",
        "Negative rate: they move opposite ways (one rises, the other falls).",
      ),
      h("Units"),
      p(
        "The units of a rate are output units per input unit, such as gallons per minute. On free-response questions, units are often worth a point.",
      ),
      mistake(
        "Subtract in the same order on top and bottom: f(b) − f(a) over b − a. Mixing the order flips the sign.",
      ),
    ],
    definitions: [
      {
        term: "Average rate of change",
        meaning:
          "(f(b) − f(a)) ÷ (b − a): the slope of the secant line on [a, b].",
      },
      {
        term: "Secant line",
        meaning: "A line through two points on a graph.",
      },
      {
        term: "Rate of change at a point",
        meaning:
          "How fast the output is changing at one input, estimated with AROCs on smaller and smaller intervals.",
      },
    ],
    videos: videos("1-2"),
    resources: res("1-2"),
  },

  // ------------------------------------------------------------------ 1.3
  {
    id: "1-3",
    code: "1.3",
    title: "Rates of Change in Linear and Quadratic Functions",
    summary:
      "Linear functions have a constant rate of change. Quadratics have average rates of change that change at a constant rate.",
    notes: [
      h("Linear: constant AROC"),
      p(
        "For a linear function, the AROC is the same on every interval: it's the slope. Over equal-length intervals the AROCs change at a rate of zero.",
      ),
      h("Quadratic: AROCs change linearly"),
      p(
        "For a quadratic, the AROCs over consecutive equal-length intervals form a linear pattern. They go up (or down) by the same amount each time. That constant change is what the second differences in a table measure.",
      ),
      eq("f(x) = x²: values 0, 1, 4, 9, 16", "first differences 1, 3, 5, 7"),
      eq("second differences 2, 2, 2", "constant, so quadratic"),
      analogy(
        "A ball rolling down a ramp: each second it covers more ground than the second before, by the same extra amount. Distance is quadratic in time; the speed (the rate) grows linearly.",
      ),
      h("Concavity from AROCs"),
      list(
        "AROCs increasing over equal intervals → concave up.",
        "AROCs decreasing over equal intervals → concave down.",
        "For a quadratic ax² + bx + c: a > 0 means concave up everywhere; a < 0 means concave down everywhere.",
      ),
      mistake(
        "Differences only tell you the pattern when the inputs are equally spaced. If x jumps 1, then 2, then 1, recompute AROCs instead.",
      ),
    ],
    definitions: [
      {
        term: "First differences",
        meaning:
          "Changes between consecutive outputs for equally spaced inputs.",
      },
      {
        term: "Second differences",
        meaning:
          "Changes between consecutive first differences. Constant and nonzero means quadratic.",
      },
    ],
    videos: videos("1-3"),
    resources: res("1-3"),
  },

  // ------------------------------------------------------------------ 1.4
  {
    id: "1-4",
    code: "1.4",
    title: "Polynomial Functions and Rates of Change",
    summary:
      "Polynomials turn at local maximums and minimums, and change how they bend at points of inflection.",
    notes: [
      h("Polynomial vocabulary"),
      eq(
        "p(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀",
        "Degree n, leading term aₙxⁿ, leading coefficient aₙ",
      ),
      h("Extrema"),
      list(
        "Local (relative) maximum: where p switches from increasing to decreasing.",
        "Local minimum: where p switches from decreasing to increasing.",
        "Global (absolute) maximum: a local maximum that is bigger than every other output.",
        "On a restricted domain, an included endpoint can also be a local max or min.",
      ),
      p(
        "Between any two distinct real zeros of a polynomial there must be at least one local max or min, because the graph has to turn around to come back to zero.",
      ),
      analogy(
        "Hiking a trail: every peak is a local maximum and every valley is a local minimum. The highest peak on the whole trail is the absolute maximum.",
      ),
      h("Even degree vs. odd degree"),
      list(
        "Even degree: has a global max or a global min (both ends go the same way). For a quadratic it's at the vertex.",
        "Odd degree: the ends go opposite ways, so there's no global max or min on all reals.",
      ),
      h("Points of inflection"),
      p(
        "A point of inflection is where the graph changes concavity, from concave up to concave down or the reverse. That's where the rate of change switches from increasing to decreasing (or back).",
      ),
      mistake(
        "A local max is an output value (the height), found at an input. “The maximum is 5 at x = 2” — keep the two straight.",
      ),
    ],
    definitions: [
      {
        term: "Degree",
        meaning: "The highest power of x with a nonzero coefficient.",
      },
      {
        term: "Local maximum / minimum",
        meaning:
          "An output where the function changes from increasing to decreasing / decreasing to increasing.",
      },
      {
        term: "Global (absolute) extremum",
        meaning: "The greatest or least output over the whole domain.",
      },
      {
        term: "Point of inflection",
        meaning: "A point where the graph changes concavity.",
      },
    ],
    videos: videos("1-4"),
    resources: res("1-4"),
  },

  // ------------------------------------------------------------------ 1.5
  {
    id: "1-5",
    code: "1.5",
    title: "Polynomial Functions and Complex Zeros",
    summary:
      "A degree-n polynomial has exactly n complex zeros counting multiplicity. Non-real zeros come in conjugate pairs, and even/odd symmetry shows up in the formula.",
    notes: [
      h("Zeros and factors"),
      p(
        "If a is a real zero of p, then (x − a) is a factor of p, and the graph crosses or touches the x-axis at (a, 0). The reverse is true too.",
      ),
      h("Multiplicity"),
      list(
        "If (x − a) appears n times, the zero a has multiplicity n.",
        "Odd multiplicity: the graph crosses the x-axis (the sign changes).",
        "Even multiplicity: the graph touches the x-axis and turns back (it's tangent there; the sign stays the same).",
      ),
      analogy(
        "Think of the x-axis as a road. A zero with odd multiplicity is a car that drives across. A zero with even multiplicity is a car that pulls up to the curb and backs away without crossing.",
      ),
      h("Counting zeros"),
      p(
        "A polynomial of degree n has exactly n complex zeros, counting multiplicity. If a + bi is a zero (with real coefficients), so is a − bi. So a cubic always has at least one real zero.",
      ),
      h("Finding the degree from a table"),
      p(
        "With equally spaced inputs, take differences again and again. The degree is the first level at which the differences are constant: constant 3rd differences means a cubic.",
      ),
      h("Even and odd functions"),
      list(
        "Even: f(−x) = f(x). Symmetric over the y-axis. Example: x⁴ − 3x².",
        "Odd: f(−x) = −f(x). Symmetric about the origin. Example: x³ − 5x.",
        "Many functions are neither, like x² + x.",
      ),
      h("Polynomial inequalities"),
      p(
        "To solve p(x) > 0, find the real zeros, mark them on a number line, and test the sign on each interval between them.",
      ),
      mistake(
        "“Even function” has nothing to do with having an even number of zeros. It's about symmetry: check f(−x).",
      ),
    ],
    definitions: [
      {
        term: "Multiplicity",
        meaning: "How many times a factor (x − a) is repeated.",
      },
      {
        term: "Complex conjugate",
        meaning:
          "a − bi is the conjugate of a + bi. Non-real zeros of real polynomials come in conjugate pairs.",
      },
      {
        term: "Even function",
        meaning: "f(−x) = f(x); symmetric over the y-axis.",
      },
      {
        term: "Odd function",
        meaning: "f(−x) = −f(x); symmetric about the origin.",
      },
    ],
    videos: videos("1-5"),
    resources: res("1-5", [
      pauls(
        "Problems/Alg/ZeroesOfPolynomials.aspx",
        "Zeroes/roots of polynomials",
      ),
      pauls(
        "Problems/Alg/FindingZeroesOfPolynomials.aspx",
        "Finding zeroes of polynomials",
      ),
    ]),
  },

  // ------------------------------------------------------------------ 1.6
  {
    id: "1-6",
    code: "1.6",
    title: "Polynomial Functions and End Behavior",
    summary:
      "Far to the left and right, a polynomial acts like its leading term, so the degree and the sign of the leading coefficient decide where the ends go.",
    notes: [
      h("The leading term wins"),
      p(
        "As x → ∞ or x → −∞, the leading term aₙxⁿ gets so much bigger than the other terms that it decides the outputs. So p(x) → ∞ or p(x) → −∞.",
      ),
      analogy(
        "In 3x⁴ − 100x³, at x = 1000 the first term is 3 trillion and the second is 100 billion. The leading term is like the loudest instrument in a band: from far away it's the only one you hear.",
      ),
      h("The four cases"),
      list(
        "Even degree, positive leading coefficient: both ends up (like x²).",
        "Even degree, negative: both ends down (like −x²).",
        "Odd degree, positive: down on the left, up on the right (like x³).",
        "Odd degree, negative: up on the left, down on the right (like −x³).",
      ),
      h("Limit notation"),
      eq(
        "lim_{x→∞} p(x) = ∞",
        "“As x increases without bound, p(x) increases without bound”",
      ),
      eq(
        "lim_{x→−∞} p(x) = −∞",
        "“As x decreases without bound, p(x) decreases without bound”",
      ),
      mistake(
        "Find the leading term from the expanded form. In p(x) = −2(x − 1)²(x + 3)³, the leading term is −2·x²·x³ = −2x⁵: degree 5, negative.",
      ),
    ],
    definitions: [
      {
        term: "End behavior",
        meaning: "What the outputs do as x → ∞ and as x → −∞.",
      },
      {
        term: "Leading term",
        meaning: "The term with the highest power; it decides end behavior.",
      },
    ],
    videos: videos("1-6"),
    resources: res("1-6", [
      pauls("Problems/Alg/GraphingPolynomials.aspx", "Graphing polynomials"),
    ]),
  },

  // ------------------------------------------------------------------ 1.7
  {
    id: "1-7",
    code: "1.7",
    title: "Rational Functions and End Behavior",
    summary:
      "A rational function's end behavior comes from the ratio of the leading terms: a horizontal asymptote, y = 0, or polynomial-like (including slant) behavior.",
    notes: [
      h("What a rational function is"),
      p(
        "r(x) = p(x) ÷ q(x), a quotient of two polynomials. It compares the size of the top to the size of the bottom at each input.",
      ),
      h("Compare the leading terms"),
      list(
        "Bottom degree bigger: r(x) → 0. Horizontal asymptote y = 0.",
        "Same degree: r(x) → (ratio of leading coefficients). Horizontal asymptote y = aₙ ÷ bₙ.",
        "Top degree bigger: r(x) acts like the polynomial (leading term ÷ leading term). If that's linear, there's a slant asymptote.",
      ),
      eq(
        "r(x) = (6x² − 1) ÷ (2x² + 5x)",
        "leading terms 6x² ÷ 2x² = 3, so y = 3",
      ),
      analogy(
        "It's a tug of war between top and bottom. The one with the higher degree is stronger for huge x. If the bottom is stronger, the fraction gets crushed to 0. If they're equally strong, you get a fixed ratio.",
      ),
      h("Limit notation"),
      eq("lim_{x→±∞} r(x) = b", "The graph has a horizontal asymptote y = b"),
      mistake(
        "A graph can cross its horizontal asymptote in the middle. The asymptote only describes the ends.",
      ),
    ],
    definitions: [
      {
        term: "Rational function",
        meaning: "A quotient of two polynomial functions, p(x) ÷ q(x).",
      },
      {
        term: "Horizontal asymptote",
        meaning:
          "A line y = b that the graph gets and stays arbitrarily close to as x → ∞ or x → −∞.",
      },
      {
        term: "Slant asymptote",
        meaning:
          "A non-horizontal line the graph approaches at the ends; happens when the top degree is exactly one more than the bottom.",
      },
    ],
    videos: videos("1-7"),
    resources: res("1-7"),
  },

  // ------------------------------------------------------------------ 1.8
  {
    id: "1-8",
    code: "1.8",
    title: "Rational Functions and Zeros",
    summary:
      "A rational function is zero where its numerator is zero — as long as that input is in the domain.",
    notes: [
      h("Zeros come from the numerator"),
      p(
        "r(x) = 0 exactly when the numerator is 0 and the denominator isn't. A fraction is zero only when its top is zero.",
      ),
      eq("r(x) = (x − 3)(x + 1) ÷ (x − 5)", "zeros at x = 3 and x = −1"),
      mistake(
        "Check the domain. In (x − 2)(x + 4) ÷ (x − 2), x = 2 makes the top zero but also the bottom, so x = 2 is not a zero; it's a hole. The only zero is x = −4.",
      ),
      h("Rational inequalities"),
      p(
        "To solve r(x) > 0 or r(x) < 0, mark the real zeros of the numerator and the denominator on a number line. Those are the only places the sign can change. Test one value in each interval. Zeros of the denominator are never included in the answer.",
      ),
      analogy(
        "The sign of a fraction is like a light switch wired to the factors. It can only flip where a factor of the top or the bottom passes through zero.",
      ),
    ],
    definitions: [
      {
        term: "Zero of a rational function",
        meaning: "An input in the domain where the numerator is 0.",
      },
      {
        term: "Sign chart",
        meaning:
          "A number line split at zeros and undefined points, showing where a function is positive or negative.",
      },
    ],
    videos: videos("1-8"),
    resources: res("1-8"),
  },

  // ------------------------------------------------------------------ 1.9
  {
    id: "1-9",
    code: "1.9",
    title: "Rational Functions and Vertical Asymptotes",
    summary:
      "A vertical asymptote happens where the denominator is zero and that factor doesn't cancel out.",
    notes: [
      h("Where they come from"),
      p(
        "If a is a zero of the denominator but not of the numerator, the graph has a vertical asymptote x = a. It also does if a is a zero of both but with higher multiplicity in the denominator.",
      ),
      analogy(
        "Dividing by numbers closer and closer to zero: 1 ÷ 0.1 = 10, 1 ÷ 0.001 = 1000. The output shoots off without bound. That's why the graph rockets up or down next to x = a.",
      ),
      h("Which way does it go?"),
      p(
        "Plug in a number just to the right of a (like a + 0.01) and just to the left to see the sign. If the factor in the bottom is squared, both sides go the same way.",
      ),
      eq(
        "lim_{x→a⁺} r(x) = ∞",
        "“As x approaches a from the right, r(x) increases without bound”",
      ),
      eq("r(x) = 1 ÷ (x − 2)²", "both sides of x = 2 go up to ∞"),
      mistake(
        "Don't call every zero of the denominator an asymptote. Factor first: a factor that cancels completely makes a hole instead.",
      ),
    ],
    definitions: [
      {
        term: "Vertical asymptote",
        meaning:
          "A line x = a near which the outputs increase or decrease without bound.",
      },
      {
        term: "One-sided limit",
        meaning:
          "What r(x) approaches as x gets close to a from only one side (a⁺ = from the right, a⁻ = from the left).",
      },
    ],
    videos: videos("1-9"),
    resources: res("1-9"),
  },

  // ------------------------------------------------------------------ 1.10
  {
    id: "1-10",
    code: "1.10",
    title: "Rational Functions and Holes",
    summary:
      "If a factor in the denominator is cancelled by the same factor in the numerator, the graph has a hole there instead of an asymptote.",
    notes: [
      h("When there's a hole"),
      p(
        "If a zero has multiplicity in the numerator greater than or equal to its multiplicity in the denominator, the graph has a hole at that input. The function isn't defined there, but nearby the graph is perfectly smooth.",
      ),
      h("Finding the hole's location"),
      list(
        "Factor the top and bottom.",
        "Cancel the common factor (remember the input is still excluded).",
        "Plug the input into what's left to get the hole's y-value.",
      ),
      eq(
        "r(x) = (x² − 9) ÷ (x − 3) = (x + 3)(x − 3) ÷ (x − 3)",
        "hole at (3, 6)",
      ),
      eq("lim_{x→3} r(x) = 6", "even though r(3) is undefined"),
      analogy(
        "A hole is like a missing tile in a sidewalk: the path continues right past it, but there's one spot you can't stand on. An asymptote is more like a cliff.",
      ),
      mistake(
        "After cancelling, the simplified formula looks like it works at x = 3, but the original function is still undefined there. The hole stays.",
      ),
    ],
    definitions: [
      {
        term: "Hole (removable discontinuity)",
        meaning:
          "A single missing point on a graph, at an input where a common factor cancels.",
      },
    ],
    videos: videos("1-10"),
    resources: res("1-10"),
  },

  // ------------------------------------------------------------------ 1.11
  {
    id: "1-11",
    code: "1.11",
    title: "Equivalent Representations of Polynomial and Rational Expressions",
    summary:
      "Different forms of the same function show different things. Long division finds slant asymptotes, and the binomial theorem expands (a + b)ⁿ.",
    notes: [
      h("Pick the form for the job"),
      list(
        "Factored form shows zeros, x-intercepts, asymptotes, holes and domain.",
        "Standard (expanded) form shows the leading term, so the end behavior, and the y-intercept.",
      ),
      h("Polynomial long division"),
      eq(
        "f(x) = g(x)·q(x) + r(x)",
        "quotient q, remainder r with degree less than g",
      ),
      p(
        "Divide just like with numbers: divide leading terms, multiply back, subtract, bring down. When the top's degree is one more than the bottom's, the quotient q(x) is linear, and y = q(x) is the slant asymptote.",
      ),
      eq(
        "(x² + 3x + 5) ÷ (x + 1) = x + 2 + 3 ÷ (x + 1)",
        "slant asymptote y = x + 2",
      ),
      analogy(
        "17 ÷ 5 = 3 remainder 2, so 17 = 5·3 + 2. Polynomial division is the same idea with x's.",
      ),
      h("The binomial theorem"),
      p(
        "To expand (a + b)ⁿ, use row n of Pascal's triangle for the coefficients. The powers of a go down from n to 0 while the powers of b go up from 0 to n.",
      ),
      eq("Row 4: 1, 4, 6, 4, 1", "Pascal's triangle (rows start at 0)"),
      eq(
        "(x + 2)⁴ = x⁴ + 8x³ + 24x² + 32x + 16",
        "1·x⁴·1 + 4·x³·2 + 6·x²·4 + 4·x·8 + 1·16",
      ),
      mistake(
        "In long division, fill in missing powers with 0: x³ − 1 is x³ + 0x² + 0x − 1. Skipping them misaligns every column.",
      ),
    ],
    definitions: [
      {
        term: "Quotient and remainder",
        meaning:
          "f = g·q + r, where the remainder r has lower degree than the divisor g.",
      },
      {
        term: "Pascal's triangle",
        meaning:
          "A triangle of numbers where each entry is the sum of the two above; row n gives the coefficients of (a + b)ⁿ.",
      },
    ],
    videos: videos("1-11"),
    resources: res("1-11", [
      pauls("Problems/Alg/DividingPolynomials.aspx", "Dividing polynomials"),
    ]),
  },

  // ------------------------------------------------------------------ 1.12
  {
    id: "1-12",
    code: "1.12",
    title: "Transformations of Functions",
    summary:
      "Adding shifts a graph; multiplying stretches or shrinks it. Changes inside f(…) act on x and do the opposite of what they look like.",
    notes: [
      h("Additive transformations (shifts)"),
      list(
        "g(x) = f(x) + k: shifts the graph up k units (down if k < 0).",
        "g(x) = f(x + h): shifts the graph LEFT h units. f(x − 3) moves right 3.",
      ),
      h("Multiplicative transformations (dilations)"),
      list(
        "g(x) = a·f(x): vertical dilation by a factor of |a|. If a < 0, also reflect over the x-axis.",
        "g(x) = f(bx): horizontal dilation by a factor of 1/|b|. If b < 0, also reflect over the y-axis.",
      ),
      analogy(
        "Changes outside the function act on the outputs and do what they say. Changes inside act on the inputs and do the opposite, like a mirror: f(x − 3) needs x to be 3 bigger to get the same output, so the graph moves right.",
      ),
      h("Combining them"),
      eq("g(x) = 2f(x − 1) + 3", "right 1, stretch vertically by 2, up 3"),
      p(
        "Track a few key points: (x, y) on f becomes (x + 1, 2y + 3) on g. The original set of points is the preimage and the result is the image.",
      ),
      h("Domain and range change too"),
      p(
        "If f has domain [0, 4], then f(x − 1) has domain [1, 5]. If f has range [−1, 1], then 2f(x) + 3 has range [1, 5].",
      ),
      mistake(
        "f(2x) squeezes the graph toward the y-axis (factor 1/2), it doesn't stretch it by 2.",
      ),
    ],
    definitions: [
      {
        term: "Translation",
        meaning: "A shift of a graph, with no change in shape.",
      },
      {
        term: "Dilation",
        meaning: "A stretch or shrink of a graph, vertically or horizontally.",
      },
      {
        term: "Reflection",
        meaning: "A flip over the x-axis (−f(x)) or the y-axis (f(−x)).",
      },
    ],
    videos: videos("1-12"),
    resources: res("1-12", [
      pauls("Problems/Alg/Transformations.aspx", "Transformations"),
    ]),
  },

  // ------------------------------------------------------------------ 1.13
  {
    id: "1-13",
    code: "1.13",
    title: "Function Model Selection and Assumption Articulation",
    summary:
      "Choose a model type from how the data change, and state what the model assumes and where it stops making sense.",
    notes: [
      h("Which model fits?"),
      list(
        "Linear: roughly constant rate of change (constant first differences).",
        "Quadratic: rate of change changes roughly linearly, or data rise then fall symmetrically with one max or min. Areas (2D) are often quadratic.",
        "Cubic: volumes (3D) are often cubic.",
        "Degree n polynomial: roughly constant nth differences, or several turns and zeros.",
        "Piecewise: different behavior on different intervals (like a phone plan that charges differently after a data limit).",
      ),
      p(
        "Any n + 1 points with different x-values can be fit exactly by a polynomial of degree n or less.",
      ),
      h("Assumptions and restrictions"),
      list(
        "Assumptions: what stays the same (a constant rate, a fixed price).",
        "Domain restrictions: time can't be negative; you can't sell −3 shirts.",
        "Range restrictions: round to whole people; heights can't go below the ground.",
      ),
      analogy(
        "A model is like a map: useful, but simplified. A map of your town works great until you drive past its edge. Stating the domain says where the map ends.",
      ),
      mistake(
        "A model that fits the data perfectly can still be useless outside the data (extrapolation). A cubic fit can shoot off to absurd values just past the last point.",
      ),
    ],
    definitions: [
      {
        term: "Model",
        meaning: "A function used to describe a data set or real situation.",
      },
      {
        term: "Piecewise-defined function",
        meaning:
          "A function made of different rules on non-overlapping intervals of its domain.",
      },
      {
        term: "Extrapolation",
        meaning:
          "Using a model outside the range of the data it was built from.",
      },
    ],
    videos: videos("1-13"),
    resources: res("1-13"),
  },

  // ------------------------------------------------------------------ 1.14
  {
    id: "1-14",
    code: "1.14",
    title: "Function Model Construction and Application",
    summary:
      "Build a model from a situation, a transformation of a parent function, or a regression, then use it to predict values and rates.",
    notes: [
      h("Ways to build a model"),
      list(
        "From the context: e.g. a box made by cutting squares of side x from a 20 × 30 sheet has volume V(x) = x(20 − 2x)(30 − 2x), with 0 < x < 10.",
        "From a parent function: shift and stretch y = x² or y = 1/x to match key points.",
        "With technology: linear, quadratic, cubic or quartic regression on a calculator or Desmos.",
        "Piecewise: combine pieces for different intervals.",
      ),
      h("Inverse proportion → rational model"),
      p(
        "When one quantity is inversely proportional to another, the model is rational, like y = k/x. Gravity and light intensity weaken with the square of distance: y = k/x².",
      ),
      analogy(
        "Share a pizza: the more people, the smaller each slice. Slice size = 8/people is an inverse proportion.",
      ),
      h("Using the model"),
      p(
        "Answer questions in context: predict values, find average rates of change, and describe how the rate is changing. Always include units, such as “dollars per month.”",
      ),
      h("A calculator tip"),
      p(
        "On Part B of the exam, store regression coefficients in your calculator instead of rounding them. Round only the final answer, to 3 decimal places.",
      ),
      mistake(
        "Rounding in the middle of a calculation can change your final answer enough to lose the point.",
      ),
    ],
    definitions: [
      {
        term: "Regression",
        meaning:
          "Using technology to find the function of a chosen type that best fits data.",
      },
      {
        term: "Inversely proportional",
        meaning: "y = k/x: when one doubles, the other halves.",
      },
    ],
    videos: videos("1-14"),
    resources: res("1-14", [
      pauls(
        "Problems/Alg/SystemsThreeVrble.aspx",
        "Systems of three equations",
        "Practice solving the systems of equations you set up to find a model's constants.",
      ),
    ]),
  },
];

export const unit1ReviewVideos = moreVideos["review-1"] ?? [];

export const unit1Review = [...flippedReview("1a"), ...flippedReview("1b")];

export const unit1CollegeBoard = [
  releasedFrq(
    2025,
    1,
    "function concepts: a table and a cubic, composition, choosing a model type",
  ),
  releasedFrq(
    2025,
    2,
    "streaming plays modeled by a quadratic (modeling a non-periodic context)",
  ),
  releasedFrq(
    2024,
    1,
    "a graph and an exponential: composition, solving, invertibility",
  ),
  apClassroom(1),
];
