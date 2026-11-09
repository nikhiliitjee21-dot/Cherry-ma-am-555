/**
 * numericalPresetsData.ts
 * Curated classic Physics numerical problems from JEE/NEET/HC Verma for instant 1-tap testing.
 * Strict < 90 LOC.
 */

export interface NumericalProblemPreset {
  id: string;
  badge: string;
  source: string;
  title: string;
  problemText: string;
}

export const NUMERICAL_PROBLEM_PRESETS: NumericalProblemPreset[] = [
  {
    id: "incline-atwood-classic",
    badge: "Mechanics",
    source: "JEE Main / HC Verma",
    title: "Atwood Machine on Incline with Friction",
    problemText:
      "A 10 kg block is placed on a 35.3° rough inclined plane with coefficient of friction μ = 0.28. It is connected by a light string over a frictionless pulley at the top vertex to a 6.3 kg hanging mass. Determine whether the system accelerates, the net acceleration, and the string tension.",
  },
  {
    id: "incline-smooth-pulley",
    badge: "Laws of Motion",
    source: "NEET / NCERT",
    title: "Steep 45° Incline Pulley System",
    problemText:
      "A block of mass 12 kg rests on a 45° rough plane (μ = 0.2). A light inextensible string passes over a smooth pulley connecting it to a 10 kg vertical hanging mass. Calculate the tension in the string and system acceleration.",
  },
  {
    id: "projectile-cliff-classic",
    badge: "2D Kinematics",
    source: "HC Verma / JEE Main",
    title: "Parabolic Trajectory & Flight Range",
    problemText:
      "A football is kicked with an initial velocity of 25 m/s at an angle of 45° with the horizontal ground. Assuming g = 9.8 m/s² and negligible air resistance, find the maximum height reached, total time of flight, and horizontal range.",
  },
  {
    id: "spring-mass-harmonic",
    badge: "SHM & Oscillation",
    source: "NEET / CBSE Board",
    title: "Spring-Mass Restoring Force & Period",
    problemText:
      "A body of mass 2 kg is attached to a vertical spring with spring constant k = 180 N/m. It is pulled downward by 6 cm from equilibrium and released from rest. Find its time period of oscillation and maximum restoring force.",
  },
];
