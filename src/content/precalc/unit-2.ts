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

// AP Precalculus, Unit 2 — Exponential and Logarithmic Functions (25–40% of
// the multiple-choice section). Topic numbers and wording follow the CED (Fall 2026).

const res = (topic: string, extra: Resource[] = []) => [
  ...flippedPractice(topic),
  ...extra,
  khan(2),
  desmos,
  textbook(
    "Chapter 4 covers exponential and logarithmic functions; Chapter 3 covers composition and inverses; Chapter 9 covers sequences.",
  ),
  ced,
];
const videos = (topic: string) => [
  ...flippedVideos(topic),
  ...(moreVideos[topic] ?? []),
];

export const unit2Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 2.1
  {
    id: "2-1",
    code: "2.1",
    title: "Change in Arithmetic and Geometric Sequences",
    summary:
      "Arithmetic sequences add the same number each step; geometric sequences multiply by the same number each step.",
    notes: [
      h("Arithmetic sequences: add a constant"),
      eq("aₙ = a₀ + dn", "start value a₀, common difference d"),
      eq("aₙ = aₖ + d(n − k)", "if you know any term aₖ"),
      h("Geometric sequences: multiply by a constant"),
      eq("gₙ = g₀ · rⁿ", "start value g₀, common ratio r"),
      eq("gₙ = gₖ · r^(n − k)", "if you know any term gₖ"),
      analogy(
        "Arithmetic is a piggy bank where you add $5 every week. Geometric is a savings account that grows by 10% every year: the amount added keeps getting bigger because you multiply.",
      ),
      h("Finding d or r from two terms"),
      list(
        "Arithmetic: d = (aₙ − aₖ) ÷ (n − k).",
        "Geometric: r^(n − k) = gₙ ÷ gₖ, then take the root.",
        "Any two terms are enough to pin down the whole sequence.",
      ),
      mistake(
        "Check whether your sequence starts at n = 0 or n = 1. The formula changes: with a₁ as the first term, aₙ = a₁ + d(n − 1).",
      ),
    ],
    definitions: [
      {
        term: "Sequence",
        meaning: "A function whose inputs are whole numbers (term numbers).",
      },
      {
        term: "Arithmetic sequence",
        meaning: "Each term is the previous term plus a constant d.",
      },
      {
        term: "Geometric sequence",
        meaning: "Each term is the previous term times a constant r.",
      },
    ],
    videos: videos("2-1"),
    resources: res("2-1"),
  },

  // ------------------------------------------------------------------ 2.2
  {
    id: "2-2",
    code: "2.2",
    title: "Change in Linear and Exponential Functions",
    summary:
      "Linear functions are the continuous version of arithmetic sequences (add), and exponential functions are the continuous version of geometric sequences (multiply).",
    notes: [
      h("The parallel"),
      list(
        "Linear f(x) = b + mx ↔ arithmetic aₙ = a₀ + dn. Point-slope: f(x) = yᵢ + m(x − xᵢ).",
        "Exponential f(x) = a·bˣ ↔ geometric gₙ = g₀rⁿ. Point-ratio: f(x) = yᵢ · b^(x − xᵢ).",
      ),
      h("Telling them apart from data"),
      p(
        "Over equal-length input intervals: if the outputs change by the same amount, it's linear. If they change by the same factor (same ratio), it's exponential.",
      ),
      eq("x: 0, 1, 2, 3 → 5, 15, 45, 135", "ratio 3 each step: exponential"),
      eq("x: 0, 1, 2, 3 → 5, 15, 25, 35", "difference 10 each step: linear"),
      analogy(
        "Linear growth is stairs: each step is the same height. Exponential growth is a snowball: each roll picks up snow in proportion to its size.",
      ),
      h("Two points decide everything"),
      p(
        "Two points determine one linear function and one exponential function. For an exponential, the base b can't be 0 or 1.",
      ),
      mistake(
        "A sequence and its function can have different domains: a sequence is only defined at whole numbers, the function at every real number.",
      ),
    ],
    definitions: [
      {
        term: "Constant rate of change",
        meaning: "Equal changes in output for equal changes in input (linear).",
      },
      {
        term: "Proportional change",
        meaning:
          "Outputs multiply by the same factor over equal input intervals (exponential).",
      },
    ],
    videos: videos("2-2"),
    resources: res("2-2"),
  },

  // ------------------------------------------------------------------ 2.3
  {
    id: "2-3",
    code: "2.3",
    title: "Exponential Functions",
    summary:
      "f(x) = a·bˣ grows when b > 1 and decays when 0 < b < 1. It never turns around or changes concavity, and one end flattens toward an asymptote.",
    notes: [
      h("General form"),
      eq("f(x) = a·bˣ", "a ≠ 0 is the initial value; b > 0, b ≠ 1 is the base"),
      list(
        "a > 0 and b > 1: exponential growth.",
        "a > 0 and 0 < b < 1: exponential decay.",
        "The domain is all real numbers.",
      ),
      h("Shape facts"),
      list(
        "Always increasing or always decreasing: no turning points, so no extrema except at the ends of a closed interval.",
        "Always concave up or always concave down: no points of inflection.",
        "One end goes to 0 (a horizontal asymptote y = 0); the other end goes to ±∞.",
      ),
      eq("lim_{x→−∞} 2ˣ = 0 and lim_{x→∞} 2ˣ = ∞", "growth"),
      h("Shifted exponentials"),
      p(
        "If the outputs aren't proportional, try subtracting a constant first. f(x) = 3 − 2(0.5)ˣ isn't proportional, but f(x) − 3 is. Its asymptote is y = 3.",
      ),
      analogy(
        "Bacteria that double every hour: start with 100, then 200, 400, 800. The input counts how many times you've multiplied by the base.",
      ),
      mistake("In a·bˣ, the exponent applies only to b. 3·2ˣ is not 6ˣ."),
    ],
    definitions: [
      {
        term: "Exponential function",
        meaning: "f(x) = a·bˣ with a ≠ 0, b > 0, b ≠ 1.",
      },
      {
        term: "Base",
        meaning: "The constant b that is raised to the power x.",
      },
      {
        term: "Horizontal asymptote",
        meaning:
          "The line the graph approaches at one end; y = 0 for a·bˣ, y = k for a·bˣ + k.",
      },
    ],
    videos: videos("2-3"),
    resources: res("2-3", [
      pauls("Problems/Alg/ExpFunctions.aspx", "Exponential functions"),
    ]),
  },

  // ------------------------------------------------------------------ 2.4
  {
    id: "2-4",
    code: "2.4",
    title: "Exponential Function Manipulation",
    summary:
      "Exponent rules let you rewrite exponential functions: a horizontal shift is the same as a vertical stretch, and a horizontal stretch is the same as a new base.",
    notes: [
      h("The rules"),
      eq("bᵐ · bⁿ = b^(m+n)", "product property"),
      eq("(bᵐ)ⁿ = b^(mn)", "power property"),
      eq("b⁻ⁿ = 1 ÷ bⁿ", "negative exponent"),
      eq("b^(1/k) = ᵏ√b", "a unit-fraction exponent is a root"),
      h("What they mean for graphs"),
      list(
        "Horizontal shift = vertical dilation: b^(x + k) = bᵏ · bˣ. So 2^(x + 3) = 8·2ˣ.",
        "Horizontal dilation = change of base: b^(cx) = (bᶜ)ˣ. So 9^(x/2) = 3ˣ.",
      ),
      eq("5 · 9^(x/2 + 1) = 5 · 9 · 3ˣ = 45·3ˣ", "rewriting in the form a·bˣ"),
      analogy(
        "Moving an exponential graph left 3 units looks exactly like stretching it 8 times taller. It's the same picture, described two ways.",
      ),
      mistake(
        "(2³)² is 2⁶, not 2⁹. Multiply exponents for a power of a power; add them only when multiplying same-base powers.",
      ),
    ],
    definitions: [
      {
        term: "Product property",
        meaning: "bᵐ·bⁿ = b^(m+n).",
      },
      { term: "Power property", meaning: "(bᵐ)ⁿ = b^(mn)." },
    ],
    videos: videos("2-4"),
    resources: res("2-4"),
  },

  // ------------------------------------------------------------------ 2.5
  {
    id: "2-5",
    code: "2.5",
    title: "Exponential Function Context and Data Modeling",
    summary:
      "Build exponential models from a growth rate, from two points, or with regression, and read the base as a growth factor.",
    notes: [
      h("Percent change → base"),
      list(
        "Grows r% per unit: b = 1 + r/100. 4% growth: b = 1.04.",
        "Shrinks r% per unit: b = 1 − r/100. 15% decay: b = 0.85.",
      ),
      eq("P(t) = 1200(1.04)ᵗ", "1,200 people growing 4% per year"),
      h("From two points"),
      p(
        "Plug both points into y = a·bˣ to get two equations. Divide one by the other to cancel a and find b, then find a.",
      ),
      eq(
        "6 = ab and 54 = ab³ → b² = 9 → b = 3, a = 2",
        "points (1, 6) and (3, 54)",
      ),
      h("Equivalent forms show different rates"),
      p(
        "f(d) = 2ᵈ (doubles every day) is the same as f(d) = (2⁷)^(d/7) = 128^(d/7): multiplies by 128 every week. Choose the form that answers the question.",
      ),
      h("The natural base e ≈ 2.718"),
      p(
        "Many real models use e, as in A = Pe^(rt) for continuous compound interest.",
      ),
      h("Regression"),
      p(
        "With data, use exponential regression on a calculator or in Desmos (y₁ ~ a·bˣ₁). Sometimes you need to subtract a constant first, like room temperature for a cooling drink.",
      ),
      analogy(
        "A 4% raise every year: each year's raise is 4% of a bigger salary, so the raises themselves grow. That's what makes it exponential instead of linear.",
      ),
      mistake(
        "A 4% decrease is a factor of 0.96, not 0.04. The base is what's left, not what's lost.",
      ),
    ],
    definitions: [
      {
        term: "Growth factor",
        meaning:
          "The base b: what the output is multiplied by per unit of input.",
      },
      {
        term: "Natural base e",
        meaning: "An irrational number ≈ 2.718 used in many growth models.",
      },
      {
        term: "Exponential regression",
        meaning: "Using technology to find the a·bˣ that best fits data.",
      },
    ],
    videos: videos("2-5"),
    resources: res("2-5"),
  },

  // ------------------------------------------------------------------ 2.6
  {
    id: "2-6",
    code: "2.6",
    title: "Competing Function Model Validation",
    summary:
      "Compare linear, quadratic and exponential models with context and residuals; a good model has residuals with no pattern.",
    notes: [
      h("Residuals"),
      eq(
        "residual = actual y − predicted y",
        "positive: the model underestimated",
      ),
      list(
        "Positive residual: the real value is above the model (the model was too low).",
        "Negative residual: the real value is below the model (too high).",
      ),
      h("Residual plots"),
      p(
        "Graph residuals against x. If they bounce randomly around 0, the model type fits. If they make a curve (like a U), the model type is wrong: the data bend in a way the model doesn't.",
      ),
      analogy(
        "Residuals are the model's mistakes. Random mistakes are fine; a pattern in the mistakes means the model is consistently missing something.",
      ),
      h("Using context"),
      p(
        "Several models can fit a slightly curving data set. Context decides: a population with a fixed growth rate is exponential, a falling object is quadratic, a steady payment plan is linear.",
      ),
      mistake(
        "Residual = actual − predicted, not predicted − actual. Getting the order wrong flips over/underestimate.",
      ),
    ],
    definitions: [
      {
        term: "Residual",
        meaning: "Actual value minus the value the model predicts.",
      },
      {
        term: "Residual plot",
        meaning:
          "A graph of residuals (vertical) against the input (horizontal).",
      },
    ],
    videos: videos("2-6"),
    resources: res("2-6"),
  },

  // ------------------------------------------------------------------ 2.7
  {
    id: "2-7",
    code: "2.7",
    title: "Composition of Functions",
    summary:
      "f(g(x)) feeds the output of g into f. Work from the inside out, and watch the domain.",
    notes: [
      h("How to compose"),
      eq("(f ∘ g)(x) = f(g(x))", "apply g first, then f"),
      p(
        "Work from the inside out, whether the functions are given as formulas, tables or graphs.",
      ),
      analogy(
        "A factory line: g is the first machine and f is the second. The output of g is the input of f. Swapping the order usually makes a different product.",
      ),
      h("Order matters"),
      eq(
        "f(x) = x² − 1, g(x) = 2x + 3",
        "f(g(x)) = (2x + 3)² − 1, g(f(x)) = 2x² + 1",
      ),
      h("Identity and decomposition"),
      list(
        "The identity function f(x) = x leaves inputs unchanged: f(g(x)) = g(x).",
        "Decomposing: write h(x) = √(3x + 1) as f(g(x)) with g(x) = 3x + 1 and f(x) = √x.",
      ),
      h("Domain of a composition"),
      p(
        "x must be in the domain of g, and g(x) must be in the domain of f. For f(x) = √(x + 5) and g(x) = x² − 9, f(g(x)) = √(x² − 4), so x ≤ −2 or x ≥ 2.",
      ),
      mistake(
        "f(g(x)) is not f(x)·g(x). Composition means plugging in, not multiplying.",
      ),
    ],
    definitions: [
      {
        term: "Composition",
        meaning:
          "(f ∘ g)(x) = f(g(x)): the output of g becomes the input of f.",
      },
      { term: "Identity function", meaning: "f(x) = x." },
    ],
    videos: videos("2-7"),
    resources: res("2-7", [
      pauls("Problems/Alg/CombineFunctions.aspx", "Combining functions"),
    ]),
  },

  // ------------------------------------------------------------------ 2.8
  {
    id: "2-8",
    code: "2.8",
    title: "Inverse Functions",
    summary:
      "An inverse undoes a function: it swaps inputs and outputs. Only one-to-one functions (or restricted pieces of functions) have inverses.",
    notes: [
      h("What an inverse does"),
      eq("f⁻¹(f(x)) = x and f(f⁻¹(x)) = x", "they undo each other"),
      p(
        "If (a, b) is on f, then (b, a) is on f⁻¹. The graph of f⁻¹ is the reflection of f over the line y = x. The domain and range trade places.",
      ),
      analogy(
        "Putting on socks then shoes; the inverse is taking off shoes then socks. The inverse reverses the steps in the opposite order.",
      ),
      h("When does an inverse exist?"),
      p(
        "f has an inverse only if each output comes from exactly one input (one-to-one). The horizontal line test: no horizontal line hits the graph twice. Otherwise, restrict the domain, like using only x ≥ 0 for x².",
      ),
      h("Finding an inverse algebraically"),
      list("Write y = f(x).", "Swap x and y.", "Solve for y."),
      eq(
        "f(x) = (2x − 1)/(x + 3) → f⁻¹(x) = (3x + 1)/(2 − x)",
        "swap, then solve",
      ),
      mistake(
        "f⁻¹(x) is not 1/f(x). The −1 means inverse function, not reciprocal.",
      ),
    ],
    definitions: [
      {
        term: "Inverse function",
        meaning: "f⁻¹ maps each output of f back to its input.",
      },
      {
        term: "One-to-one",
        meaning: "Each output comes from exactly one input.",
      },
    ],
    videos: videos("2-8"),
    resources: res("2-8", [
      pauls("Problems/Alg/InverseFunctions.aspx", "Inverse functions"),
    ]),
  },

  // ------------------------------------------------------------------ 2.9
  {
    id: "2-9",
    code: "2.9",
    title: "Logarithmic Expressions",
    summary: "log_b(c) answers one question: what power of b gives c?",
    notes: [
      h("The definition"),
      eq("log_b(c) = a  ⇔  bᵃ = c", "b > 0, b ≠ 1, c > 0"),
      list(
        "log₂(8) = 3 because 2³ = 8.",
        "log₃(1/9) = −2 because 3⁻² = 1/9.",
        "log₉(27) = 3/2 because 9^(3/2) = 27.",
        "log(1000) = 3: “log” with no base means base 10.",
        "ln(e⁵) = 5: “ln” means base e.",
      ),
      analogy(
        "A logarithm counts multiplications: “how many times do I multiply 2 to reach 32?” Five times, so log₂ 32 = 5.",
      ),
      h("Estimating"),
      p(
        "log₂(50) is between 5 and 6, because 2⁵ = 32 and 2⁶ = 64. On a log scale, equally spaced marks mean equal ratios.",
      ),
      mistake(
        "You can't take the log of 0 or a negative number: no power of a positive base gives 0 or a negative.",
      ),
    ],
    definitions: [
      {
        term: "Logarithm",
        meaning: "log_b(c) is the exponent a with bᵃ = c.",
      },
      { term: "Common log", meaning: "log x means log₁₀ x." },
      { term: "Natural log", meaning: "ln x means log_e x." },
    ],
    videos: videos("2-9"),
    resources: res("2-9"),
  },

  // ------------------------------------------------------------------ 2.10
  {
    id: "2-10",
    code: "2.10",
    title: "Inverses of Exponential Functions",
    summary:
      "y = log_b(x) and y = bˣ are inverses: their graphs are reflections over y = x.",
    notes: [
      h("Inverse pair"),
      eq("f(x) = log_b x and g(x) = bˣ", "g(f(x)) = f(g(x)) = x"),
      list(
        "If (s, t) is on y = bˣ, then (t, s) is on y = log_b x.",
        "(0, 1) on 2ˣ becomes (1, 0) on log₂ x; (3, 8) becomes (8, 3).",
      ),
      h("How inputs and outputs vary"),
      p(
        "For an exponential, equal steps in x multiply the output. For a logarithm it's the reverse: multiplying the input by the same factor adds the same amount to the output. log₂ 2 = 1, log₂ 4 = 2, log₂ 8 = 3.",
      ),
      h("Inverting a transformed exponential"),
      eq(
        "f(x) = 3·2ˣ − 5 → f⁻¹(x) = log₂((x + 5)/3)",
        "undo −5, then ÷3, then log₂",
      ),
      analogy(
        "The exponential asks “start with the exponent, what's the result?” The logarithm asks “start with the result, what was the exponent?”",
      ),
      mistake(
        "The inverse of 2ˣ is log₂ x, not x^(1/2). Roots undo powers like x²; logs undo exponentials.",
      ),
    ],
    definitions: [
      {
        term: "Logarithmic function",
        meaning: "f(x) = a·log_b x with b > 0, b ≠ 1, a ≠ 0.",
      },
    ],
    videos: videos("2-10"),
    resources: res("2-10"),
  },

  // ------------------------------------------------------------------ 2.11
  {
    id: "2-11",
    code: "2.11",
    title: "Logarithmic Functions",
    summary:
      "log functions have domain x > 0, a vertical asymptote at x = 0, no extrema and no inflection points, and grow slower and slower.",
    notes: [
      h("Key features of f(x) = a·log_b x"),
      list(
        "Domain: x > 0. Range: all real numbers.",
        "Vertical asymptote x = 0: lim_{x→0⁺} log_b x = −∞ (for b > 1).",
        "Always increasing or always decreasing, always concave one way: no extrema, no inflection points.",
        "Unbounded: it keeps growing as x → ∞, just very slowly.",
      ),
      h("Transformations"),
      eq(
        "f(x) = ln(2x − 6) + 1",
        "needs 2x − 6 > 0: domain x > 3, asymptote x = 3",
      ),
      analogy(
        "Log growth is like leveling up in a game where each level needs twice the experience of the last. You keep leveling forever, but slower and slower.",
      ),
      mistake(
        "To find the domain, set the inside (the argument) greater than zero, not greater than or equal to.",
      ),
    ],
    definitions: [
      {
        term: "Vertical asymptote of a log",
        meaning:
          "The input where the argument equals 0; the graph drops (or rises) without bound there.",
      },
      { term: "Argument", meaning: "The expression inside the logarithm." },
    ],
    videos: videos("2-11"),
    resources: res("2-11", [
      pauls("Problems/Alg/LogFunctions.aspx", "Logarithm functions"),
    ]),
  },

  // ------------------------------------------------------------------ 2.12
  {
    id: "2-12",
    code: "2.12",
    title: "Logarithmic Function Manipulation",
    summary:
      "The product, quotient and power rules turn multiplication into addition. Change of base lets you compute any log.",
    notes: [
      h("The rules (b > 0, b ≠ 1, x and y > 0)"),
      eq("log_b(xy) = log_b x + log_b y", "product"),
      eq("log_b(x/y) = log_b x − log_b y", "quotient"),
      eq("log_b(xⁿ) = n·log_b x", "power"),
      eq("log_b x = log_a x ÷ log_a b", "change of base"),
      h("Expanding and condensing"),
      eq("log₃(9x²/y) = 2 + 2 log₃ x − log₃ y", "expand"),
      eq("2 log x − log(x + 1) + log 5 = log(5x²/(x + 1))", "condense"),
      h("What it means for graphs"),
      list(
        "Product rule: a horizontal dilation of a log is a vertical shift. log₂(8x) = log₂ x + 3.",
        "Power rule: raising the input to a power is a vertical dilation. ln(x³) = 3 ln x.",
        "Change of base: every log function is a vertical dilation of every other: log₂ x = (1/ln 2)·ln x.",
      ),
      analogy(
        "Logs were the original calculators: they turn hard multiplication into easy addition. That's the whole point of the product rule.",
      ),
      mistake(
        "log(x + y) is NOT log x + log y. There's no rule for the log of a sum.",
      ),
    ],
    definitions: [
      {
        term: "Change of base",
        meaning: "log_b x = (log x)/(log b) = (ln x)/(ln b).",
      },
    ],
    videos: videos("2-12"),
    resources: res("2-12"),
  },

  // ------------------------------------------------------------------ 2.13
  {
    id: "2-13",
    code: "2.13",
    title: "Exponential and Logarithmic Equations and Inequalities",
    summary:
      "Use inverses: take a log to free an exponent, exponentiate to free a log, and always check the domain.",
    notes: [
      h("Exponential equations"),
      list(
        "Same base? Set exponents equal: 4^(x+1) = 8^(x−1) → 2^(2x+2) = 2^(3x−3) → x = 5.",
        "Different bases? Take a log of both sides: 3ˣ = 20 → x = ln 20 / ln 3 ≈ 2.727.",
        "Quadratic in disguise: e^(2x) − eˣ − 12 = 0 is u² − u − 12 = 0 with u = eˣ, so eˣ = 4 (eˣ = −3 is impossible) and x = ln 4.",
      ),
      h("Logarithmic equations"),
      list(
        "Condense to one log, then rewrite in exponential form.",
        "log₂ x + log₂(x − 2) = 3 → x(x − 2) = 8 → x = 4 (x = −2 is rejected: not in the domain).",
      ),
      h("Inequalities"),
      p(
        "Exponentials and logs with base > 1 are increasing, so they keep the inequality direction: ln(x − 1) < 2 → x − 1 < e² → 1 < x < 1 + e². Remember the domain gives the left end.",
      ),
      h("Inverses of exponential and log functions"),
      eq("f(x) = 5e^(2x) → f⁻¹(x) = ½ ln(x/5)", "swap x and y, then solve"),
      analogy(
        "To open a locked box you need the matching key. Logs are the key for exponents, and exponentials are the key for logs.",
      ),
      mistake(
        "Always plug answers back in. Log equations often produce extra solutions that make an argument negative.",
      ),
    ],
    definitions: [
      {
        term: "Extraneous solution",
        meaning:
          "A value from the algebra that doesn't satisfy the original equation (often outside the domain).",
      },
    ],
    videos: videos("2-13"),
    resources: res("2-13", [
      pauls("Problems/Alg/SolveExpEqns.aspx", "Solving exponential equations"),
      pauls("Problems/Alg/SolveLogEqns.aspx", "Solving logarithm equations"),
    ]),
  },

  // ------------------------------------------------------------------ 2.14
  {
    id: "2-14",
    code: "2.14",
    title: "Logarithmic Function Context and Data Modeling",
    summary:
      "Log models fit data where equal output steps need multiplied inputs, like decibels, pH and earthquake magnitudes.",
    notes: [
      h("When to use a log model"),
      p(
        "When the inputs change proportionally (multiply) while the outputs change by equal amounts (add), the data are logarithmic. Log models grow fast at first and then level off without a ceiling.",
      ),
      h("Classic log scales"),
      list(
        "Sound: L = 10·log(I/I₀) decibels. 1000 times the intensity adds 30 dB.",
        "Acidity: pH = −log[H⁺]. One pH step is a factor of 10.",
        "Earthquakes: each whole magnitude is 10 times the shaking.",
      ),
      h("Building log models"),
      list(
        "From a zero and a proportion, or from two points: y = a + b·ln x.",
        "With technology: logarithmic regression (y₁ ~ a + b ln x₁).",
        "Transformations of a·log_b x to match key features.",
      ),
      analogy(
        "Learning a new skill: the first hours bring big improvement, later hours bring less. Doubling your practice adds about the same amount of skill each time.",
      ),
      mistake(
        "Log regression needs all inputs to be positive, since ln x is undefined for x ≤ 0. Shift the input if needed.",
      ),
    ],
    definitions: [
      {
        term: "Logarithmic regression",
        meaning: "Using technology to fit y = a + b·ln x to data.",
      },
    ],
    videos: videos("2-14"),
    resources: res("2-14"),
  },

  // ------------------------------------------------------------------ 2.15
  {
    id: "2-15",
    code: "2.15",
    title: "Semi-log Plots",
    summary:
      "On a graph with a logarithmic y-axis, exponential data look like a straight line, and the line's slope and intercept give the base and the initial value.",
    notes: [
      h("What a semi-log plot is"),
      p(
        "One axis (usually y) is scaled by logs: equal spacing means equal ratios (1, 10, 100, 1000). Plotting log y against x turns exponential data into a line.",
      ),
      h("The key relationship"),
      eq("y = a·bˣ  →  log y = (log b)·x + log a", "take log of both sides"),
      list(
        "Slope of the line = log b, so b = 10^(slope).",
        "Intercept = log a, so a = 10^(intercept).",
        "With ln instead: b = e^(slope), a = e^(intercept).",
      ),
      eq(
        "log y = 0.301x + 0.699 → b = 10^0.301 ≈ 2, a = 10^0.699 ≈ 5",
        "so y ≈ 5·2ˣ",
      ),
      analogy(
        "A semi-log plot is like measuring a growing city in “number of zeros” instead of people. Steady multiplying looks like steady climbing.",
      ),
      mistake(
        "The slope on a semi-log plot isn't the base itself. It's the log of the base.",
      ),
    ],
    definitions: [
      {
        term: "Semi-log plot",
        meaning: "A graph with one axis on a logarithmic scale.",
      },
      {
        term: "Linearization",
        meaning:
          "Transforming data (like taking log y) so a curved pattern becomes a line.",
      },
    ],
    videos: videos("2-15"),
    resources: res("2-15"),
  },
];

export const unit2ReviewVideos = moreVideos["review-2"] ?? [];

export const unit2Review = [...flippedReview("2a"), ...flippedReview("2b")];

export const unit2CollegeBoard = [
  releasedFrq(
    2026,
    2,
    "a car's value modeled by V(t) = abᵗ (modeling a non-periodic context)",
  ),
  releasedFrq(2024, 2, "video game sales modeled by G(t) = a + b ln(t + 1)"),
  releasedFrq(
    2026,
    1,
    "a graph and a logarithm: composition, solving, invertibility",
  ),
  releasedFrq(
    2025,
    4,
    "symbolic manipulation: logs, exponentials and trig (no calculator)",
  ),
  apClassroom(2),
];
