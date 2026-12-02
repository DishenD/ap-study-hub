import type { Lesson, Resource } from "@/lib/types";
import { apClassroom, releasedFrq } from "./helpers";

// AP Physics 1, Unit 1 — Kinematics.
// Topic numbers and titles follow the College Board AP Physics 1 Course and
// Exam Description (2024 revision). Notes are original, written for StudyHub.
// Every video ID and link below was checked to exist on 2026-11-30.

const unitResources: Resource[] = [
  {
    title: "AP Physics 1 Course and Exam Description (PDF)",
    url: "https://apcentral.collegeboard.org/media/pdf/ap-physics-1-course-and-exam-description.pdf",
    source: "College Board",
    kind: "official",
    note: "The official list of what can be tested. Unit 1 starts near page 25.",
  },
  {
    title: "AP Physics 1 past exam questions (free-response)",
    url: "https://apcentral.collegeboard.org/courses/ap-physics-1/exam/past-exam-questions",
    source: "College Board",
    kind: "official",
    note: "Real released FRQs with scoring guidelines. Best practice there is.",
  },
  {
    title: "College Physics for AP Courses 2e — free textbook",
    url: "https://openstax.org/details/books/college-physics-ap-courses-2e",
    source: "OpenStax (CC BY 4.0)",
    kind: "textbook",
    note: "Chapter 2 is one-dimensional kinematics, Chapter 3 is two-dimensional.",
  },
];

