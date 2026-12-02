import type { Video } from "@/lib/types";

// Extra videos for each AP Precalculus topic, beyond the Flipped Math lesson
// video. Picked from YouTube search results on 2026-12-01; titles and channel
// names come from YouTube's oEmbed data, so they match the real videos.
// Keys are CED topics ("1-7"), unit reviews ("review-1") and the whole exam ("exam").

export const moreVideos: Record<string, Video[]> = {
  "1-1": [
    {
      youtubeId: "Dyl7jPlJXOM",
      title: "Increasing and Decreasing Functions - Calculus",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "KxOp3s9ottg",
      title:
        "Introduction to increasing, decreasing, positive or negative intervals | Algebra I | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "LcEqOzNov4E",
      title:
        "Concavity introduction | Using derivatives to analyze functions | AP Calculus AB | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "iWgW2nD4wGQ",
      title: "Inflection points (graphical) | AP Calculus AB | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "1-2": [
    {
      youtubeId: "f_Q0qlwlclQ",
      title: "Average Rate of Change of a Function Over an Interval",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "oT6LclcJ-I8",
      title:
        "Introduction to average rate of change | Functions | Algebra I | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "0z_MDIWMBwU",
      title:
        "Secant lines & average rate of change | Derivatives introduction | AP Calculus AB | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "9COoRE8pc5k",
      title:
        "Sign of average rate of change of polynomial | Algebra 2 | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "1-3": [
    {
      youtubeId: "Hq2Up_1Ih5E",
      title:
        "Graphing Quadratic Functions in Vertex & Standard Form - Axis of Symmetry - Word Problems",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "CxEFOozrMSE",
      title: "Linear, Quadratic, and Exponential Models",
      channel: "Khan Academy",
    },
  ],
  "1-4": [
    {
      youtubeId: "GaltHJF6WyI",
      title:
        "Identifying The Relative Maximum and Minimum Values of a Function",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "xmrhZ5ySaD0",
      title:
        "How to recognize relative and absolute maxima and minima | Functions | Algebra I | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "x09FpMmGB4A",
      title:
        "Worked example: finding relative extrema | AP Calculus AB | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "1-5": [
    {
      youtubeId: "a5x4lwnvHM0",
      title:
        "How To Graph Polynomial Functions Using End Behavior, Multiplicity & Zeros",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "fKyBOLsqRlo",
      title:
        "Even, Odd, or Neither Functions The Easy Way! - Graphs & Algebraically, Properties & Symmetry",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "Iaq7z7reznM",
      title:
        "Finding All Zeros of a Polynomial Function Using The Rational Zero Theorem",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "jrFLb9ZoZH0",
      title:
        "Multiplicity of zeros of polynomials | Polynomial graphs | Algebra 2 | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "fTeO-V_VgEc",
      title:
        "Even and odd functions: Equations | Transformations of functions | Algebra 2 | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "1-6": [
    {
      youtubeId: "bb0seGYHUiQ",
      title: "How To Find The Polynomial Function From a Graph",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "tZKzaF28sOk",
      title:
        "Polynomial end behavior | Polynomial and rational functions | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "03Y76Q7tlSw",
      title:
        "Polynomial end behavior example | Polynomial and rational functions | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "1-7": [
    {
      youtubeId: "kvhpu1TkSjI",
      title: "Horizontal Asymptotes and Slant Asymptotes of Rational Functions",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "Vtcmyr5IGYY",
      title:
        "End behavior of rational functions | Mathematics III | High School Math | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "UfY72qdxnvk",
      title:
        "Analyzing horizontal asymptotes of rational functions | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "1-8": [
    {
      youtubeId: "ebpEDR4-Q3Y",
      title:
        "How To Find The X and Y Intercepts of a Rational Function | Algebra 2",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "TX_mx3qULpw",
      title:
        "Graphs of rational functions: zeros | High School Math | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "1-9": [
    {
      youtubeId: "cjXseEPP9vc",
      title: "How To Find The Vertical Asymptote of a Function",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "-jXk1gl_sEo",
      title:
        "Graphs of rational functions: vertical asymptotes | High School Math | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "P0ZgqB44Do4",
      title:
        "Finding horizontal and vertical asymptotes | Rational expressions | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "1-10": [
    {
      youtubeId: "qGCKjuhA4eQ",
      title:
        "Horizontal and Vertical Asymptotes - Slant / Oblique - Holes - Rational Function - Domain & Range",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "qoMimDT7D8w",
      title:
        "Discontinuities of rational functions | Mathematics III | High School Math | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "uNFTcN4ZZMo",
      title:
        "Connecting equivalent forms of rational functions | AP®︎/College Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "1-11": [
    {
      youtubeId: "_FSXJmESFmQ",
      title: "Long Division With Polynomials - The Easy Way!",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "FXgV9ySNusc",
      title:
        "Polynomial division | Polynomial and rational functions | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "iPwrDWQ7hPc",
      title:
        "Binomial theorem | Polynomial and rational functions | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "1-12": [
    {
      youtubeId: "Tmdrjs9xufc",
      title: "Transformations of Functions | Precalculus",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "RttvubuBhAE",
      title:
        "Shifting functions introduction | Transformations of functions | Algebra 2 | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "mR2y_kohZIw",
      title:
        "Reflecting functions introduction | Transformations of functions | Algebra 2 | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "1-13": [
    {
      youtubeId: "z_hEVWSkQHo",
      title: "Quadratic Regression",
      channel: "Khan Academy",
    },
    {
      youtubeId: "CxEFOozrMSE",
      title: "Linear, Quadratic, and Exponential Models",
      channel: "Khan Academy",
    },
  ],
  "1-14": [
    {
      youtubeId: "Uzw9tsGq2Pw",
      title: "Graphing Piecewise Functions - Precalculus",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "tedzsRH0Jas",
      title:
        "Piecewise function formula from graph | Functions and their graphs | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "2-1": [
    {
      youtubeId: "XZJdyPkCxuE",
      title: "Arithmetic Sequences and Arithmetic Series - Basic Introduction",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "zRKZ0-kOUZM",
      title: "Geometric Series and Geometric Sequences - Basic Introduction",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "_cooC3yG_p0",
      title:
        "Introduction to arithmetic sequences | Sequences, series and induction | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "pXo0bG4iAyg",
      title:
        "Introduction to geometric sequences | Sequences, series and induction | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "2-2": [
    {
      youtubeId: "e5nwJKUc3bA",
      title:
        "Exponential Growth and Decay Word Problems & Functions - Algebra & Precalculus",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "721RrH6auoU",
      title:
        "Linear vs. exponential growth: from data | High School Math | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "bCATlDyFm9Y",
      title: "Exponential vs. linear growth | Math | Khan Academy (IN accent)",
      channel: "Khan Academy India - English",
    },
  ],
  "2-3": [
    {
      youtubeId: "DASfP8KAyvs",
      title: "How To Graph Exponential Functions",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "3G5WluJ7LFA",
      title:
        "Graphing Exponential Functions With e, Transformations, Domain and Range, Asymptotes, Precalculus",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "9SOSfRNCQZQ",
      title:
        "Graphing exponential functions | Exponential and logarithmic functions | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "83gM3ufe1Nw",
      title:
        "Transforming exponential graphs | Mathematics III | High School Math | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "2-4": [
    {
      youtubeId: "kAOuvdxv7Wg",
      title: "Exponent Rules - Formulas and Equations",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "Y6wNiYcuCoE",
      title:
        "Simplifying an exponential expression | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "vSijVSL3ChU",
      title:
        "Rewriting an exponential expression in a hairier way | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "2-5": [
    {
      youtubeId: "k4LLdFFLRmQ",
      title: "Compound Interest & Population Growth Word Problems - Logarithms",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "m5Tf6vgoJtQ",
      title:
        "Exponential growth and decay word problems | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "v4IdaXvyE7U",
      title: "Introduction to exponential decay",
      channel: "Khan Academy",
    },
  ],
  "2-6": [
    {
      youtubeId: "yMgFHbjbAW8",
      title: "Introduction to residuals and least squares regression",
      channel: "Khan Academy",
    },
    {
      youtubeId: "VamMrPZ-8fc",
      title:
        "Residual plots | Exploring bivariate numerical data | AP Statistics | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "2-7": [
    {
      youtubeId: "ZFPkQkURSxk",
      title: "Composite Functions",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "tZRfNSZ1Gww",
      title:
        "Composite Functions Domain Fractions & Square Roots / Radicals - Inverse Functions & Graphs",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "wUNWjd4bMmw",
      title:
        "Introduction to function composition | Functions and their graphs | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "lxtlwnCV-HM",
      title:
        "Evaluating composite functions | Mathematics III | High School Math | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "2-8": [
    {
      youtubeId: "TN4ybFiuV3k",
      title: "Introduction to Inverse Functions",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "GsIo3B46yjU",
      title:
        "Inverse Functions - Domain & range-  With Fractions, Square Roots, & Graphs",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "W84lObmOp8M",
      title:
        "Introduction to function inverses | Functions and their graphs | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "2-9": [
    {
      youtubeId: "kqVpPSzkTYA",
      title: "Logarithms - The Easy Way!",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "Z5myJ8dg_rM",
      title: "Logarithms | Logarithms | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "mQTWzLpCcW0",
      title: "Introduction to Logarithms",
      channel: "Khan Academy",
    },
  ],
  "2-10": [
    {
      youtubeId: "ihkYZOwPetM",
      title: "How To Find The Inverse of Exponential Functions",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "hNsvGz7JPJQ",
      title: "Inverse of Logarithmic Functions - PreCalculus",
      channel: "The Organic Chemistry Tutor",
    },
  ],
  "2-11": [
    {
      youtubeId: "-nptxS9rZNA",
      title: "Graphing Logarithmic Functions",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "2Vvs9hU3pBI",
      title:
        "Graphing Logarithmic Functions With Transformations, Asymptotes, and Domain & Range",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "DuYgVVU_BwY",
      title:
        "Graphing logarithmic functions | Exponential and logarithmic functions | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "K_PiPfYxtao",
      title:
        "Comparing exponential and logarithmic functions | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "2-12": [
    {
      youtubeId: "Jtv9Lnf7Zw8",
      title: "Properties of Logarithms",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "OIz-5MyJA3g",
      title: "Expanding Logarithmic Expressions",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "PupNgv49_WY",
      title:
        "Introduction to logarithm properties | Logarithms | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "RhzXX5PbsuQ",
      title:
        "Using multiple logarithm properties to simplify | Logarithms | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "2-13": [
    {
      youtubeId: "oVUJMVR1JpA",
      title:
        "Solving Exponential Equations With Different Bases Using Logarithms - Algebra",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "fnhFneOz6n8",
      title: "Solving Logarithmic Equations",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "R443Db-wJ5o",
      title:
        "Solving exponential equation with logarithm | Logarithms | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "Kv2iHde7Xgw",
      title:
        "Solving logarithmic equations | Exponential and logarithmic functions | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "2-14": [
    {
      youtubeId: "A1H4j97paI4",
      title:
        "Transforming nonlinear data | More on regression | AP Statistics | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "WDO-eotwPP8",
      title:
        "Constructing models of data sets using technology and regressions | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "2-15": [
    {
      youtubeId: "sBhEi4L91Sg",
      title: "Logarithmic scale | Logarithms | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "vnNlvnnBX0I",
      title:
        "Exponential decay and semi-log plots | Nuclear chemistry | Chemistry | Khan Academy",
      channel: "Khan Academy Organic Chemistry",
    },
  ],
  "3-1": [
    {
      youtubeId: "s4cLM0l1gd4",
      title:
        "Midline, amplitude and period of a function | Graphs of trig functions | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "GIhvaBecuO8",
      title:
        "Exploring the characteristics of periodic functions | AP®︎/College Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "8Z60_yXX4xA",
      title:
        "How To Evaluate Trigonometric Functions Using Periodic Properties - Trigonometry",
      channel: "The Organic Chemistry Tutor",
    },
  ],
  "3-2": [
    {
      youtubeId: "EnwWxMZVBeg",
      title:
        "Introduction to radians | Unit circle definition of trig functions | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "57VrEiEPD1I",
      title: "The Unit Circle, Basic Introduction, Trigonometry",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "ZffZvSH285c",
      title: "Unit Circle Definition of Trig Functions",
      channel: "Khan Academy",
    },
  ],
  "3-3": [
    {
      youtubeId: "bTdjcvm6pPo",
      title: "How To Find The Exact Values of Trig Functions",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "gdJq1QunN-o",
      title: "How To Remember The Unit Circle Fast!",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "tzQ7arA917E",
      title:
        "Symmetry of trig values | Trig identities and examples | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "1m9p9iubMLU",
      title: "Introduction to the unit circle | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "3-4": [
    {
      youtubeId: "bm8oYKKlCXI",
      title: "How To Graph Trigonometric Functions | Trigonometry",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "2zoiW4PdVKo",
      title: "Graph of the sine function",
      channel: "Khan Academy",
    },
    {
      youtubeId: "vHYI93UV5Kg",
      title: "Graphing trig functions",
      channel: "Khan Academy",
    },
  ],
  "3-5": [
    {
      youtubeId: "Vw-RwPBWS8g",
      title:
        "Graphing Sine and Cosine Trig Functions With Transformations, Phase Shifts, Period - Domain & Range",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "s4cLM0l1gd4",
      title:
        "Midline, amplitude and period of a function | Graphs of trig functions | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "SBqnRja4CW4",
      title:
        "Example: Amplitude and period | Graphs of trig functions | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "3-6": [
    {
      youtubeId: "fo_q9mEAFp4",
      title:
        "Graphing Trigonometric Functions, Phase Shift, Period, Transformations, Tangent, Cosecant, Cosine",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "QnuCfZD2Xyw",
      title:
        "Graphing sinusoidal functions with transformations | AP®︎/College Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "0zCcFSO8ouE",
      title:
        "Example: Amplitude and period transformations | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "uBVhtGL9y88",
      title:
        "Example: Amplitude and period cosine transformations | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "3-7": [
    {
      youtubeId: "RX0DY9eRp8g",
      title:
        "Modeling temperature through the day | Graphs of trig functions | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "3-8": [
    {
      youtubeId: "XwyawGBo3Lw",
      title:
        "Understanding the tangent function | AP®︎/College Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "FK6-tZ5D7xM",
      title:
        "Tangent graph | Graphs of trig functions | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "3-9": [
    {
      youtubeId: "jt7p-mCC0ng",
      title: "Evaluating Inverse Trigonometric Functions",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "JGU74wbZMLg",
      title: "Inverse trig functions: arcsin | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "Idxeo49szW0",
      title: "Inverse trig functions: arctan | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "3-10": [
    {
      youtubeId: "kEcbxiLeGTc",
      title: "Solving Trigonometric Equations By Finding All Solutions",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "eZPEW2hVUd0",
      title:
        "How To Solve Trigonometric Equations With Multiple Angles - Trigonometry",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "VMAMARmmDac",
      title:
        "Solving Trigonometric Equations Using Identities, Multiple Angles, By Factoring, General Solution",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "ES15mSuqHM8",
      title:
        "Sine equation algebraic solution set | Trigonometry | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "c-VkOXIGTqU",
      title:
        "Interpreting solutions of trigonometric equations | Trigonometry | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "3-11": [
    {
      youtubeId: "UeuuFqbTYgA",
      title: "Reciprocal Identities - Evaluating Secant and Cosecant Functions",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "Q7htxHDN8LE",
      title:
        "Secant (sec), cosecant (csc) and cotangent (cot) example | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "3-12": [
    {
      youtubeId: "TpADRvW8zm8",
      title:
        "Pythagorean Identities - Examples & Practice Problems, Trigonometry",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "SE5SBTgrwH8",
      title:
        "Double Angle Identities & Formulas of Sin, Cos & Tan - Trigonometry",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "soIt2TwV6Xk",
      title:
        "Using the Pythagorean trig identity | Trig identities and examples | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "yV4Xa8Xtmrc",
      title:
        "Angle addition formula with cosine | Trig identities and examples | Trigonometry | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "3-13": [
    {
      youtubeId: "aSdaT62ndYE",
      title:
        "Polar Coordinates Basic Introduction, Conversion to Rectangular, How to Plot Points, Negative R Valu",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "flTz_pSzVFI",
      title:
        "Polar Equations to Rectangular Equations, Precalculus, Examples and Practice Problems",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "LWje358QRkU",
      title:
        "Converting polar and rectangular coordinates | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "3-14": [
    {
      youtubeId: "jO4lwddfeDA",
      title: "How To Graph Polar Equations",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "KbPj4xXrBrk",
      title:
        "Graphing polar functions | AP®︎/College Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "oDKomV5oLrI",
      title:
        "Describing characteristics of polar function graphs | AP®︎/College Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "3-15": [
    {
      youtubeId: "jO4lwddfeDA",
      title: "How To Graph Polar Equations",
      channel: "The Organic Chemistry Tutor",
      note: "Covers graphing polar curves, which is the first step before rates of change.",
    },
  ],
  "4-1": [
    {
      youtubeId: "97pe-QlSGqA",
      title:
        "Parametric Equations Introduction, Eliminating The Paremeter t, Graphing Plane Curves, Precalculus",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "m6c6dlmUT1c",
      title:
        "Parametric equations 1 | Parametric equations and polar coordinates | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "4-2": [
    {
      youtubeId: "pNiydPVY6Z8",
      title:
        "Parametric equations for projectile motion | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "wToSIQJ2o_8",
      title:
        "Parametric equations 2 | Parametric equations and polar coordinates | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "4-3": [
    {
      youtubeId: "s0C08510fHs",
      title:
        "Finding average rate of change of parametric planar motion functions over an interval | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "4-4": [
    {
      youtubeId: "MkjazYnvNP8",
      title:
        "How To Find The Vector Equation of a Line and Symmetric & Parametric Equations",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "IReD6c_njOY",
      title:
        "Parametric equations 4 | Parametric equations and polar coordinates | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "4-5": [
    {
      youtubeId: "eKygWXbAZRI",
      title:
        "Parameterizing implicitly defined functions | AP®︎/College Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "4-6": [
    {
      youtubeId: "PLrgwD9TleU",
      title:
        "Conic Sections - Circles, Ellipses, Parabolas, Hyperbola - How To Graph & Write In Standard Form",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "0A7RR0oy2ho",
      title:
        "Introduction to conic sections | Conic sections | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "lvAYFUIEpFI",
      title:
        "Conic sections: Intro to ellipse | Conic sections | Algebra II | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "4-7": [
    {
      youtubeId: "OPSCKXXvWiM",
      title:
        "Writing Equations of Ellipses In Standard Form and Graphing Ellipses - Conic Sections",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "_JrQF8Rkaio",
      title:
        "Ellipse standard equation from graph | Precalculus | High School Math | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "4-8": [
    {
      youtubeId: "dC4cudpxVQw",
      title:
        "How To Find The Components of a Vector Given Magnitude and Direction",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "VzX8KJKFhlM",
      title: "Dot Product of Two Vectors",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "jCkhbKFZgLk",
      title: "Unit vectors | Vectors | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "yFPfO_eHJdY",
      title:
        "Adding vectors in magnitude and direction form | Vectors | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "4-9": [
    {
      youtubeId: "7fYDCUIvZnM",
      title:
        "Position vector valued functions | Multivariable Calculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "4-10": [
    {
      youtubeId: "2spTnAiQg4M",
      title: "How To Multiply Matrices - Quick & Easy!",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "yRwQ7A6jVLk",
      title: "Intro to Matrices",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "kT4Mp9EdVqs",
      title:
        "Matrix multiplication introduction | Matrices | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "4-11": [
    {
      youtubeId: "aiBgjz5xbyg",
      title: "Inverse of a 2x2 Matrix",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "3ROzG6n4yMc",
      title:
        "Determinant of 3x3 Matrices, 2x2 Matrix, Precalculus Video Tutorial",
      channel: "The Organic Chemistry Tutor",
    },
    {
      youtubeId: "01c12NaUQDw",
      title: "Inverse of a 2x2 matrix | Matrices | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "OU9sWHk_dlw",
      title:
        "Finding the determinant of a 2x2 matrix | Matrices | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "4-12": [
    {
      youtubeId: "PtjdhADnJi4",
      title:
        "Matrices as transformations of the plane | Matrices | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
    {
      youtubeId: "PErhLkQcpZ8",
      title:
        "Linear transformations as matrix vector products | Linear Algebra | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "4-13": [
    {
      youtubeId: "vCkvVAvmJwY",
      title:
        "Working with matrices as transformations of the plane | Matrices | Precalculus | Khan Academy",
      channel: "Khan Academy",
    },
  ],
  "4-14": [
    {
      youtubeId: "Ws63I3F7Moc",
      title:
        "Origin of Markov chains | Journey into information theory | Computer Science | Khan Academy",
      channel: "Khan Academy Labs",
      note: "The history behind transition matrices, the idea used in 4.14.",
    },
  ],
  "review-1": [
    {
      youtubeId: "oDvpjf43uXI",
      title:
        "AP Precalculus Unit 1 Summary Review - Polynomial and Rational Functions",
      channel: "Michael Porinchak - AP Statistics & AP Precalculus",
    },
    {
      youtubeId: "gkm7Cqt9W_g",
      title: "TOP 10 Concepts from AP Precalculus Unit 1 YOU NEED TO KNOW",
      channel: "Michael Porinchak - AP Statistics & AP Precalculus",
    },
  ],
  "review-2": [
    {
      youtubeId: "H2ECuXWNIFI",
      title:
        "AP Precalculus Unit 2 Summary Review - Exponential and Logarithmic Functions",
      channel: "Michael Porinchak - AP Statistics & AP Precalculus",
    },
    {
      youtubeId: "CnohWR0PlOw",
      title:
        "AP Precalculus Unit 2 Review | Best 45-Minute Complete Recap for Exam Day",
      channel: "Tutoring MaPhy",
    },
  ],
  "review-3": [
    {
      youtubeId: "UitWuiNXqYQ",
      title:
        "AP Precalculus Unit 3 Summary Review Trigonometric and Polar Functions",
      channel: "Michael Porinchak - AP Statistics & AP Precalculus",
    },
  ],
  exam: [
    {
      youtubeId: "8IXBgi8jMmg",
      title: "What the AP Precalculus Exam Will Look Like",
      channel: "Michael Porinchak - AP Statistics & AP Precalculus",
    },
  ],
};
