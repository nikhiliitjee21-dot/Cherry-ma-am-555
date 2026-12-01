import { ExtractedChapterInsights } from "../../../types";
import { UnifiedPosterData } from "../../../types/unifiedInfographicTypes";

export function synthesizeHumanEyePoster(
  insights: ExtractedChapterInsights,
  subject: string,
  grade: string,
  title: string
): UnifiedPosterData {
  return {
    domain: "biology",
    heroHeader: {
      title: title.toUpperCase(),
      subtitle: `${subject} – ${grade} | Chapter: ${title}`,
      badgeIcon: "eye",
      stickyNote: "See Learn Explore",
      domain: "biology",
    },
    modules: [
      {
        id: "bio-mod-1-metrics",
        number: 1,
        title: "CORE BIOLOGICAL & OPTICAL METRICS",
        subtitle: "Key anatomical dimensions and optical limits for human vision.",
        colorTheme: "cyan",
        layoutType: "metrics_strip",
        data: {
          metrics: [
            { label: "Average Eyeball Diameter", value: "≈ 2.5 cm", note: "Spherical structure" },
            { label: "Least Distance of Distinct Vision", value: "25 cm", note: "Near point for normal eye" },
            { label: "Far Point", value: "∞ (Infinity)", note: "Distant object limit" },
            { label: "Total Power of Accommodation", value: "≈ 4 dioptres", note: "Lens power variation" },
          ],
        },
      },
      {
        id: "bio-mod-2-parts-functions",
        number: 2,
        title: "THE HUMAN EYE — ANATOMICAL PARTS & FUNCTIONS",
        subtitle: "Systematic light refraction and neural transmission.",
        colorTheme: "navy",
        layoutType: "systematic_table",
        data: {
          headers: ["Anatomical Part", "Key Role / Function", "Optical Significance"],
          rows: [
            { cols: ["Cornea", "Transparent front window bulging outward", "Causes ~75% of initial light refraction"] },
            { cols: ["Iris", "Pigmented circular muscular diaphragm", "Controls pupil aperture and eye color"] },
            { cols: ["Pupil", "Variable central black opening", "Regulates intensity of light entering the eye"] },
            { cols: ["Eye-lens", "Convex crystalline flexible protein lens", "Fine-tunes focal length for clear retina focus"] },
            { cols: ["Ciliary Muscles", "Circular muscular ring holding lens", "Contracts / relaxes to modify lens curvature"] },
            { cols: ["Retina", "Delicate light-sensitive neural screen", "Contains millions of rods and cones photoreceptors"] },
            { cols: ["Fovea (Yellow Spot)", "Central depression of retina", "Point of sharpest, highest-resolution color vision"] },
            { cols: ["Optic Nerve", "Bundle of ~1 million nerve fibers", "Carries electrical impulses from retina to visual cortex"] },
          ],
        },
      },
      {
        id: "bio-mod-3-pupil-retina",
        number: 3,
        title: "PUPIL DYNAMICS & RETINA: RODS vs CONES",
        subtitle: "Aperture adaptation and cellular photoreception contrast.",
        colorTheme: "purple",
        layoutType: "contrast_grid",
        data: {
          conceptA: {
            title: "Rods (Scotopic Vision)",
            definition: "Rod-shaped photoreceptors sensitive to dim light.",
            nature: "Night vision & grayscale",
            unit: "~120 million cells",
            dependsOn: "Rhodopsin pigment; peripheral retina distribution",
            points: ["✔ Highly sensitive in dim light", "✔ Night & twilight vision", "✖ No color detection"],
          },
          conceptB: {
            title: "Cones (Photopic Vision)",
            definition: "Cone-shaped photoreceptors sensitive to bright light and color.",
            nature: "Color vision & sharp detail",
            unit: "~6 million cells",
            dependsOn: "Iodopsin pigments; concentrated in Fovea",
            points: ["✔ Responsive in bright daylight", "✔ High acuity & primary colors (R, G, B)", "✖ Inactive in low light"],
          },
          pupilControl: {
            dimLight: "Iris relaxes radial muscles ➔ pupil dilates ➔ lets in more light",
            brightLight: "Iris contracts circular muscles ➔ pupil constricts ➔ protects from glare",
          },
        },
      },
      {
        id: "bio-mod-4-accommodation",
        number: 4,
        title: "MECHANICS OF THE POWER OF ACCOMMODATION",
        subtitle: "Accommodation = ability of the crystalline eye-lens to adjust its focal length.",
        colorTheme: "emerald",
        layoutType: "contrast_grid",
        data: {
          conceptA: {
            title: "Viewing Distant Objects (at Infinity)",
            definition: "Incoming light rays are parallel.",
            points: [
              "• Ciliary muscles: Relaxed",
              "• Suspensory ligaments: Tight",
              "• Lens shape: Thin (low curvature)",
              "• Focal length: Maximum",
              "• Converging power: Minimum",
              "• Result: Parallel rays focus cleanly on retina without muscular strain.",
            ],
          },
          conceptB: {
            title: "Viewing Nearby Objects (Close to 25 cm)",
            definition: "Incoming light rays are diverging.",
            points: [
              "• Ciliary muscles: Contracted",
              "• Suspensory ligaments: Loosened",
              "• Lens shape: Thick (highly convex)",
              "• Focal length: Minimum",
              "• Converging power: Maximum",
              "• Result: Diverging rays converge sharply on retina.",
            ],
          },
        },
      },
      {
        id: "bio-mod-5-limitations",
        number: 5,
        title: "STRUCTURAL LIMITATIONS & CRITICAL LIMITS",
        colorTheme: "rose",
        layoutType: "classified_cards",
        data: {
          cards: [
            {
              badge: "1. The 25 cm Barrier",
              condition: "Object held closer than 25 cm",
              examples: [
                "Ciliary muscles reach maximum contraction.",
                "Lens cannot become thicker.",
                "Rays focus behind the retina ➔ blurred vision & eye strain.",
              ],
              color: "rose",
            },
            {
              badge: "2. The Image Inversion Insight",
              condition: "Real and inverted image formed on retina",
              examples: [
                "Optical convex lens forms inverted image.",
                "Brain's visual cortex automatically corrects & interprets image as upright.",
              ],
              color: "purple",
            },
            {
              badge: "3. Distance Invariance Rule",
              condition: "Fixed image distance (v)",
              examples: [
                "Image distance (v) from lens to retina is fixed (≈ 2.5 cm).",
                "Eye changes focal length (f) to maintain sharp image for varying object distances (u).",
              ],
              color: "emerald",
            },
          ],
        },
      },
    ],
    bottomBar: {
      memoryChain: [
        { label: "CORNEA", formulaOrRule: "Primary refraction window", color: "blue" },
        { label: "PUPIL", formulaOrRule: "Aperture light regulation", color: "sky" },
        { label: "LENS", formulaOrRule: "Variable focal adjustment", color: "purple" },
        { label: "RETINA", formulaOrRule: "Rods (dim) + Cones (color)", color: "rose" },
        { label: "BRAIN", formulaOrRule: "Inversion correction", color: "teal" },
      ],
      highValueInsights: [
        "Image distance inside the eye is always constant (lens-to-retina distance ≈ 2.5 cm).",
        "Accommodation power is limited: bringing objects closer than 25 cm causes inevitable eye strain.",
        "Rods give black-and-white night vision; cones are responsible for vibrant color distinction.",
        "Blind spot has zero rods and cones where the optic nerve exits the eyeball.",
        "Lens formula applies: 1/f = 1/v - 1/u, with power P = 1/f (in meters).",
      ],
      footerSlogan: "SAME EYE ➔ SAME PHYSICS ➔ CLEARER VISION",
    },
  };
}