export const unit1Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 1.1
  {
    id: "1-1",
    code: "1.1",
    title: "Scalars and Vectors in One Dimension",
    summary:
      "Some quantities only need a size. Others need a size and a direction. Knowing which is which is the foundation of the whole course.",
    notes: [
      { type: "h", text: "The big idea" },
      {
        type: "analogy",
        text: 'If a friend asks how far you drove, "20 miles" is a full answer. If they ask where you are, "20 miles" isn\'t enough. You need "20 miles north of home." The first is a scalar. The second is a vector.',
      },
      {
        type: "p",
        text: "A scalar has only a magnitude (a size). A vector has a magnitude and a direction. In one dimension there are only two directions, so we show direction with a sign: + for one way, − for the other. You choose which way is positive, then stick with it for the whole problem.",
      },
      { type: "h", text: "Which is which" },
      {
        type: "list",
        items: [
          "Scalars: distance, speed, time, mass, energy, temperature",
          "Vectors: position, displacement, velocity, acceleration, force",
        ],
      },
      { type: "h", text: "Distance vs. displacement" },
      {
        type: "p",
        text: "Distance is the total length of the path you traveled. Displacement is the straight-line change in position, from where you started to where you ended, including direction.",
      },
      { type: "eq", text: "Δx = x_f − x_i", label: "Displacement" },
      {
        type: "p",
        text: "Walk 40 m east, then 15 m west. Distance = 40 + 15 = 55 m. Displacement = +40 + (−15) = +25 m, which means 25 m east.",
      },
      { type: "h", text: "Speed vs. velocity" },
      { type: "eq", text: "average speed = distance ÷ time", label: "Scalar" },
      { type: "eq", text: "v_avg = Δx ÷ Δt", label: "Vector" },
      {
        type: "mistake",
        text: 'A negative velocity does not mean "slowing down." It only means "moving in the direction you called negative." Something moving at −8 m/s is going faster than something at +3 m/s.',
      },
      {
        type: "mistake",
        text: "Run one full lap of a track and end where you started: your distance is the whole lap, but your displacement, and so your average velocity, is zero.",
      },
    ],
    definitions: [
      {
        term: "Scalar",
        meaning: "A quantity with magnitude only (e.g. 5 s, 12 m, 3 kg).",
      },
      {
        term: "Vector",
        meaning:
          "A quantity with magnitude and direction (e.g. 12 m east, −4 m/s).",
      },
      {
        term: "Magnitude",
        meaning:
          "The size of a quantity, always positive. The magnitude of −4 m/s is 4 m/s.",
      },
      {
        term: "Position (x)",
        meaning: "Where an object is, measured from a chosen origin.",
      },
      {
        term: "Distance",
        meaning: "Total path length traveled. A scalar; never negative.",
      },
      {
        term: "Displacement (Δx)",
        meaning: "Change in position, final minus initial. A vector.",
      },
      { term: "Speed", meaning: "How fast, with no direction. A scalar." },
      {
        term: "Velocity",
        meaning: "Rate of change of position, with direction. A vector.",
      },
    ],
    videos: [
      {
        youtubeId: "rRWoL812RvU",
        title: "Concept Video 1: Vector, Scalar, Distance, and Displacement",
        channel: "Physics with Beth and Beth",
      },
      {
        youtubeId: "rcDXQ-5H8mk",
        title: "Scalars and Vectors",
        channel: "The Organic Chemistry Tutor",
      },
      {
        youtubeId: "-Py2zI29THg",
        title: "Distance, Displacement, Average Speed, Average Velocity",
        channel: "The Organic Chemistry Tutor",
        note: "Lots of worked examples — good after the notes.",
      },
    ],
    resources: [
      {
        title: "Physics Classroom — 1-D Kinematics",
        url: "https://www.physicsclassroom.com/class/1DKin",
        source: "The Physics Classroom",
        kind: "article",
        note: "Lesson 1 covers scalars, vectors, distance and displacement.",
      },
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 1.2
  {
    id: "1-2",
    code: "1.2",
    title: "Displacement, Velocity, and Acceleration",
    summary:
      "Acceleration is how quickly velocity changes. With constant acceleration, four equations describe the motion completely.",
    notes: [
      { type: "h", text: "What acceleration really means" },
      {
        type: "analogy",
        text: "Velocity is how fast your position changes. Acceleration is how fast your velocity changes. It's \"the change of the change.\" A car going a steady 60 mph on a straight highway has zero acceleration, even though it's moving fast.",
      },
      { type: "eq", text: "a_avg = Δv ÷ Δt", label: "Average acceleration" },
      {
        type: "p",
        text: 'Units are m/s², which you can read as "meters per second, every second." An acceleration of 4 m/s² means the velocity changes by 4 m/s each second.',
      },
      { type: "h", text: "Speeding up or slowing down?" },
      {
        type: "p",
        text: "Compare the signs of velocity and acceleration. Same sign → speeding up. Opposite signs → slowing down. That's all there is to it.",
      },
      {
        type: "list",
        items: [
          "v = +, a = + → speeding up (moving + direction)",
          "v = −, a = − → speeding up (moving − direction)",
          "v = +, a = − → slowing down",
          "v = −, a = + → slowing down",
        ],
      },
      {
        type: "h",
        text: "The kinematic equations (constant acceleration only)",
      },
      { type: "eq", text: "v = v₀ + a·t" },
      { type: "eq", text: "x = x₀ + v₀·t + ½·a·t²" },
      { type: "eq", text: "v² = v₀² + 2a(x − x₀)" },
      { type: "eq", text: "x − x₀ = ½(v₀ + v)·t" },
      {
        type: "p",
        text: "Each equation leaves out one variable. Write down the three things you know and the one you want, then pick the equation that leaves out the one you don't care about.",
      },
      { type: "h", text: "Free fall" },
      {
        type: "p",
        text: "Anything moving only under gravity (no air resistance) has an acceleration of g = 9.8 m/s² downward, whether it's going up, coming down, or sitting at the very top of its path.",
      },
      {
        type: "mistake",
        text: "At the top of a throw the velocity is zero but the acceleration is NOT zero. It's still 9.8 m/s² down. If acceleration were zero there, the ball would just float.",
      },
      {
        type: "mistake",
        text: "The kinematic equations only work when acceleration is constant. If acceleration changes, use graphs instead.",
      },
    ],
    definitions: [
      {
        term: "Acceleration",
        meaning: "Rate of change of velocity. A vector, in m/s².",
      },
      {
        term: "Uniformly accelerated motion (UAM)",
        meaning:
          "Motion with constant acceleration; the kinematic equations apply.",
      },
      {
        term: "Free fall",
        meaning:
          "Motion where gravity is the only force; a = 9.8 m/s² downward near Earth.",
      },
      {
        term: "g",
        meaning:
          "Magnitude of free-fall acceleration near Earth's surface, 9.8 m/s² (AP equation sheet value).",
      },
      {
        term: "Instantaneous velocity",
        meaning:
          "Velocity at one exact moment — the slope of the position-time graph at that point.",
      },
    ],
    videos: [
      {
        youtubeId: "-3NLNS0QSNM",
        title: "Concept Video 4: Uniform Accelerated Motion (UAM)",
        channel: "Physics with Beth and Beth",
      },
      {
        youtubeId: "u0Vrjkcp7uM",
        title: "Problem Video 6: Free Fall",
        channel: "Physics with Beth and Beth",
        note: "Worked free-fall problems.",
      },
      {
        youtubeId: "P0UYC8S4kUI",
        title: "Acceleration & Velocity — One Dimensional Motion",
        channel: "The Organic Chemistry Tutor",
      },
      {
        youtubeId: "dHjWVlfNraM",
        title: "Kinematics in One Dimension",
        channel: "The Organic Chemistry Tutor",
        note: "Uses all four kinematic equations on many problem types.",
      },
      {
        youtubeId: "BVgemK1Y2wA",
        title: "Free Fall Physics Problems — Acceleration Due to Gravity",
        channel: "The Organic Chemistry Tutor",
      },
    ],
    resources: [
      {
        title: "Physics Classroom — 1-D Kinematics",
        url: "https://www.physicsclassroom.com/class/1DKin",
        source: "The Physics Classroom",
        kind: "article",
        note: "Lessons 1, 5 and 6 cover acceleration, free fall and the kinematic equations.",
      },
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 1.3
  {
    id: "1-3",
    code: "1.3",
    title: "Representing Motion",
    summary:
      "The same motion can be shown as a graph, an equation, a motion diagram, or words. Reading graphs is the single most tested skill in this unit.",
    notes: [
      { type: "h", text: "Slope and area: the two tools" },
      {
        type: "analogy",
        text: "Think of the three graphs as a family: position, velocity, acceleration. To go DOWN the family (x → v → a), take the slope. To go UP the family (a → v → x), take the area under the curve.",
      },
      {
        type: "list",
        items: [
          "Slope of position-time (x-t) graph = velocity",
          "Slope of velocity-time (v-t) graph = acceleration",
          "Area under v-t graph = displacement",
          "Area under a-t graph = change in velocity",
        ],
      },
      { type: "h", text: "Reading a position-time graph" },
      {
        type: "list",
        items: [
          "Flat line → at rest",
          "Straight sloped line → constant velocity",
          "Curve getting steeper → speeding up",
          "Curve getting flatter → slowing down",
          "Line going down → moving in the negative direction",
        ],
      },
      { type: "h", text: "Reading a velocity-time graph" },
      {
        type: "list",
        items: [
          "Flat line → constant velocity (zero acceleration)",
          "Line above the time axis → moving in the + direction",
          "Line below the time axis → moving in the − direction",
          "Line crossing the time axis → the object turns around",
          "Area below the axis counts as negative displacement",
        ],
      },
      {
        type: "mistake",
        text: "Don't read a v-t graph as if it were a picture of the path. A v-t line going \"down\" doesn't mean the object is moving down. It means the velocity is decreasing.",
      },
      {
        type: "mistake",
        text: "The height of an x-t graph tells you WHERE the object is, not how fast it's going. Two objects at the same height on an x-t graph are at the same place, but they can have very different speeds.",
      },
    ],
    definitions: [
      {
        term: "Slope",
        meaning:
          "Rise over run of a graph; on an x-t graph it equals velocity.",
      },
      {
        term: "Area under the curve",
        meaning:
          "On a v-t graph, the area between the line and the time axis equals displacement.",
      },
      {
        term: "Motion diagram",
        meaning:
          "Dots showing an object's position at equal time intervals; wider spacing means faster.",
      },
      {
        term: "Turning point",
        meaning:
          "Where velocity changes sign — the v-t graph crosses zero, the x-t graph reaches a peak or valley.",
      },
    ],
    videos: [
      {
        youtubeId: "3r4MhXsQpfA",
        title: "Position/Velocity/Acceleration vs. Time Graphs (AP Physics 1)",
        channel: "Physics Done Phast",
      },
      {
        youtubeId: "16Vb6Mrcits",
        title: "AP Physics 1/C: Unit 1 Review — Kinematic Graph Review",
        channel: "Lon Cherryholmes",
      },
      {
        youtubeId: "nUb7xfkc0Ac",
        title: "Velocity-Time Graphs, Acceleration & Position-Time Graphs",
        channel: "The Organic Chemistry Tutor",
      },
      {
        youtubeId: "9qVCfiuPGZ0",
        title: "How to Calculate Displacement From a Velocity-Time Graph",
        channel: "The Organic Chemistry Tutor",
      },
      {
        youtubeId: "uXtNSB-JexE",
        title: "Concept Video 6.1: Position vs Time Graphs",
        channel: "Physics with Beth and Beth",
      },
      {
        youtubeId: "BpuBV74LcQw",
        title: "Concept Video 6.2: Graphing Velocity vs Time",
        channel: "Physics with Beth and Beth",
      },
      {
        youtubeId: "6bQ4HjZNwMc",
        title: "Motion Graphs — AP Physics 1: Unit 1 Review Supplement",
        channel: "Flipping Physics",
      },
    ],
    resources: [
      {
        title: "The Moving Man — PhET simulation",
        url: "https://phet.colorado.edu/en/simulations/moving-man",
        source: "PhET, University of Colorado Boulder",
        kind: "simulation",
        note: "Move the man and watch all three graphs draw themselves live.",
      },
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 1.4
  {
    id: "1-4",
    code: "1.4",
    title: "Reference Frames and Relative Motion",
    summary:
      "Velocity always depends on who's watching. To switch viewpoints, add or subtract velocities.",
    notes: [
      { type: "h", text: "Motion depends on the observer" },
      {
        type: "analogy",
        text: "Sitting on a plane, the person next to you isn't moving. To someone on the ground, that same person is moving at 250 m/s. Neither is wrong; they're measuring from different reference frames.",
      },
      {
        type: "p",
        text: "A reference frame is the viewpoint you measure motion from. AP Physics 1 uses inertial frames: frames that are at rest or moving at constant velocity, so that no acceleration is caused just by the viewpoint.",
      },
      { type: "h", text: "Adding velocities (one dimension)" },
      {
        type: "eq",
        text: "v(object rel. ground) = v(object rel. train) + v(train rel. ground)",
      },
      {
        type: "p",
        text: "Use signs for direction. Walking forward at +2 m/s on a train moving +20 m/s → +22 m/s relative to the ground. Walking backward (−2 m/s) → +18 m/s.",
      },
      { type: "h", text: "How fast is B moving as seen by A?" },
      { type: "eq", text: "v(B rel. A) = v(B) − v(A)" },
      {
        type: "list",
        items: [
          "Same direction → subtract speeds (a car passing you slowly)",
          "Opposite directions → add speeds (head-on, closing fast)",
        ],
      },
      {
        type: "mistake",
        text: "Order matters: v(B rel. A) = −v(A rel. B). If B sees A moving east at 5 m/s, A sees B moving west at 5 m/s.",
      },
      {
        type: "p",
        text: "Different frames can disagree about velocity and the shape of a path, but they agree about acceleration (for inertial frames). A ball dropped on a smoothly moving train falls straight down for the passenger, and in a parabola for someone on the ground.",
      },
    ],
    definitions: [
      {
        term: "Reference frame",
        meaning:
          "The viewpoint (and coordinate system) used to measure position and motion.",
      },
      {
        term: "Inertial frame",
        meaning: "A frame at rest or moving at constant velocity.",
      },
      {
        term: "Relative velocity",
        meaning:
          "The velocity of one object as measured from another object's frame.",
      },
    ],
    videos: [
      {
        youtubeId: "6X6h5CfSu9o",
        title: "AP Physics 1 — Unit 1 — Lesson 15 — Relative Motion",
        channel: "Allen Tsao The STEM Coach",
      },
      {
        youtubeId: "exSo4jPmBcY",
        title: "AP Physics 1, Unit 1: Relative Motion Demo",
        channel: "Physics with Beth and Beth",
        note: "Short real-world demo.",
      },
      {
        youtubeId: "_39hCnqbNXM",
        title: "Relative Velocity — Basic Introduction",
        channel: "The Organic Chemistry Tutor",
        note: "Also covers 2-D cases (boats, planes), which go beyond the AP 1 requirement.",
      },
      {
        youtubeId: "pdX74x3xiMk",
        title: "Reference Frames",
        channel: "The Organic Chemistry Tutor",
      },
    ],
    resources: [
      {
        title: "Physics Classroom — Relative Velocity and Riverboat Problems",
        url: "https://www.physicsclassroom.com/class/vectors/Lesson-1/Relative-Velocity-and-Riverboat-Problems",
        source: "The Physics Classroom",
        kind: "article",
      },
      ...unitResources,
    ],
  },

  // ------------------------------------------------------------------ 1.5
  {
    id: "1-5",
    code: "1.5",
    title: "Vectors and Motion in Two Dimensions",
    summary:
      "Split motion into horizontal and vertical parts that don't affect each other. That one move unlocks every projectile problem.",
    notes: [
      { type: "h", text: "Breaking vectors into components" },
      {
        type: "analogy",
        text: 'Walking diagonally across a city block is the same as walking some distance east plus some distance north. Components are just the "east part" and the "north part" of any vector.',
      },
      {
        type: "eq",
        text: "Aₓ = A·cos θ     A_y = A·sin θ",
        label: "θ measured from the +x axis",
      },
      {
        type: "eq",
        text: "A = √(Aₓ² + A_y²)     tan θ = A_y ÷ Aₓ",
        label: "Back to magnitude & angle",
      },
      { type: "h", text: "Projectile motion" },
      {
        type: "p",
        text: "Once something is launched and only gravity acts on it, the horizontal and vertical motions are independent. Their only link is time, which is the same for both.",
      },
      {
        type: "list",
        items: [
          "Horizontal: no acceleration → vₓ stays constant, x = vₓ·t",
          "Vertical: a = −9.8 m/s² → use the kinematic equations",
          "Time is shared: find it from one direction, use it in the other",
        ],
      },
      { type: "h", text: "Useful facts" },
      {
        type: "list",
        items: [
          "At the highest point: v_y = 0, but vₓ is unchanged, so the velocity is horizontal",
          "A ball dropped and a ball thrown sideways from the same height land at the same time",
          "Over level ground, up-time equals down-time, and it lands with the same speed it was launched at",
        ],
      },
      {
        type: "mistake",
        text: "Never use the full launch speed in a single-direction equation. If it's launched at 20 m/s at 30°, the vertical starting speed is 20·sin 30° = 10 m/s, not 20 m/s.",
      },
    ],
    definitions: [
      {
        term: "Component",
        meaning: "The part of a vector along one axis (x or y).",
      },
      {
        term: "Resultant",
        meaning: "The single vector equal to the sum of two or more vectors.",
      },
      {
        term: "Projectile",
        meaning: "An object moving only under gravity after being launched.",
      },
      {
        term: "Trajectory",
        meaning:
          "The path a projectile follows — a parabola without air resistance.",
      },
      {
        term: "Range",
        meaning: "Horizontal distance a projectile travels before landing.",
      },
    ],
    videos: [
      {
        youtubeId: "j1FPga9gd9s",
        title: "AP Physics 1 — Unit 1 — Lesson 14 — Projectile Motion",
        channel: "Allen Tsao The STEM Coach",
      },
      {
        youtubeId: "6PGwjUfKU3s",
        title: "AP Physics 1 — Projectile Motion: Horizontal Launch Problems",
        channel: "Fiveable",
      },
      {
        youtubeId: "tfItlGfPHyo",
        title: "How to Solve Projectile Motion Problems in Physics",
        channel: "The Organic Chemistry Tutor",
      },
      {
        youtubeId: "dC4cudpxVQw",
        title:
          "How to Find the Components of a Vector Given Magnitude and Direction",
        channel: "The Organic Chemistry Tutor",
      },
      {
        youtubeId: "xS-gdFgZel0",
        title: "Addition of Vectors by Means of Components",
        channel: "The Organic Chemistry Tutor",
      },
      {
        youtubeId: "HONuJrwrYDw",
        title: "Projectile Motion — AP Physics 1: Unit 1 Review Supplement",
        channel: "Flipping Physics",
      },
    ],
    resources: [
      {
        title: "Projectile Motion — PhET simulation",
        url: "https://phet.colorado.edu/en/simulations/projectile-motion",
        source: "PhET, University of Colorado Boulder",
        kind: "simulation",
        note: "Change the angle and speed and see the path and the components.",
      },
      {
        title: "Vector Addition — PhET simulation",
        url: "https://phet.colorado.edu/en/simulations/vector-addition",
        source: "PhET, University of Colorado Boulder",
        kind: "simulation",
      },
      {
        title: "Physics Classroom — What is a Projectile?",
        url: "https://www.physicsclassroom.com/class/vectors/Lesson-2/What-is-a-Projectile",
        source: "The Physics Classroom",
        kind: "article",
      },
      ...unitResources,
    ],
  },
];

// Videos that cover the whole unit — shown on the course page.
export const unit1ReviewVideos = [
  {
    youtubeId: "qP-9wwRrJbg",
    title: "AP Physics 1 — Unit 1 Review — Kinematics — Exam Prep",
    channel: "Flipping Physics",
  },
  {
    youtubeId: "Fx0AL7pGYLA",
    title:
      "AP Physics 1: Algebra Based — Unit 1 Review — Kinematics & Projectiles",
    channel: "Lon Cherryholmes",
  },
  {
    youtubeId: "OfLuYvHfR_A",
    title: "AP Physics 1 Exam Review (2025): Unit 1 Kinematics",
    channel: "Allen Tsao The STEM Coach",
  },
  {
    youtubeId: "c-Zpnz0e4go",
    title: "Fixing Unit 1 Misconceptions in AP Physics 1",
    channel: "Flipping Physics",
  },
];

// Real College Board questions for this unit.
export const unit1CollegeBoard = [
  releasedFrq(2026, 1, "water droplet from a fountain (projectile motion)"),
  releasedFrq(
    2023,
    2,
    "finding a cart's acceleration on a ramp from data (lab)",
  ),
  apClassroom(1),
];
