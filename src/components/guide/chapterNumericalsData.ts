export interface ChapterNumericalItem {
  id: string;
  chapter: string;
  subject: "Physics" | "Chemistry" | "Mathematics";
  grade: string;
  title: string;
  problemText: string;
  difficulty: "Easy" | "Medium" | "Exam-Favorite";
  formulaHint: string;
}

export const CHAPTER_NUMERICALS_DATA: ChapterNumericalItem[] = [
  // --- Physics: Light - Reflection and Refraction ---
  {
    id: "phys-light-1",
    chapter: "Light - Reflection and Refraction",
    subject: "Physics",
    grade: "Class 10",
    title: "Convex Mirror Image Position & Magnification",
    problemText: "A convex mirror used for rear-view on an automobile has a radius of curvature of 3.00 m. If a bus is located at 5.00 m from this mirror, find the position, nature and size of the image.",
    difficulty: "Exam-Favorite",
    formulaHint: "Mirror Formula: 1/f = 1/v + 1/u, f = R/2, m = -v/u",
  },
  {
    id: "phys-light-2",
    chapter: "Light - Reflection and Refraction",
    subject: "Physics",
    grade: "Class 10",
    title: "Concave Mirror Real Magnified Image",
    problemText: "A concave mirror produces three times magnified (real) image of an object placed at 10 cm in front of it. Where is the image located?",
    difficulty: "Medium",
    formulaHint: "m = -v/u = -3 => v = 3u",
  },
  {
    id: "phys-light-3",
    chapter: "Light - Reflection and Refraction",
    subject: "Physics",
    grade: "Class 10",
    title: "Refractive Index & Speed of Light",
    problemText: "Light enters from air to glass having refractive index 1.50. What is the speed of light in glass? (The speed of light in vacuum is 3 × 10^8 m/s).",
    difficulty: "Easy",
    formulaHint: "n = c / v => v = c / n",
  },

  // --- Physics: Electricity & Circuits ---
  {
    id: "phys-elec-1",
    chapter: "Electricity & Circuits",
    subject: "Physics",
    grade: "Class 10",
    title: "Series Combination with Battery",
    problemText: "An electric lamp of resistance 20 Ω and a conductor of 4 Ω resistance are connected in series to a 6 V battery. Calculate: (a) total resistance of the circuit, (b) current through the circuit, and (c) potential difference across the electric lamp and conductor.",
    difficulty: "Exam-Favorite",
    formulaHint: "R_total = R1 + R2, I = V / R_total, V1 = I * R1",
  },
  {
    id: "phys-elec-2",
    chapter: "Electricity & Circuits",
    subject: "Physics",
    grade: "Class 10",
    title: "Wire Doubled on Itself Resistance",
    problemText: "A 4 Ω resistance wire is doubled on itself. Calculate the new resistance of the wire.",
    difficulty: "Exam-Favorite",
    formulaHint: "R = ρ(L/A); when doubled, L' = L/2 and A' = 2A => R' = R/4",
  },
  {
    id: "phys-elec-3",
    chapter: "Electricity & Circuits",
    subject: "Physics",
    grade: "Class 10",
    title: "Electric Power & Heat Energy",
    problemText: "An electric iron consumes energy at a rate of 840 W when heating is at the maximum rate and 360 W when the heating is at the minimum. The voltage is 220 V. Calculate the current and the resistance in each case.",
    difficulty: "Medium",
    formulaHint: "P = V * I => I = P / V; R = V / I = V^2 / P",
  },

  // --- Physics: Motion & Kinematics (Class 9 / 11) ---
  {
    id: "phys-motion-1",
    chapter: "Motion & Laws of Motion",
    subject: "Physics",
    grade: "Class 9",
    title: "Uniform Acceleration & Distance Covered",
    problemText: "A car accelerates uniformly from 18 km/h to 36 km/h in 5 seconds. Calculate (a) the acceleration and (b) the distance covered by the car in that time.",
    difficulty: "Easy",
    formulaHint: "Convert km/h to m/s (multiply by 5/18), a = (v - u)/t, s = ut + 1/2 a t^2",
  },
  {
    id: "phys-motion-2",
    chapter: "Motion & Laws of Motion",
    subject: "Physics",
    grade: "Class 9",
    title: "Vertical Projectile Maximum Height",
    problemText: "A stone is thrown vertically upward with a velocity of 20 m/s. Find the maximum height reached and the total time taken to return to the ground. (Take g = 10 m/s²).",
    difficulty: "Exam-Favorite",
    formulaHint: "v² = u² - 2gh (at max height v = 0), t_up = u/g, t_total = 2 * t_up",
  },

  // --- Chemistry: Chemical Reactions & Stoichiometry ---
  {
    id: "chem-reaction-1",
    chapter: "Chemical Reactions and Equations",
    subject: "Chemistry",
    grade: "Class 10",
    title: "Action of Steam on Iron (Mass Calculation)",
    problemText: "Calculate the mass of iron (Fe) required to produce 11.2 litres of hydrogen gas (H₂) at STP by the reaction: 3Fe + 4H₂O → Fe₃O₄ + 4H₂. (Atomic mass: Fe = 56 u).",
    difficulty: "Exam-Favorite",
    formulaHint: "Mole concept: 4 moles H2 = 4 × 22.4 L at STP corresponds to 3 × 56 g of Fe",
  },
  {
    id: "chem-reaction-2",
    chapter: "Acids, Bases and Salts",
    subject: "Chemistry",
    grade: "Class 10",
    title: "Thermal Decomposition of Calcium Carbonate",
    problemText: "When 20 g of calcium carbonate (CaCO₃) is heated strongly, it decomposes to form calcium oxide (CaO) and carbon dioxide (CO₂). Calculate: (a) mass of CaO formed, and (b) volume of CO₂ liberated at STP.",
    difficulty: "Medium",
    formulaHint: "CaCO3 (100g) → CaO (56g) + CO2 (44g or 22.4 L at STP)",
  },

  // --- Mathematics: Quadratic Equations & Trigonometry ---
  {
    id: "math-quad-1",
    chapter: "Polynomials & Quadratic Equations",
    subject: "Mathematics",
    grade: "Class 10",
    title: "Hypotenuse & Sides Right Triangle Word Problem",
    problemText: "The hypotenuse of a right triangle is 6 m more than twice of the shortest side. If the third side is 2 m less than the hypotenuse, find the sides of the triangle.",
    difficulty: "Exam-Favorite",
    formulaHint: "Let shortest side = x. Hypotenuse = 2x + 6, Third side = 2x + 4. Use Pythagoras Theorem: (2x+6)² = x² + (2x+4)²",
  },
  {
    id: "math-trig-1",
    chapter: "Introduction to Trigonometry",
    subject: "Mathematics",
    grade: "Class 10",
    title: "Angle of Elevation Tower Height Problem",
    problemText: "A tower stands vertically on the ground. From a point on the ground which is 15 m away from the foot of the tower, the angle of elevation of the top of the tower is found to be 60°. Find the height of the tower.",
    difficulty: "Easy",
    formulaHint: "tan(60°) = Height / Base => √3 = h / 15 => h = 15√3 m ≈ 25.98 m",
  },
  {
    id: "math-coord-1",
    chapter: "Triangles & Coordinate Geometry",
    subject: "Mathematics",
    grade: "Class 10",
    title: "Section Formula Ratio Finding",
    problemText: "Find the ratio in which the y-axis divides the line segment joining the points (5, -6) and (-1, -4). Also find the point of intersection.",
    difficulty: "Medium",
    formulaHint: "Point on y-axis has x = 0. Use section formula: x = (m1*x2 + m2*x1)/(m1 + m2) = 0",
  },
];
