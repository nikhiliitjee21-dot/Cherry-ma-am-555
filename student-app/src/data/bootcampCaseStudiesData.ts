/**
 * Master Case Studies Data for EDURACT 5-Day Maths Bootcamp (Section E - 12 Marks Guaranteed)
 * Exact CBSE Class 10 Mathematics Standard (Code 041) Blueprint
 * 
 * In CBSE Class 10 Board Exam:
 * - Section E contains 3 Case Studies of 4 Marks each = 12 Marks total.
 * - Each Case Study consists of 3 sub-questions: (i) [1M], (ii) [1M], (iii) [2M with internal choice].
 */
import { BootcampCaseStudy } from "../types/bootcampTypes";

export const BOOTCAMP_CASE_STUDIES: BootcampCaseStudy[] = [
  // ================= DAY 1: NUMBER SYSTEMS (HCF, LCM & REAL LIFE OPTIMIZATION) =================
  {
    id: "cs-day1",
    day: 1,
    chapter: "Real Numbers",
    title: "Eco-Park Tiling & Solar Distribution Grid",
    cbseSourceTag: "CBSE 2023 Standard & 2020 Board Blueprint",
    contextStory:
      "A city municipal corporation is constructing an eco-friendly pedestrian courtyard in a public park. The rectangular courtyard measures 18 m 72 cm in length and 13 m 20 cm in breadth. The chief architect plans to pave the courtyard with square granite tiles of maximum possible size, without cutting any tile. Concurrently, an automated solar battery station is installed where three solar inverter alarms beep at intervals of 12 minutes, 15 minutes, and 18 minutes respectively.",
    diagramCaption: "Figure: Rectangular courtyard (18.72 m × 13.20 m) paved with optimal square granite tiles (24 cm × 24 cm).",
    diagramSvg: `<svg viewBox="0 0 320 180" className="w-full h-36">
      <defs>
        <pattern id="tileGrid" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
        </pattern>
      </defs>
      <rect x="40" y="30" width="240" height="110" fill="url(#tileGrid)" stroke="#796AEF" strokeWidth="2.5" rx="4" />
      <line x1="40" y1="20" x2="280" y2="20" stroke="#796AEF" strokeWidth="1.5" />
      <text x="160" y="16" fill="#1E1B4B" fontSize="10.5" fontWeight="bold" textAnchor="middle">Length = 1872 cm (18.72 m)</text>
      <line x1="290" y1="30" x2="290" y2="140" stroke="#796AEF" strokeWidth="1.5" />
      <text x="296" y="90" fill="#1E1B4B" fontSize="10" fontWeight="bold" dominantBaseline="middle">1320 cm</text>
      <rect x="56" y="46" width="32" height="32" fill="#10B981" fillOpacity="0.25" stroke="#10B981" strokeWidth="2" />
      <text x="72" y="66" fill="#047857" fontSize="9" fontWeight="bold" textAnchor="middle">24×24</text>
      <text x="160" y="160" fill="#64748B" fontSize="9.5" fontWeight="600" textAnchor="middle">HCF(1872, 1320) = 24 cm tile size</text>
    </svg>`,
    subQuestions: [
      {
        partLabel: "(i)",
        marks: 1,
        statement:
          "Find the maximum edge length (in cm) of each square tile so that the entire courtyard is paved with whole tiles.",
        hint: "Convert dimensions into cm (1872 cm and 1320 cm) and find their HCF using prime factorisation.",
        modelAnswer: "24 cm",
        markingBreakdown: [
          "Length = 1872 cm, Breadth = 1320 cm",
          "HCF(1872, 1320) = 24 cm. Edge length = 24 cm. (1 Mark)",
        ],
      },
      {
        partLabel: "(ii)",
        marks: 1,
        statement:
          "Calculate the minimum number of square tiles required to pave the entire courtyard.",
        hint: "Number of tiles = (Area of courtyard) / (Area of 1 square tile).",
        modelAnswer: "4290 tiles",
        markingBreakdown: [
          "Number of tiles = (1872 × 1320) / (24 × 24) = 78 × 55 = 4290 tiles. (1 Mark)",
        ],
      },
      {
        partLabel: "(iii)",
        marks: 2,
        statement:
          "If all three solar inverter alarms beep together at 8:00 AM, at what time will they next beep together?",
        hint: "Find the LCM of 12, 15, and 18 minutes, then add it to 8:00 AM.",
        modelAnswer: "11:00 AM (after 180 minutes / 3 hours)",
        markingBreakdown: [
          "12 = 2² × 3, 15 = 3 × 5, 18 = 2 × 3² ⟹ LCM = 2² × 3² × 5 = 180 minutes. (1 Mark)",
          "180 minutes = 3 hours. Next beep time = 8:00 AM + 3 hours = 11:00 AM. (1 Mark)",
        ],
      },
      {
        partLabel: "(iii) [OR]",
        marks: 2,
        statement:
          "Find the smallest 4-digit number which is exactly divisible by 12, 15, and 18.",
        hint: "Smallest 4-digit number is 1000. Divide 1000 by LCM(12, 15, 18) = 180 and find required multiple.",
        modelAnswer: "1080",
        markingBreakdown: [
          "LCM(12, 15, 18) = 180. (0.5 Mark)",
          "Dividing 1000 by 180 gives remainder 100. (0.5 Mark)",
          "Required smallest 4-digit number = 1000 + (180 - 100) = 1080. (1 Mark)",
        ],
      },
    ],
    examinerTips: [
      "Always convert all measurements into the same unit (cm) first.",
      "For 'maximum possible size' problems use HCF; for 'recurring / alarm intervals' use LCM.",
      "In Part (iii), mention the final clock time (AM/PM) clearly.",
    ],
  },

  // ================= DAY 2: ARITHMETIC PROGRESSION (PRODUCTION & SEATING) =================
  {
    id: "cs-day2",
    day: 2,
    chapter: "Arithmetic Progressions",
    title: "Electric Vehicle Battery Production Line",
    cbseSourceTag: "CBSE 2023 Standard Set 1 & 2024 Sample Paper",
    contextStory:
      "An electric vehicle manufacturing plant plans to scale up its lithium battery pack production uniformly every month. The plant manufactured 600 battery packs in the 3rd month and 700 battery packs in the 7th month. Assuming the production increases uniformly by a fixed number every month, the production figures form an Arithmetic Progression (AP).",
    diagramCaption: "Figure: EV battery production linear growth sequence (AP: a = 550, d = +25 packs/month).",
    diagramSvg: `<svg viewBox="0 0 320 180" className="w-full h-36">
      <line x1="45" y1="140" x2="295" y2="140" stroke="#94A3B8" strokeWidth="2" />
      <line x1="45" y1="20" x2="45" y2="140" stroke="#94A3B8" strokeWidth="2" />
      <rect x="65" y="80" width="30" height="60" rx="3" fill="#796AEF" fillOpacity="0.75" />
      <text x="80" y="74" fill="#1E1B4B" fontSize="9" fontWeight="bold" textAnchor="middle">550</text>
      <text x="80" y="153" fill="#64748B" fontSize="9" fontWeight="bold" textAnchor="middle">M1</text>
      <rect x="110" y="70" width="30" height="70" rx="3" fill="#796AEF" fillOpacity="0.8" />
      <text x="125" y="64" fill="#1E1B4B" fontSize="9" fontWeight="bold" textAnchor="middle">575</text>
      <text x="125" y="153" fill="#64748B" fontSize="9" fontWeight="bold" textAnchor="middle">M2</text>
      <rect x="155" y="60" width="30" height="80" rx="3" fill="#796AEF" fillOpacity="0.85" />
      <text x="170" y="54" fill="#1E1B4B" fontSize="9" fontWeight="bold" textAnchor="middle">600</text>
      <text x="170" y="153" fill="#64748B" fontSize="9" fontWeight="bold" textAnchor="middle">M3</text>
      <rect x="235" y="30" width="30" height="110" rx="3" fill="#10B981" fillOpacity="0.85" />
      <text x="250" y="24" fill="#047857" fontSize="9" fontWeight="bold" textAnchor="middle">700</text>
      <text x="250" y="153" fill="#047857" fontSize="9" fontWeight="bold" textAnchor="middle">M7</text>
      <line x1="80" y1="70" x2="250" y2="25" stroke="#10B981" strokeWidth="2" strokeDasharray="4,3" />
      <text x="180" y="35" fill="#10B981" fontSize="10" fontWeight="bold">d = +25</text>
      <text x="170" y="172" fill="#64748B" fontSize="9.5" fontWeight="600" textAnchor="middle">Arithmetic Progression: an = 550 + (n-1)×25</text>
    </svg>`,
    subQuestions: [
      {
        partLabel: "(i)",
        marks: 1,
        statement:
          "Find the fixed monthly increase in the production of battery packs (common difference d).",
        hint: "a3 = a + 2d = 600, a7 = a + 6d = 700. Subtract the equations.",
        modelAnswer: "25 battery packs/month",
        markingBreakdown: [
          "(a + 6d) - (a + 2d) = 700 - 600 ⟹ 4d = 100 ⟹ d = 25. (1 Mark)",
        ],
      },
      {
        partLabel: "(ii)",
        marks: 1,
        statement:
          "Find the initial production in the 1st month (first term a).",
        hint: "Substitute d = 25 in a + 2d = 600.",
        modelAnswer: "550 battery packs",
        markingBreakdown: [
          "a + 2(25) = 600 ⟹ a = 600 - 50 = 550 packs. (1 Mark)",
        ],
      },
      {
        partLabel: "(iii)",
        marks: 2,
        statement:
          "Calculate the total production of battery packs in the first 10 months.",
        hint: "Use formula Sn = n/2 [2a + (n-1)d] with n = 10, a = 550, d = 25.",
        modelAnswer: "6625 battery packs",
        markingBreakdown: [
          "S10 = (10/2) [2(550) + (10 - 1)(25)] = 5 [1100 + 225] (1 Mark)",
          "= 5 × 1325 = 6625 battery packs. (1 Mark)",
        ],
      },
      {
        partLabel: "(iii) [OR]",
        marks: 2,
        statement:
          "In which month will the plant produce exactly 1000 battery packs?",
        hint: "Set an = a + (n-1)d = 1000 and solve for n.",
        modelAnswer: "19th month",
        markingBreakdown: [
          "550 + (n - 1)25 = 1000 ⟹ 25(n - 1) = 450 (1 Mark)",
          "n - 1 = 18 ⟹ n = 19. Production reaches 1000 in the 19th month. (1 Mark)",
        ],
      },
    ],
    examinerTips: [
      "Always write the standard general formula an = a + (n-1)d before substituting values.",
      "Check that n must be a positive integer in AP word problems.",
      "Do not forget to write unit 'packs' or 'months' in the final statement.",
    ],
  },

  // ================= DAY 3: GEOMETRY (TRIANGLES, CANOPY & CIRCLE TANGENTS) =================
  {
    id: "cs-day3",
    day: 3,
    chapter: "Circles & Triangles",
    title: "Circular Amphitheatre & Architectural Stage Canopy",
    cbseSourceTag: "CBSE 2024 Standard & 2022 Term 2 Blueprint",
    contextStory:
      "A university amphitheatre has a circular orchestra stage of radius r = 5 m with centre O. An overhead triangular lighting canopy connects an external control post P to two edge spotlight positions A and B on the circular stage boundary such that PA and PB are tangents to the circle. The distance of the external control post P from the centre O is 13 m. Furthermore, a 1.8 m tall spotlight technician casts a 2.4 m shadow on the ground at the same moment when the main canopy tower casts an 8 m shadow.",
    diagramCaption: "Figure: Circular orchestra stage (O, r = 5 m) with tangents PA and PB from external control post P (OP = 13 m).",
    diagramSvg: `<svg viewBox="0 0 320 200" className="w-full h-40">
      <circle cx="100" cy="100" r="50" fill="#EEF2FF" stroke="#796AEF" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="3" fill="#1E1B4B" />
      <text x="90" y="105" fill="#1E1B4B" fontSize="11" fontWeight="bold">O</text>
      <circle cx="230" cy="100" r="4" fill="#796AEF" />
      <text x="238" y="104" fill="#796AEF" fontSize="12" fontWeight="bold">P</text>
      <line x1="100" y1="100" x2="230" y2="100" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4,3" />
      <text x="165" y="93" fill="#64748B" fontSize="10" fontWeight="bold">OP = 13 m</text>
      <line x1="230" y1="100" x2="119" y2="54" stroke="#796AEF" strokeWidth="2.5" />
      <line x1="230" y1="100" x2="119" y2="146" stroke="#796AEF" strokeWidth="2.5" />
      <line x1="100" y1="100" x2="119" y2="54" stroke="#10B981" strokeWidth="2" />
      <line x1="100" y1="100" x2="119" y2="146" stroke="#10B981" strokeWidth="2" />
      <circle cx="119" cy="54" r="3.5" fill="#1E1B4B" />
      <text x="115" y="44" fill="#1E1B4B" fontSize="11" fontWeight="bold">A</text>
      <circle cx="119" cy="146" r="3.5" fill="#1E1B4B" />
      <text x="115" y="162" fill="#1E1B4B" fontSize="11" fontWeight="bold">B</text>
      <text x="96" y="74" fill="#10B981" fontSize="9.5" fontWeight="bold">r=5m</text>
      <text x="175" y="66" fill="#796AEF" fontSize="10" fontWeight="bold">PA = 12 m</text>
      <text x="175" y="138" fill="#796AEF" fontSize="10" fontWeight="bold">PB = 12 m</text>
    </svg>`,
    subQuestions: [
      {
        partLabel: "(i)",
        marks: 1,
        statement:
          "Find the length of each tangent line PA and PB from the control post to the circular stage.",
        hint: "Radius OA ⟂ tangent PA. In right △OAP, use Pythagoras theorem OP² = OA² + PA².",
        modelAnswer: "12 m",
        markingBreakdown: [
          "In right △OAP: PA² = OP² - OA² = 13² - 5² = 169 - 25 = 144 ⟹ PA = 12 m. (1 Mark)",
        ],
      },
      {
        partLabel: "(ii)",
        marks: 1,
        statement:
          "Using the properties of similar triangles formed by vertical objects and their shadows, find the height of the main canopy tower.",
        hint: "Ratio of height to shadow: (Height of technician) / (Shadow of technician) = (Height of tower) / (Shadow of tower).",
        modelAnswer: "6 m",
        markingBreakdown: [
          "1.8 / 2.4 = Height / 8 ⟹ Height = (1.8 × 8) / 2.4 = 6 m. (1 Mark)",
        ],
      },
      {
        partLabel: "(iii)",
        marks: 2,
        statement:
          "If ∠APB between the two spotlight tangents is 60°, find the length of the chord AB connecting the contact points.",
        hint: "In △PAB, PA = PB = 12 m. If ∠APB = 60°, then △PAB is equilateral.",
        modelAnswer: "12 m",
        markingBreakdown: [
          "PA = PB (tangents from external point) ⟹ ∠PAB = ∠PBA = (180° - 60°)/2 = 60°. (1 Mark)",
          "All angles are 60°, so △PAB is equilateral ⟹ AB = PA = 12 m. (1 Mark)",
        ],
      },
      {
        partLabel: "(iii) [OR]",
        marks: 2,
        statement:
          "Find the perimeter of the quadrilateral OAPB formed by the two radii and the two tangents.",
        hint: "Perimeter = OA + AP + PB + BO. Recall OA = OB = 5 m and AP = PB = 12 m.",
        modelAnswer: "34 m",
        markingBreakdown: [
          "OA = OB = 5 m (radii), PA = PB = 12 m (tangents) (1 Mark)",
          "Perimeter = 5 + 12 + 12 + 5 = 34 m. (1 Mark)",
        ],
      },
    ],
    examinerTips: [
      "Always state: 'Radius through point of contact is perpendicular to the tangent' (∠OAP = 90°).",
      "Mention Theorem 10.2: Tangents drawn from an external point to a circle are equal in length.",
      "Include units (m) in final results.",
    ],
  },

  // ================= DAY 4: TRIGONOMETRY (RADAR BEACON & COORDINATE GRID) =================
  {
    id: "cs-day4",
    day: 4,
    chapter: "Some Applications of Trigonometry",
    title: "Maritime Lighthouse & Coast Guard Surveillance",
    cbseSourceTag: "CBSE 2023 Standard Set 2 & 2020 Blueprint",
    contextStory:
      "A 75 m high coastal lighthouse is situated at the edge of a cliff. An observer from the top of the lighthouse observes two distress fishing boats, Boat A and Boat B, approaching the harbor along the same horizontal line. The angles of depression of the two boats from the top of the lighthouse are 30° and 45° respectively. At the same time, the coastal radar maps Boat A at coordinate position (4, 3) and harbor base station at (-2, -5) on a scaled navigational grid (1 grid unit = 1 km).",
    diagramCaption: "Figure: 75 m lighthouse with angles of depression 30° (Boat A) and 45° (Boat B) at sea level.",
    diagramSvg: `<svg viewBox="0 0 320 200" className="w-full h-40">
      <rect x="10" y="160" width="300" height="30" fill="#E0F2FE" rx="2" />
      <line x1="10" y1="160" x2="310" y2="160" stroke="#0284C7" strokeWidth="2" />
      <polygon points="45,45 60,45 68,160 37,160" fill="#334155" />
      <rect x="44" y="30" width="17" height="15" fill="#F59E0B" rx="2" />
      <circle cx="52.5" cy="37.5" r="4" fill="#FEF3C7" />
      <text x="52.5" y="24" fill="#1E1B4B" fontSize="10" fontWeight="bold" textAnchor="middle">Top (T)</text>
      <text x="22" y="105" fill="#334155" fontSize="10" fontWeight="bold">75 m</text>
      <line x1="52.5" y1="37.5" x2="160" y2="37.5" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4,3" />
      <line x1="52.5" y1="37.5" x2="135" y2="160" stroke="#796AEF" strokeWidth="2" />
      <line x1="52.5" y1="37.5" x2="255" y2="160" stroke="#10B981" strokeWidth="2" />
      <polygon points="125,160 145,160 140,168 130,168" fill="#796AEF" />
      <text x="135" y="154" fill="#796AEF" fontSize="10" fontWeight="bold" textAnchor="middle">Boat B (45°)</text>
      <polygon points="245,160 265,160 260,168 250,168" fill="#10B981" />
      <text x="255" y="154" fill="#047857" fontSize="10" fontWeight="bold" textAnchor="middle">Boat A (30°)</text>
      <path d="M 80,37.5 A 25,25 0 0,1 77,53" fill="none" stroke="#796AEF" strokeWidth="1.5" />
      <text x="88" y="52" fill="#796AEF" fontSize="9" fontWeight="bold">45°</text>
      <path d="M 100,37.5 A 45,45 0 0,1 96,49" fill="none" stroke="#10B981" strokeWidth="1.5" />
      <text x="108" y="44" fill="#10B981" fontSize="9" fontWeight="bold">30°</text>
    </svg>`,
    subQuestions: [
      {
        partLabel: "(i)",
        marks: 1,
        statement:
          "Find the distance of Boat B (with angle of depression 45°) from the foot of the lighthouse.",
        hint: "In right △ formed by lighthouse (75 m) and boat: tan 45° = 75 / distance. tan 45° = 1.",
        modelAnswer: "75 m",
        markingBreakdown: [
          "tan 45° = AB / d1 ⟹ 1 = 75 / d1 ⟹ d1 = 75 m. (1 Mark)",
        ],
      },
      {
        partLabel: "(ii)",
        marks: 1,
        statement:
          "Find the straight-line distance on the radar grid between Boat A (4, 3) and the harbor base station (-2, -5).",
        hint: "Use coordinate distance formula: d = √[(x2 - x1)² + (y2 - y1)²].",
        modelAnswer: "10 km",
        markingBreakdown: [
          "Distance = √[(-2 - 4)² + (-5 - 3)²] = √[(-6)² + (-8)²] = √[36 + 64] = √100 = 10 km. (1 Mark)",
        ],
      },
      {
        partLabel: "(iii)",
        marks: 2,
        statement:
          "Find the distance between the two boats (Boat A and Boat B). [Take √3 ≈ 1.732]",
        hint: "Distance of Boat A = 75√3 m. Distance between boats = 75√3 - 75 = 75(√3 - 1).",
        modelAnswer: "54.9 m",
        markingBreakdown: [
          "For Boat A: tan 30° = 75 / d2 ⟹ 1/√3 = 75 / d2 ⟹ d2 = 75√3 m. (1 Mark)",
          "Distance between boats = 75√3 - 75 = 75(1.732 - 1) = 75 × 0.732 = 54.9 m. (1 Mark)",
        ],
      },
      {
        partLabel: "(iii) [OR]",
        marks: 2,
        statement:
          "Find the coordinates of a patrol cutter situated halfway between Boat A (4, 3) and harbor base station (-2, -5).",
        hint: "Use midpoint formula: ((x1 + x2)/2, (y1 + y2)/2).",
        modelAnswer: "(1, -1)",
        markingBreakdown: [
          "Midpoint = ((4 + (-2))/2, (3 + (-5))/2) (1 Mark)",
          "= (2/2, -2/2) = (1, -1). (1 Mark)",
        ],
      },
    ],
    examinerTips: [
      "Always draw a horizontal line of sight when showing angles of depression.",
      "Show that angle of depression = angle of elevation by alternate interior angles.",
      "Keep calculations in terms of √3 until the final step.",
    ],
  },

  // ================= DAY 5: MENSURATION (SOLID SHAPES COMBINATIONS & WATER STORAGE) =================
  {
    id: "cs-day5",
    day: 5,
    chapter: "Surface Areas and Volumes",
    title: "Rural Water Mission Industrial Storage Reservoir",
    cbseSourceTag: "CBSE 2023 Standard Set 3 & 2024 Sample Paper",
    contextStory:
      "Under the Jal Jeevan Rural Water Mission, an engineering department is installing a clean drinking water overhead reservoir in a village. The reservoir is fabricated in the shape of a solid cylinder of radius r = 3.5 m and height h = 7 m, surmounted by a conical roof of the same radius and height 6 m. [Take π = 22/7]",
    diagramCaption: "Figure: Water reservoir combination of solid cylinder (r = 3.5 m, h = 7 m) surmounted by conical roof (h = 6 m).",
    diagramSvg: `<svg viewBox="0 0 320 220" className="w-full h-44">
      <line x1="160" y1="20" x2="160" y2="195" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3,3" />
      <polygon points="160,25 95,95 225,95" fill="#EEF2FF" stroke="#796AEF" strokeWidth="2.5" />
      <line x1="160" y1="25" x2="160" y2="95" stroke="#F59E0B" strokeWidth="1.5" />
      <text x="170" y="60" fill="#B45309" fontSize="10" fontWeight="bold">h = 6 m</text>
      <text x="115" y="55" fill="#796AEF" fontSize="10" fontWeight="bold">Slant l</text>
      <rect x="95" y="95" width="130" height="90" fill="#F8FAFC" stroke="#796AEF" strokeWidth="2.5" />
      <ellipse cx="160" cy="185" rx="65" ry="12" fill="#E0E7FF" stroke="#796AEF" strokeWidth="2" />
      <ellipse cx="160" cy="95" rx="65" ry="12" fill="none" stroke="#796AEF" strokeWidth="1.5" strokeDasharray="3,2" />
      <line x1="160" y1="95" x2="225" y2="95" stroke="#10B981" strokeWidth="2" />
      <circle cx="160" cy="95" r="2.5" fill="#1E1B4B" />
      <text x="185" y="90" fill="#10B981" fontSize="10" fontWeight="bold">r = 3.5 m</text>
      <line x1="80" y1="95" x2="80" y2="185" stroke="#334155" strokeWidth="1.5" />
      <line x1="75" y1="95" x2="85" y2="95" stroke="#334155" strokeWidth="1.5" />
      <line x1="75" y1="185" x2="85" y2="185" stroke="#334155" strokeWidth="1.5" />
      <text x="56" y="145" fill="#334155" fontSize="10.5" fontWeight="bold">h = 7 m</text>
      <text x="160" y="212" fill="#64748B" fontSize="10" fontWeight="600" textAnchor="middle">Total Tank Height = 6 m + 7 m = 13 m</text>
    </svg>`,
    subQuestions: [
      {
        partLabel: "(i)",
        marks: 1,
        statement:
          "Calculate the slant height (l) of the conical roof.",
        hint: "l = √(r² + h_cone²). Here r = 3.5 = 7/2 m, h_cone = 6 m.",
        modelAnswer: "6.95 m (or √48.25 m)",
        markingBreakdown: [
          "l² = (3.5)² + (6)² = 12.25 + 36 = 48.25 ⟹ l = √48.25 ≈ 6.95 m (or 13.9/2 m). (1 Mark)",
        ],
      },
      {
        partLabel: "(ii)",
        marks: 1,
        statement:
          "Calculate the curved surface area (CSA) of the cylindrical portion.",
        hint: "CSA of cylinder = 2πrh. r = 3.5 m, h = 7 m.",
        modelAnswer: "154 m²",
        markingBreakdown: [
          "CSA = 2 × (22/7) × 3.5 × 7 = 2 × 22 × 3.5 = 154 m². (1 Mark)",
        ],
      },
      {
        partLabel: "(iii)",
        marks: 2,
        statement:
          "Find the total water capacity (volume in m³) of the reservoir. [Volume of cylinder + Volume of cone]",
        hint: "Total Volume = πr²h_cyl + (1/3)πr²h_cone = πr² [h_cyl + h_cone/3].",
        modelAnswer: "346.5 m³",
        markingBreakdown: [
          "Volume = πr² [7 + 6/3] = (22/7) × (3.5)² × [7 + 2] = (22/7) × 12.25 × 9 (1 Mark)",
          "= 22 × 1.75 × 9 = 346.5 m³. (1 Mark)",
        ],
      },
      {
        partLabel: "(iii) [OR]",
        marks: 2,
        statement:
          "Convert the total water storage capacity into litres (1 m³ = 1000 litres) and find how many households it can supply if each household requires 770 litres per day.",
        hint: "Total litres = 346.5 × 1000 = 346500 litres. Divide by 770.",
        modelAnswer: "450 households",
        markingBreakdown: [
          "Total litres = 346.5 × 1000 = 346,500 litres. (1 Mark)",
          "Number of households = 346,500 / 770 = 450 households. (1 Mark)",
        ],
      },
    ],
    examinerTips: [
      "In total surface area of combined solid, the base between cylinder and cone is enclosed inside; DO NOT add it!",
      "Always write correct units (m² for area, m³ for volume, litres for liquid capacity).",
      "Factor out common terms (like πr²) before calculating to save time and reduce calculation mistakes.",
    ],
  },
];

/**
 * Returns the Case Study for a specific Bootcamp Day (1 to 5)
 */
export function getCaseStudyForDay(day: number): BootcampCaseStudy {
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem("eduract_admin_case_studies_v1");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const cs = parsed.find((item: BootcampCaseStudy) => item.day === day);
          if (cs) return cs;
        }
      }
    } catch {
      // Safe fallback to bundled case studies
    }
  }
  return BOOTCAMP_CASE_STUDIES.find((cs) => cs.day === day) || BOOTCAMP_CASE_STUDIES[0];
}
