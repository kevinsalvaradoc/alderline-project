import type { ServicePage } from "./types"

/**
 * Service pages (brief sections 4 and 12). Anything in [square brackets] is a
 * client placeholder.
 *
 * Compliance notes for editors:
 * - Insurance wording follows 815 ILCS 513. We inspect, document, explain,
 *   can be on site for the adjuster's inspection with our own estimate, and do
 *   the work. Never imply that we file, manage or negotiate a claim, decide
 *   coverage, or pay, waive or rebate a deductible.
 * - Windows, tuckpointing and interior restoration appear only on the
 *   storm-damage-restoration page.
 */
export const servicePages: ServicePage[] = [
  // ---------------------------------------------------------------- Roofing hub
  {
    path: "roofing",
    serviceId: "roofing",
    name: "Roofing",
    seo: {
      title: "Roofing Contractor in Chicago | Alderline Exteriors",
      description:
        "Roof replacement, roof repair, asphalt shingles and flat roofing on Chicago's northwest side and nearby suburbs. Honest inspections and written estimates.",
    },
    hero: {
      heading: "Roofing for Chicago homes",
      intro:
        "Roof replacement, repair and flat roofing for homes on Chicago's north and northwest side and nearby suburbs. We inspect first, explain what we find and recommend what the roof actually needs.",
      image: "roofing",
    },
    stops: ["Inspection", "Repair", "Replacement", "Flat roofs"],
    sections: [
      {
        heading: "Roofing services",
        body: [
          "Most roofs in our area are pitched asphalt shingle roofs, flat roofs, or a mix of both on the same building. We work on all three.",
        ],
        points: [
          {
            title: "Roof replacement",
            text: "Full tear-off and a new roof system, with asphalt shingles as the most common choice for pitched roofs.",
          },
          {
            title: "Roof repair",
            text: "Leaks, missing or damaged shingles, failed flashing and storm damage, fixed without replacing the whole roof when that is the right call.",
          },
          {
            title: "Flat roofing",
            text: "Low-slope roof systems for two-flats, three-flats, garages, additions and rear porches.",
          },
          {
            title: "Asphalt shingles",
            text: "The standard for pitched roofs in the Chicago area, installed with the underlayment, flashing and ventilation that make them last.",
          },
        ],
      },
      {
        heading: "Built for Chicago weather",
        body: [
          "Chicago roofs take freeze-thaw cycles, ice dams, heavy snow, summer thunderstorms, hail and strong wind. Most roof problems start at the edges and transitions: flashing, valleys, vents and the eaves where ice builds up.",
          "We look at those details on every inspection, because that is where water usually gets in first.",
        ],
      },
      {
        heading: "How we work",
        body: [
          "You get clear findings, photos and a written estimate you can read line by line. If a repair will do, we say so.",
        ],
        points: [
          {
            title: "Honest recommendations",
            text: "What your home needs, not what costs the most.",
          },
          {
            title: "Clear, responsive communication",
            text: "You always know what is happening on your project, and you get a quick answer when you ask.",
          },
          {
            title: "Clean job sites",
            text: "Materials staged neatly and debris cleared, so your home and yard are left the way we found them.",
          },
          {
            title: "One company for the exterior",
            text: "Roofing, siding and gutters coordinated by one team, so the pieces fit together.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Do you provide free estimates?",
        answer:
          "[Estimate policy pending from client: whether inspections and estimates are free, and any conditions.]",
        pending: true,
      },
      {
        question: "Do you handle roof repairs as well as full replacements?",
        answer:
          "Yes. We do both. After an inspection we tell you whether a repair is enough or whether the roof is near the end of its life, and we show you the photos that support that call.",
      },
      {
        question: "Do you work on flat roofs?",
        answer:
          "Yes. Flat and low-slope roofs are common on Chicago two-flats, three-flats, garages and additions, and we repair and replace them.",
      },
      {
        question: "Can I get a roof price online?",
        answer:
          "Yes. The Instant Roof Estimate measures your roof from satellite imagery and shows an estimated price range. A final estimate follows an on-site inspection.",
      },
    ],
  },

  // ---------------------------------------------------------- Roof replacement
  {
    path: "roofing/roof-replacement",
    serviceId: "roofing",
    name: "Roof Replacement",
    seo: {
      title: "Roof Replacement in Chicago | Alderline Exteriors",
      description:
        "Asphalt shingle roof replacement for Chicago and nearby suburbs. Full tear-off, deck check, underlayment, flashing, ventilation and a clean site at the end.",
    },
    hero: {
      heading: "Roof replacement in Chicago",
      intro:
        "A full tear-off and new roof system, installed with attention to the flashing, ventilation and edges that decide how long it lasts.",
      image: "roofReplacement",
    },
    stops: [
      "Tear-off",
      "Deck check",
      "Underlayment",
      "Shingles",
      "Ventilation",
    ],
    sections: [
      {
        heading: "When a roof needs replacing",
        body: [
          "Not every old roof needs to come off. We recommend replacement when repairs no longer make sense: widespread wear, repeated leaks, or damage across large areas of the roof.",
        ],
        points: [
          {
            title: "Curling or cracked shingles",
            text: "Shingles that have lost their shape or granules across the roof, not just in one spot.",
          },
          {
            title: "Repeated leaks",
            text: "Leaks that come back in new places after repairs.",
          },
          {
            title: "Soft or sagging decking",
            text: "Signs that water has been reaching the wood under the shingles.",
          },
          {
            title: "Widespread storm damage",
            text: "Hail or wind damage spread across several slopes.",
          },
        ],
      },
      {
        heading: "Asphalt shingle roof systems",
        body: [
          "Asphalt shingles are the most common choice for pitched roofs in the Chicago area. They handle our weather well when the whole system is installed correctly, not just the shingles.",
          "A new roof includes the layers underneath and the details at the edges. We walk you through each one in the estimate.",
        ],
        points: [
          {
            title: "Ice and water protection",
            text: "A self-adhering membrane at the eaves and valleys, where ice dams and runoff hit hardest.",
          },
          {
            title: "Underlayment",
            text: "A water-resistant layer over the full deck, under the shingles.",
          },
          {
            title: "Flashing",
            text: "New flashing at chimneys, walls, vents and valleys, where most leaks start.",
          },
          {
            title: "Ventilation",
            text: "Balanced intake and exhaust to limit attic heat and moisture, which also helps reduce ice dams.",
          },
          {
            title: "Drip edge and trim",
            text: "Metal edging that directs water into the gutters and protects the deck edge.",
          },
        ],
      },
      {
        heading: "A clean job site",
        body: [
          "We protect landscaping, stage materials neatly and clear debris each day. At the end we sweep the yard and driveway for nails before the final walkthrough.",
        ],
      },
    ],
    process: [
      {
        title: "Inspection and measurements",
        text: "We inspect the roof, attic ventilation and flashing, and take photos and measurements.",
      },
      {
        title: "Written estimate",
        text: "You get a line-by-line estimate that explains the materials and scope of work.",
      },
      {
        title: "Scheduling",
        text: "We set a start date, order materials and confirm the plan with you.",
      },
      {
        title: "Tear-off and deck check",
        text: "The old roof comes off and we check the decking, replacing damaged boards as needed.",
      },
      {
        title: "Installation",
        text: "Ice and water protection, underlayment, flashing, ventilation and shingles go on.",
      },
      {
        title: "Cleanup and walkthrough",
        text: "We clear debris, sweep for nails and walk the finished roof with you.",
      },
    ],
    faqs: [
      {
        question: "How long does a typical roof replacement take?",
        answer:
          "Most single-family roof replacements take one to three days, weather permitting. Larger or more complex roofs, or decking repairs found during tear-off, can add time. [Alderline's typical timeline pending from client.]",
        pending: true,
      },
      {
        question: "What warranties are available?",
        answer:
          "[Warranty terms pending from client: years, coverage, and workmanship vs manufacturer.]",
        pending: true,
      },
      {
        question: "Do I need to be home during the replacement?",
        answer:
          "No. We confirm the plan with you before work starts and keep you updated during the project. It helps to move cars out of the driveway and anything fragile away from walls on the top floor.",
      },
      {
        question: "Can you install a new roof over the old one?",
        answer:
          "We generally recommend a full tear-off. It lets us check the decking and install new underlayment and flashing, which a layover does not.",
      },
    ],
  },

  // --------------------------------------------------------------- Roof repair
  {
    path: "roofing/roof-repair",
    serviceId: "roofing",
    name: "Roof Repair",
    seo: {
      title: "Roof Repair & Leak Repair in Chicago | Alderline Exteriors",
      description:
        "Roof leak repair, storm repairs and flashing repair for Chicago homes. We find the source of the leak, show you photos, and fix it without upselling a new roof.",
    },
    hero: {
      heading: "Roof repair and leak repair in Chicago",
      intro:
        "We find where the water is actually getting in, show you photos of what we found, and fix it. If a repair will do, we say so.",
      image: "roofRepair",
    },
    stops: ["Leaks", "Flashing", "Shingles", "Storm repairs"],
    sections: [
      {
        heading: "Roof leaks",
        body: [
          "A stain on the ceiling rarely sits directly under the problem. Water can travel along the deck and rafters before it shows up inside, so we trace it back to the source instead of patching the nearest spot.",
        ],
        points: [
          {
            title: "Flashing failures",
            text: "Loose, rusted or cracked flashing at chimneys, walls, skylights and vents.",
          },
          {
            title: "Pipe boots and vents",
            text: "Cracked rubber boots and failed seals around roof penetrations.",
          },
          {
            title: "Ice dams",
            text: "Water backing up under shingles at the eaves during freeze-thaw cycles.",
          },
          {
            title: "Missing or damaged shingles",
            text: "Shingles lifted, creased or torn off by wind.",
          },
        ],
      },
      {
        heading: "Storm repairs",
        body: [
          "Hail, wind and fallen branches can damage a roof in ways that are hard to see from the ground. We inspect, photograph the damage and repair it, or tell you if the damage is widespread enough that replacement makes more sense.",
          "For larger storm damage, see our storm damage and restoration page for how inspections and documentation work.",
        ],
      },
      {
        heading: "Flashing and detail work",
        body: [
          "Most leaks start at transitions, not in the middle of a slope. Flashing, edges and transitions get the same attention as the parts everyone sees.",
        ],
        points: [
          {
            title: "Chimney flashing",
            text: "Step and counter flashing resealed or replaced where it meets the roof.",
          },
          {
            title: "Wall and dormer flashing",
            text: "Transitions where a roof meets siding or a vertical wall.",
          },
          {
            title: "Valleys",
            text: "Where two slopes meet and carry the most water.",
          },
        ],
      },
    ],
    process: [
      {
        title: "Inspection",
        text: "We inspect the roof and, where we can, the attic to trace the leak to its source.",
      },
      {
        title: "Photos and findings",
        text: "We show you what we found and explain whether a repair is enough.",
      },
      {
        title: "Written estimate",
        text: "You get a clear written estimate for the repair before any work starts.",
      },
      {
        title: "Repair",
        text: "We make the repair and match materials as closely as the existing roof allows.",
      },
      {
        title: "Follow-up",
        text: "We check in afterward to make sure the problem is solved.",
      },
    ],
    faqs: [
      {
        question: "Do you handle roof repairs as well as full replacements?",
        answer:
          "Yes. We do both, and we will tell you honestly which one your roof needs. Many roofs only need a targeted repair at the flashing or a damaged section.",
      },
      {
        question: "Can you match my existing shingles?",
        answer:
          "We match color and style as closely as current products allow. Older or discontinued shingles may not match exactly, and we will tell you before the work starts.",
      },
      {
        question: "What should I do if my roof is leaking right now?",
        answer:
          "Move belongings away from the leak, catch the water, and call us. We will talk you through what to check and set up an inspection to find the source.",
      },
      {
        question: "Is it a repair or time for a new roof?",
        answer:
          "It depends on the age of the roof, how widespread the wear is, and how often it has leaked. We show you photos and explain the reasoning either way.",
      },
    ],
  },

  // -------------------------------------------------------------- Flat roofing
  {
    path: "roofing/flat-roofing",
    serviceId: "roofing",
    name: "Flat Roofing",
    seo: {
      title: "Flat Roofing in Chicago | Alderline Exteriors",
      description:
        "Flat and low-slope roof repair and replacement for Chicago two-flats, three-flats, garages and additions. Drainage, flashing and edges done right.",
    },
    hero: {
      heading: "Flat roofing for Chicago two-flats, garages and additions",
      intro:
        "Flat and low-slope roofs are everywhere in Chicago. We repair and replace them with attention to drainage, flashing and parapet edges.",
      image: "flatRoofing",
    },
    stops: ["Drainage", "Membrane", "Flashing", "Parapets"],
    sections: [
      {
        heading: "Flat roofs in Chicago",
        body: [
          "Two-flats, three-flats, rear additions, garages and porch roofs across the north and northwest side are often flat or low-slope. Many homes have both a pitched roof and a flat section.",
          "Flat roofs fail differently from shingle roofs. Standing water, seams, and the flashing at parapet walls and drains are where problems usually start.",
        ],
      },
      {
        heading: "Low-slope roof systems",
        body: [
          "The right system depends on the building, the existing roof and how the roof drains. These are systems we may recommend depending on the roof.",
        ],
        points: [
          {
            title: "Modified bitumen",
            text: "A layered asphalt-based membrane, common on Chicago flat roofs and well suited to roofs with foot traffic.",
          },
          {
            title: "TPO",
            text: "A single-ply membrane with heat-welded seams and a light-colored surface that reflects sunlight.",
          },
          {
            title: "EPDM",
            text: "A single-ply rubber membrane that stays flexible through freeze-thaw cycles.",
          },
          {
            title: "Systems we install",
            text: "[Flat roof systems offered: pending from client]",
          },
        ],
      },
      {
        heading: "Drainage and details",
        body: [
          "A flat roof needs to move water off quickly. We check slope, drains, scuppers and gutters, and look for low spots where water sits after rain or snowmelt.",
        ],
        points: [
          {
            title: "Ponding water",
            text: "Low spots that hold water and wear the membrane faster.",
          },
          {
            title: "Parapet walls",
            text: "Flashing and coping where the roof meets the wall.",
          },
          {
            title: "Drains and scuppers",
            text: "Clear, sealed openings that carry water off the roof.",
          },
          {
            title: "Roof-to-roof transitions",
            text: "Where a flat section meets a pitched roof or an addition.",
          },
        ],
      },
    ],
    process: [
      {
        title: "Inspection",
        text: "We inspect the membrane, seams, flashing and drainage, and take photos.",
      },
      {
        title: "Recommendation",
        text: "We explain whether a repair or a new system makes sense, and which system fits the roof.",
      },
      {
        title: "Written estimate",
        text: "You get a line-by-line estimate covering materials, drainage and flashing work.",
      },
      {
        title: "Installation or repair",
        text: "We remove what needs removing and install the new system or repair.",
      },
      {
        title: "Cleanup and walkthrough",
        text: "We clear the site and review the finished roof with you.",
      },
    ],
    faqs: [
      {
        question: "Do you work on flat roofs?",
        answer:
          "Yes. We repair and replace flat and low-slope roofs on two-flats, three-flats, garages, additions and porch roofs.",
      },
      {
        question: "Why does water pond on my flat roof?",
        answer:
          "Usually because of low spots, sagging decking, or drains and scuppers that are blocked or set too high. We find the cause and explain the options to correct it.",
      },
      {
        question: "Can you repair my flat roof instead of replacing it?",
        answer:
          "Often, yes. Seam failures, flashing problems and small damaged areas can usually be repaired. If the membrane is failing across the roof, we will tell you.",
      },
      {
        question: "Which flat roof system is best?",
        answer:
          "It depends on the roof's size, drainage, foot traffic and what is there now. We recommend a system after the inspection and explain why.",
      },
    ],
  },

  // -------------------------------------------------------------------- Siding
  {
    path: "siding",
    serviceId: "siding",
    name: "Siding",
    seo: {
      title: "Siding Replacement in Chicago | Alderline Exteriors",
      description:
        "Siding replacement and installation for Chicago and nearby suburbs. Vinyl, fiber cement and other options, with careful trim, flashing and water management.",
    },
    hero: {
      heading: "Siding replacement and installation",
      intro:
        "New siding for homes on Chicago's north and northwest side and nearby suburbs, installed with the trim, flashing and weather barrier that keep water out.",
      image: "siding",
    },
    stops: ["Removal", "Weather barrier", "Siding", "Trim"],
    sections: [
      {
        heading: "When to replace siding",
        body: [
          "Siding protects the wall behind it. When it cracks, warps or lets water through, the damage often spreads to sheathing and framing before it shows.",
        ],
        points: [
          {
            title: "Cracked or warped panels",
            text: "Damage from hail, impact or heat that leaves gaps in the wall.",
          },
          {
            title: "Loose or missing pieces",
            text: "Panels pulled off by wind or failing fasteners.",
          },
          {
            title: "Rot or soft spots",
            text: "Moisture getting behind the siding, common on older frame homes.",
          },
          {
            title: "Fading and wear",
            text: "Siding that no longer protects or looks the way it should.",
          },
        ],
      },
      {
        heading: "Siding materials",
        body: [
          "We install vinyl, fiber cement and other options depending on the project. The right choice depends on the home, the budget and how much maintenance you want.",
        ],
        points: [
          {
            title: "Vinyl",
            text: "Low maintenance and available in a wide range of colors and profiles.",
          },
          {
            title: "Fiber cement",
            text: "A heavier, durable material that holds paint well and resists impact.",
          },
          {
            title: "Materials offered",
            text: "[Siding materials offered: pending from client]",
          },
        ],
      },
      {
        heading: "Coordinated with the rest of the exterior",
        body: [
          "Siding meets the roof, the gutters and the trim. One company coordinating all exterior components means flashing and transitions are planned together, not left between two crews.",
        ],
      },
    ],
    process: [
      {
        title: "Inspection and measurements",
        text: "We inspect the existing siding and walls and measure the home.",
      },
      {
        title: "Material and color selection",
        text: "We review material and color options with you and explain the differences.",
      },
      {
        title: "Written estimate",
        text: "You get a line-by-line estimate covering siding, trim and any wall repairs.",
      },
      {
        title: "Removal and wall prep",
        text: "Old siding comes off, damaged sheathing is addressed and a weather barrier goes on.",
      },
      {
        title: "Installation and trim",
        text: "New siding, trim and flashing are installed at openings, corners and the roofline.",
      },
      {
        title: "Cleanup and walkthrough",
        text: "We clear the site and walk the finished work with you.",
      },
    ],
    faqs: [
      {
        question: "Do you install siding and gutters?",
        answer:
          "Yes. We install both, along with roofing, so the whole exterior is coordinated by one company.",
      },
      {
        question: "Can you replace just one side of the house?",
        answer:
          "Sometimes. It depends on whether the existing siding is still available and how closely new material will match. We will tell you honestly what the result will look like.",
      },
      {
        question: "What happens if you find damage behind the siding?",
        answer:
          "We stop, show you photos and explain the repair before going further. Nothing is added to the job without your approval.",
      },
    ],
  },

  // ------------------------------------------------------------------- Gutters
  {
    path: "gutters",
    serviceId: "gutters",
    name: "Gutters",
    seo: {
      title: "Seamless Gutters in Chicago | Alderline Exteriors",
      description:
        "Seamless gutter replacement and installation for Chicago and nearby suburbs. Sized for your roof, pitched to drain, with downspouts and gutter guards available.",
    },
    hero: {
      heading: "Seamless gutter replacement and installation",
      intro:
        "Seamless gutters sized for your roof and pitched to drain, so water goes away from your foundation instead of over the edge.",
      image: "gutters",
    },
    stops: ["Seamless gutters", "Downspouts", "Guards", "Drainage"],
    sections: [
      {
        heading: "Why gutters matter",
        body: [
          "Gutters carry roof water away from the walls and foundation. When they overflow, sag or pull away, water ends up in basements, against siding and on walkways where it freezes.",
          "Chicago-area homes with mature trees also deal with a heavy load of leaves and seeds that clog gutters every season.",
        ],
        points: [
          {
            title: "Overflowing",
            text: "Gutters that are undersized or clogged spill water over the edge.",
          },
          {
            title: "Sagging or pulling away",
            text: "Failing hangers, often after heavy snow and ice.",
          },
          {
            title: "Leaking joints",
            text: "Sectional gutters leak at their seams as they age.",
          },
          {
            title: "Poor drainage",
            text: "Downspouts that dump water next to the foundation.",
          },
        ],
      },
      {
        heading: "Gutter types",
        body: [
          "Seamless gutters are formed on site from a continuous length of aluminum, so the only joints are at corners and downspouts. Fewer joints means fewer places to leak.",
        ],
        points: [
          {
            title: "5-inch gutters",
            text: "The common size for many single-family homes.",
          },
          {
            title: "6-inch gutters",
            text: "More capacity for larger or steeper roofs, or roofs that send a lot of water to one run.",
          },
          {
            title: "Downspouts",
            text: "Placed and sized so water moves off the roof quickly and away from the house.",
          },
        ],
      },
      {
        heading: "Gutter guards",
        body: [
          "Guards cut down on how often gutters need cleaning, especially under mature trees. They are not maintenance-free, and we will tell you honestly whether they make sense for your home.",
        ],
      },
    ],
    process: [
      {
        title: "Inspection",
        text: "We check the existing gutters, fascia, roof edge and drainage around the house.",
      },
      {
        title: "Written estimate",
        text: "You get a clear estimate with gutter size, downspout locations and any fascia repairs.",
      },
      {
        title: "Removal and fascia check",
        text: "Old gutters come off and we check the fascia boards behind them.",
      },
      {
        title: "Installation",
        text: "Seamless gutters are formed on site, hung with proper pitch and connected to downspouts.",
      },
      {
        title: "Cleanup and water test",
        text: "We clear the site and check that water flows where it should.",
      },
    ],
    faqs: [
      {
        question: "Do you install siding and gutters?",
        answer:
          "Yes. We install gutters and siding as well as roofing, so the roof edge, gutters and walls are planned together.",
      },
      {
        question: "Should I replace gutters at the same time as my roof?",
        answer:
          "Often it makes sense, because the drip edge and gutters work together. If your gutters are in good shape, we can usually reuse them, and we will tell you.",
      },
      {
        question: "Are gutter guards worth it?",
        answer:
          "Under mature trees they usually cut down on cleaning. They still need occasional maintenance. We explain the options and let you decide.",
      },
      {
        question: "What size gutters do I need?",
        answer:
          "It depends on the roof area, pitch and how water collects. Many homes use 5-inch gutters. Larger or steeper roofs may need 6-inch gutters and bigger downspouts.",
      },
    ],
  },

  // -------------------------------------------------- Storm damage & restoration
  {
    path: "storm-damage-restoration",
    serviceId: "storm-damage-restoration",
    name: "Storm Damage & Restoration",
    seo: {
      title: "Storm Damage Restoration in Chicago | Alderline Exteriors",
      description:
        "Storm damage inspections, photo documentation and restoration for Chicago homes. Roofing, siding, gutters and related repairs after hail and wind.",
    },
    hero: {
      heading: "Storm damage inspection and restoration",
      intro:
        "After hail or high wind, we inspect your home, document the damage with photos and a written report, and explain what we found. If you go ahead, we do the repairs.",
      image: "storm",
    },
    stops: ["Inspection", "Documentation", "Estimate", "Restoration"],
    sections: [
      {
        heading: "Storm damage in the Chicago area",
        body: [
          "Spring and summer bring severe thunderstorms, hail and strong wind to the Chicago area. Damage is often hard to see from the ground: bruised shingles, lifted tabs, dented gutters and cracked siding.",
          "An inspection tells you what was damaged and what was not, so you can decide what to do next.",
        ],
      },
      {
        heading: "What we restore",
        body: [
          "Storm restoration covers the exterior and the damage that follows from it. One company coordinates all of it.",
        ],
        points: [
          {
            title: "Roofing",
            text: "Hail and wind damage to shingles, flat roofs, flashing and vents.",
          },
          {
            title: "Siding",
            text: "Cracked, dented or torn-off siding and trim.",
          },
          {
            title: "Gutters",
            text: "Dented, bent or detached gutters and downspouts.",
          },
          {
            title: "Storm-related windows",
            text: "Windows damaged by hail, wind or debris during a storm.",
          },
          {
            title: "Tuckpointing",
            text: "Masonry joint repair where applicable, such as chimneys and brick walls affected by the storm.",
          },
          {
            title: "Interior repairs",
            text: "Ceilings, drywall and finishes damaged by water from storm or exterior damage.",
          },
        ],
      },
      {
        heading: "Inspections and documentation",
        body: [
          "We document damage with dated photos and a written report, and we explain the findings in plain language. If the damage is minor or not storm-related, we tell you that too.",
          "Whether to contact your insurance carrier is your decision. The claim is between you and your carrier. We do not file, manage or negotiate claims, decide coverage, or pay, waive or rebate deductibles.",
        ],
      },
    ],
    process: [
      {
        title: "Initial inspection",
        text: "We inspect the roof, siding, gutters and other exterior components for storm damage.",
      },
      {
        title: "Document visible damage",
        text: "We record the visible damage with photos and a written report.",
      },
      {
        title: "Explain the findings",
        text: "We walk you through what we found and what it means for your home.",
      },
      {
        title: "Your decision on a claim",
        text: "If appropriate, you contact your insurance carrier and open a claim.",
      },
      {
        title: "Adjuster inspection",
        text: "We can be on site when your adjuster inspects, to show the damage we documented and provide our estimate for the repairs.",
      },
      {
        title: "Scheduling",
        text: "Once the scope is approved and agreed, the restoration is scheduled.",
      },
      {
        title: "Restoration work",
        text: "The exterior or restoration work is completed.",
      },
      {
        title: "Final walkthrough",
        text: "We walk the finished work with you and confirm completion.",
      },
    ],
    faqs: [
      {
        question: "Do you provide storm-damage inspections?",
        answer:
          "Yes. We inspect the roof, siding, gutters and other exterior components, document any damage with photos and a written report, and explain what we found.",
      },
      {
        question: "Can you work with us during an insurance restoration claim?",
        answer:
          "Yes, within clear limits. We inspect, document the damage and explain our findings. Whether to contact your carrier is your decision, and the claim is between you and your carrier. If you open one, we can be on site when your adjuster inspects to show the damage we documented and provide our estimate for the repairs. We do not file, manage or negotiate claims, decide coverage, or pay, waive or rebate deductibles.",
      },
      {
        question: "How soon after a storm should I have my home inspected?",
        answer:
          "As soon as is practical. Some damage, like bruised shingles or lifted flashing, can lead to leaks later even if nothing shows inside yet.",
      },
      {
        question: "What if the inspection finds no storm damage?",
        answer:
          "We tell you. If we see wear or other problems that are not storm-related, we explain those separately so you know the difference.",
      },
    ],
  },
]

export function getServicePage(path: string): ServicePage | undefined {
  const normalized = path.replace(/^\/+|\/+$/g, "")
  return servicePages.find((page) => page.path === normalized)
}

/** The three roofing sub-pages, in order. */
export const roofingChildren: ServicePage[] = [
  "roofing/roof-replacement",
  "roofing/roof-repair",
  "roofing/flat-roofing",
].map((path) => {
  const page = servicePages.find((p) => p.path === path)
  if (!page) throw new Error(`Missing roofing page: ${path}`)
  return page
})
