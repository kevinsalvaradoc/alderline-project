import type { ServicePage } from "./types"

/**
 * Service pages (brief sections 4 and 12). Anything in [square brackets] is a
 * client placeholder.
 *
 * Compliance notes for editors:
 * - Insurance wording follows 815 ILCS 513. We inspect, document, explain
 *   and do the construction work. Never imply that we file, manage or
 *   negotiate a claim, decide coverage, guarantee approval or payment, act as
 *   a public adjuster, or pay, waive or rebate a deductible. Do not mention
 *   meeting adjusters until the client confirms wording reviewed for
 *   compliance.
 * - Services are roofing, siding and gutters (and storm restoration of those).
 *   Windows, tuckpointing and interior repairs are not advertised unless the
 *   client confirms them (client, Oct 2026).
 */
export const servicePages: ServicePage[] = [
  // ---------------------------------------------------------------- Roofing hub
  // Copy approved by the client (Oct 2026). Residential pitched roofs and
  // commercial flat roofs. Flat systems: TPO, EPDM and torch-down modified
  // bitumen (EPDM confirmed by the client, Nov 2026), plus roof painting and
  // coating as an additional service (no specific coating-system claims yet).
  {
    path: "roofing",
    serviceId: "roofing",
    name: "Roofing",
    seo: {
      title: "Residential & Commercial Roofing in Chicago | Alderline Exteriors",
      description:
        "Alderline Exteriors provides residential and commercial roofing services in Chicago, including roof replacement, repairs, TPO, EPDM, modified bitumen, and roof coatings.",
    },
    hero: {
      heading: "Residential & Commercial Roofing in Chicago",
      intro:
        "Alderline Exteriors provides roof replacements, repairs, and flat roofing solutions for residential and commercial properties across Chicago's north and northwest side and nearby suburbs. From asphalt shingles to TPO, EPDM and torch-down modified bitumen systems, we focus on careful installation, clear recommendations, and the details that protect your property.",
      image: "roofing",
    },
    stops: ["Inspection", "Repair", "Replacement", "Flat roofs", "Coatings"],
    sections: [
      {
        heading: "Built for Chicago Weather",
        body: [
          "Chicago roofs take repeated freeze-thaw cycles, heavy snow, strong wind and summer storms. Most roof problems start at the edges and transitions, not in the middle of a slope.",
          "On pitched residential roofs, ice dams can form at the eaves and push water under shingles, and wind tests every flashing joint at walls, chimneys and valleys. On commercial and residential flat roofs, drainage matters most: water needs to reach drains, scuppers or gutters, and the flashing at parapets, curbs and roof transitions has to stay watertight through each winter. We look at those details on every inspection.",
        ],
      },
    ],
    materials: {
      heading: "Roofing Systems for Chicago Properties.",
      intro:
        "Pitched roofs and flat roofs need different systems. We recommend one based on the building, its slope and how it drains. For more on low-slope systems, see {Flat Roofing}(/roofing/flat-roofing).",
      items: [
        {
          title: "Architectural asphalt shingles",
          text: "For suitable pitched roofs: a dimensional, durable shingle and the standard for residential roofs in the Chicago area, available in a wide range of colors.",
        },
        {
          title: "TPO membrane roofing",
          text: "For appropriate flat and low-slope applications: a single-ply membrane with heat-welded seams and a light-colored, reflective surface.",
        },
        {
          title: "EPDM membrane roofing",
          text: "A single-ply synthetic rubber membrane for suitable flat and low-slope roofs, flexible through Chicago's temperature swings.",
        },
        {
          title: "Torch-down modified bitumen",
          text: "A layered, asphalt-based flat roofing membrane, common on Chicago two-flats, garages and commercial roofs, and well suited to roofs with foot traffic.",
        },
        {
          title: "Roof painting & coatings",
          text: "Roof painting and coating services for suitable roofs. Whether a coating is appropriate depends on the roof's material and condition, and we confirm that before recommending one.",
        },
        {
          title: "Roof protection details",
          text: "Underlayment and ice protection on pitched roofs, flashing at every wall, curb and penetration, drainage on flat roofs, and ventilation where the roof assembly calls for it.",
        },
      ],
    },
    benefits: [
      {
        title: "Proper installation against water intrusion",
        text: "Flashing, edges, transitions and drainage are installed with the same care as the roofing material itself, because that is where water most often gets in.",
      },
      {
        title: "Honest repair-or-replace recommendations",
        text: "We explain whether a repair makes sense or replacement is the more practical choice, and show you the photos behind the recommendation.",
      },
      {
        title: "Planned around the building",
        text: "Each roofing system is chosen for the building's actual conditions, slope and drainage needs, not a one-size package.",
      },
    ],
    difference: [
      {
        title: "Condition first",
        text: "We take time to understand the roof's condition before recommending any work.",
      },
      {
        title: "Clear findings and documentation",
        text: "You see what we saw, with photos and plain-language findings from the inspection.",
      },
      {
        title: "Written estimates",
        text: "A written estimate explains the proposed scope, materials and project details before work begins.",
      },
      {
        title: "Details and coordination",
        text: "Careful attention to installation details, and coordination with gutters, siding and other exterior systems where they meet the roof.",
      },
    ],
    process: [
      {
        title: "Initial Consultation",
        text: "We discuss the property, the roofing concerns you are seeing, and the work you are considering.",
      },
      {
        title: "Inspection & Assessment",
        text: "We inspect accessible roof areas, flashing, drainage and other relevant details, and photograph what we find.",
      },
      {
        title: "Written Estimate",
        text: "You receive a written estimate describing the recommended repair or replacement, materials and scope.",
      },
      {
        title: "Planning & Scheduling",
        text: "We coordinate materials, scheduling and site logistics around your home or building.",
      },
      {
        title: "Installation or Repair",
        text: "The approved work is completed with attention to flashing, edges, drainage and the details of the roofing system.",
      },
      {
        title: "Cleanup & Final Walkthrough",
        text: "We clean the work area and review the completed work with you.",
      },
    ],
    faqTitle: "Common Roofing Questions",
    faqs: [
      {
        question: "Do you provide residential and commercial roofing services?",
        answer:
          "Yes. We work on residential pitched roofs, including asphalt shingle roofs on homes and two-flats, and on flat and low-slope roofs for residential and commercial properties.",
      },
      {
        question: "Do you handle roof repairs as well as full replacements?",
        answer:
          "Yes. We do both, and we tell you honestly which one your roof needs. See {Roof Repair}(/roofing/roof-repair) and {Roof Replacement}(/roofing/roof-replacement) for how each works.",
      },
      {
        question: "What flat roofing systems do you install?",
        answer:
          "We install TPO, EPDM and torch-down modified bitumen systems. The right one depends on the building, the existing roof, foot traffic and drainage. See {Flat Roofing}(/roofing/flat-roofing) for more.",
      },
      {
        question: "Do you offer roof painting and coating?",
        answer:
          "Yes. We provide roof painting and coating services for suitable roofs. A coating is not right for every roof: it depends on the roofing material, its condition and the goal of the work, so we assess the roof and explain whether a coating makes sense before recommending one.",
      },
      {
        question: "How do I know whether I need a repair or replacement?",
        answer:
          "It depends on how widespread the problems are, the age and condition of the roof, and how often it has leaked. Localized damage can often be repaired; widespread wear or repeated leaks may make replacement more practical. We inspect the roof and explain the options with photos.",
      },
      {
        question: "How can I request a roofing estimate?",
        answer:
          "Use the {estimate request form}(/contact) or call (773) 453-4770. We inspect the roof, photograph what we find, and send written findings with an estimate.",
      },
    ],
  },

  // ---------------------------------------------------------- Roof replacement
  // Copy approved by the client (Oct 2026). Pitched asphalt-shingle focus;
  // flat and low-slope replacement points to the Flat Roofing page. No
  // absolute promises (e.g. "no hidden decking problems"), no warranty,
  // certification or experience claims.
  {
    path: "roofing/roof-replacement",
    serviceId: "roofing",
    name: "Roof Replacement",
    seo: {
      title: "Roof Replacement in Chicago, IL | Alderline Exteriors",
      description:
        "Need roof replacement in Chicago? Alderline Exteriors provides residential and commercial roofing solutions, clear estimates, and careful installation.",
    },
    cardSummary:
      "Complete roof replacement solutions with attention to roofing materials, flashing, underlayment, ventilation where applicable, and proper installation.",
    hero: {
      heading: "Roof Replacement in Chicago",
      intro:
        "Alderline Exteriors provides roof replacement solutions for residential and commercial properties throughout Chicago's north and northwest side and nearby suburbs. From aging shingle roofs to flat and low-slope roofing systems, we focus on careful planning, proper installation, clear communication, and long-term protection.",
      image: "roofReplacement",
    },
    stops: ["Tear-off", "Deck check", "Underlayment", "Shingles", "Ventilation"],
    stopsLabel: "A pitched-roof replacement typically includes:",
    sections: [
      {
        heading: "When a Roof Needs Replacing",
        body: [
          "Not every aging or damaged roof needs a complete replacement. However, widespread deterioration, recurring leaks, storm damage, or problems with the underlying roof structure may make replacement the more practical long-term solution. We evaluate the roof's condition and explain the available options before recommending the next step.",
          "The signs below are reasons to have the roof professionally evaluated, not proof on their own that it must be replaced. Sometimes a {roof repair}(/roofing/roof-repair) is the better answer.",
        ],
        points: [
          {
            title: "Curling or cracked shingles",
            text: "Shingles that have lost their shape or granules across the roof, not just in one spot.",
          },
          {
            title: "Repeated roof leaks",
            text: "Leaks that come back in new places after repairs.",
          },
          {
            title: "Soft or sagging decking",
            text: "Signs that water may have been reaching the wood under the shingles.",
          },
          {
            title: "Widespread storm damage",
            text: "Hail or wind damage spread across several slopes of the roof.",
          },
        ],
      },
      {
        heading: "A Clean Job Site.",
        body: [
          "We take care to protect surrounding areas, organize materials, and manage debris throughout the project. Once the work is complete, we clean the job site, check accessible areas for roofing debris and nails where applicable, and review the finished work with the property owner.",
        ],
      },
    ],
    materials: {
      heading: "A Complete Roof System, Not Just Shingles.",
      intro:
        "A new pitched, asphalt-shingle roof includes the layers underneath and the details at the edges. We walk you through each one in the estimate. Replacing a flat or low-slope roof? See {Flat Roofing}(/roofing/flat-roofing), where TPO, EPDM and torch-down modified bitumen systems are explained.",
      items: [
        {
          title: "Ice & Water Protection",
          text: "Self-adhering membrane protection at vulnerable roof areas, including eaves and valleys, where required by the roofing design and applicable standards.",
        },
        {
          title: "Underlayment",
          text: "A protective layer installed beneath the shingles to provide additional resistance against water intrusion.",
        },
        {
          title: "Flashing",
          text: "Properly installed flashing at roof penetrations, walls, chimneys, valleys, and other critical transitions.",
        },
        {
          title: "Ventilation",
          text: "Appropriate intake and exhaust ventilation for applicable roof assemblies, helping manage attic heat and moisture.",
        },
        {
          title: "Drip Edge & Trim",
          text: "Roof-edge components designed to direct water away from vulnerable edges and toward the gutter system.",
        },
      ],
    },
    benefits: [
      {
        title: "A Complete Roofing System",
        text: "Roofing materials, underlayment, flashing, ventilation where applicable, and roof-edge details are planned to work together.",
      },
      {
        title: "Decking Inspected During Replacement",
        text: "Once existing roofing materials are removed, accessible roof decking can be evaluated. Any additional repairs are explained before proceeding with work outside the approved scope.",
      },
      {
        title: "Protection Against Chicago Weather",
        text: "Thoughtful roof protection, flashing, and ventilation details help prepare suitable roofing systems for Chicago's snow, rain, wind, and freeze-thaw cycles.",
      },
    ],
    difference: [
      {
        title: "Replacement Recommendations Based on Condition",
        text: "We evaluate the existing roof and explain why replacement may be appropriate rather than automatically recommending a new roof.",
      },
      {
        title: "Attention to Flashing & Transitions",
        text: "Roof penetrations, edges, walls, and other transitions receive careful consideration as part of the replacement scope.",
      },
      {
        title: "Clear Documentation",
        text: "Any unexpected conditions discovered during the work are documented and discussed before additional work is approved.",
      },
      {
        title: "Organized Project Execution",
        text: "We focus on communication, property protection, site organization, and a clear final walkthrough.",
      },
    ],
    process: [
      {
        title: "Inspection & Measurements",
        text: "We inspect the existing roof, evaluate visible conditions, and take the measurements needed to develop a replacement plan.",
      },
      {
        title: "Written Estimate",
        text: "You receive a written estimate explaining the proposed materials, work scope, and project details.",
      },
      {
        title: "Planning & Scheduling",
        text: "We coordinate the project schedule, material selections, installation requirements, and any permit the work requires.",
      },
      {
        title: "Removal & Deck Inspection",
        text: "Existing roofing materials are removed as specified, and exposed decking is inspected for conditions that may require attention.",
      },
      {
        title: "Roof System Installation",
        text: "The selected roofing system is installed with attention to underlayment, flashing, roof edges, and ventilation where applicable.",
      },
      {
        title: "Cleanup & Final Walkthrough",
        text: "We clean the work area and review the completed roof replacement with you.",
      },
    ],
    faqTitle: "Common Roof Replacement Questions",
    faqs: [
      {
        question: "How do I know whether my roof needs replacement?",
        answer:
          "Widespread curling or cracked shingles, leaks that keep returning, soft or sagging decking, and storm damage across several slopes are common reasons to have a roof evaluated. An inspection shows whether the problems are spread across the roof or limited to specific areas, and we explain what we find with photos.",
      },
      {
        question: "Can my existing roof be repaired instead?",
        answer:
          "Often, yes. When damage is limited to specific areas, such as flashing, a section of shingles or a roof penetration, a targeted {roof repair}(/roofing/roof-repair) may be the better choice. We explain the options and our reasoning either way.",
      },
      {
        question: "How long does a typical roof replacement take?",
        answer:
          "A typical residential asphalt shingle roof replacement generally takes approximately one to three days. That is an estimate: larger or more complicated roofs, weather, and unexpected conditions found once the old roofing is removed can affect the timeline. We share an expected schedule with your estimate and keep you updated as work progresses.",
      },
      {
        question: "Do I need a permit for a roof replacement?",
        answer:
          "It depends on the municipality and the scope of work. Some communities do not require a permit for a residential roof replacement, while others do, and rules differ for structural work and flat roofs. When a permit is required for our work, Alderline takes care of obtaining it. Our {service area pages}(/service-areas) note the local rules for each community.",
      },
      {
        question: "What happens if damaged roof decking is discovered?",
        answer:
          "Decking can only be fully evaluated once the old roofing is removed. If we find damaged boards, we document them with photos and explain the repair before proceeding with any work outside the approved scope.",
      },
      {
        question: "Do you replace flat and low-slope roofs?",
        answer:
          "Yes. Flat and low-slope roofs use different systems from shingle roofs, such as TPO, EPDM and torch-down modified bitumen. See our {Flat Roofing}(/roofing/flat-roofing) page for how we approach them.",
      },
      {
        question: "Do you provide roof replacement for commercial properties?",
        answer:
          "Yes, we can discuss commercial roofing projects. Many commercial buildings have flat or low-slope roofs, which are covered on our {Flat Roofing}(/roofing/flat-roofing) page. We assess each building and recommend a system based on its condition and requirements.",
      },
    ],
    cta: {
      title: "Let\u2019s Elevate Your Exterior.",
      text: "Considering a roof replacement? Alderline Exteriors can help you evaluate your roof's condition, understand your options, and plan the next steps with a clear written estimate.",
    },
  },

  // --------------------------------------------------------------- Roof repair
  // Copy approved by the client (Oct 2026). Residential pitched roofs and
  // commercial flat roofs (TPO, EPDM, torch-down modified bitumen). Never
  // promise every leak can be found or fixed permanently with one repair.
  {
    path: "roofing/roof-repair",
    serviceId: "roofing",
    name: "Roof Repair",
    cardSummary:
      "Roof inspections and targeted repairs for leaks, damaged shingles, flashing problems, and other roofing concerns.",
    seo: {
      title: "Roof Repair in Chicago, IL | Alderline Exteriors",
      description:
        "Roof repair services in Chicago for residential and commercial properties. Alderline Exteriors handles shingle damage, leaks, flashing, and flat roof repairs.",
    },
    hero: {
      heading: "Roof Repair in Chicago. Find the Problem. Fix It Right.",
      intro:
        "From damaged shingles and flashing issues to leaks in flat and low-slope roofing systems, Alderline Exteriors provides roof inspections and repair solutions for residential and commercial properties across Chicago's north and northwest side and nearby suburbs. We focus on understanding the problem, explaining the findings, and recommending appropriate repairs.",
      image: "roofRepair",
    },
    stops: ["Leaks", "Shingles", "Flashing", "Flat roofs", "Storm damage"],
    sections: [
      {
        heading: "Common roofing problems",
        body: [
          "Roof problems on pitched and flat roofs tend to start in the same places: where water is concentrated, where the roof is interrupted, and where materials meet.",
        ],
        points: [
          {
            title: "Roof Leaks & Water Intrusion",
            text: "Leaks can start at flashing, penetrations, damaged roofing materials or drainage areas. Finding the source guides the repair.",
          },
          {
            title: "Missing or Damaged Shingles",
            text: "Wind, age and weather can loosen, crack or remove shingles and expose the roof underneath.",
          },
          {
            title: "Flashing Problems",
            text: "Flashing at chimneys, walls, skylights, vents and other transitions can deteriorate or be damaged over time.",
          },
          {
            title: "Pipe Boots & Roof Penetrations",
            text: "Worn seals and poorly detailed penetrations may let moisture into the roofing system.",
          },
          {
            title: "Roof Valleys & Transitions",
            text: "Valleys and intersecting roof sections concentrate water flow and need careful attention.",
          },
          {
            title: "Flat Roof Membrane Issues",
            text: "TPO, EPDM and modified bitumen roofs can develop localized damage, seam problems, flashing wear or drainage concerns.",
          },
        ],
        image: "stormDamage",
      },
      {
        heading: "Not Every Roofing Problem Requires a New Roof.",
        body: [
          "Some roofing problems can be addressed through targeted repairs, while others may indicate a more widespread issue. The right recommendation depends on the roof's condition, age, materials, and extent of damage. At Alderline, we evaluate the available information and explain the options so property owners can make an informed decision.",
          "When repairs are no longer practical, see {Roof Replacement}(/roofing/roof-replacement). Leaks and drainage concerns can also involve {gutters}(/gutters) and {siding}(/siding), so we look at how those systems meet the roof.",
        ],
      },
    ],
    materials: {
      eyebrow: "Our roof repair approach",
      heading: "Understand the problem before repairing it.",
      intro:
        "A repair is only as good as the diagnosis behind it. We look for where water is entering, explain what we find, and recommend a repair suited to the roof. Some leaks take more than one visit to trace, and we tell you when that is the case.",
      items: [
        {
          title: "Inspection & Assessment",
          text: "We evaluate visible roofing conditions, potential sources of water intrusion, and areas requiring closer attention.",
        },
        {
          title: "Documented Findings",
          text: "We explain observed conditions and provide photographs or other documentation where practical.",
        },
        {
          title: "Repair Recommendations",
          text: "We discuss appropriate repair options based on the roof's condition and the identified concerns.",
        },
        {
          title: "Careful Repair Work",
          text: "We focus on roofing materials, flashing, seams, penetrations, and transitions relevant to the approved repair scope.",
        },
      ],
    },
    applications: {
      labels: ["Pitched roofs", "Flat & low-slope roofs"],
      residential: [
        "Asphalt shingle roof repairs",
        "Flashing and roof penetration repairs",
        "Storm-related roof damage",
      ],
      commercial: [
        "Flat and low-slope roof concerns",
        "TPO roofing repairs",
        "EPDM roofing repairs",
        "Torch-down modified bitumen repairs",
      ],
      note: "We repair roofs on residential and commercial properties. For more on low-slope systems, see {Flat Roofing}(/roofing/flat-roofing).",
    },
    process: [
      {
        title: "Initial Consultation",
        text: "We discuss the roofing concern, property details, and any visible signs of damage.",
      },
      {
        title: "Roof Inspection",
        text: "We evaluate accessible roofing areas and document visible conditions relevant to the concern.",
      },
      {
        title: "Findings & Recommendations",
        text: "We explain what was observed and discuss appropriate repair or replacement options.",
      },
      {
        title: "Written Estimate",
        text: "We provide a written estimate outlining the proposed repair work.",
      },
      {
        title: "Repair Work",
        text: "The approved repair is completed with attention to the relevant roofing materials and installation details.",
      },
      {
        title: "Final Review",
        text: "We review the completed work and discuss any additional observations or maintenance considerations.",
      },
    ],
    difference: [
      {
        title: "Understanding the Problem",
        text: "We evaluate the roofing concern before recommending a repair approach.",
      },
      {
        title: "Clear Findings",
        text: "We explain observed conditions and provide relevant documentation when practical.",
      },
      {
        title: "Honest Recommendations",
        text: "We discuss reasonable repair options and explain when replacement may deserve consideration.",
      },
      {
        title: "Attention to Repair Details",
        text: "We focus on the materials, flashing, seams, penetrations, and transitions relevant to the repair.",
      },
    ],
    faqTitle: "Common Roof Repair Questions",
    faqs: [
      {
        question: "How do I know if my roof needs repair?",
        answer:
          "Common signs include ceiling stains or active leaks, missing or damaged shingles, loose or damaged flashing, granules collecting at downspouts, and standing water or visible damage on a flat roof. An inspection helps identify the cause.",
      },
      {
        question: "Can a leaking roof be repaired without replacement?",
        answer:
          "Often, yes. Many leaks come from flashing, a penetration or a damaged area that can be repaired on its own. If the roof is worn across large areas or leaks keep returning in new places, replacement may be more practical. We explain which applies.",
      },
      {
        question: "Do you repair residential and commercial roofs?",
        answer:
          "Yes. We repair asphalt shingle roofs on homes and multi-unit buildings, and flat and low-slope roofs on residential and commercial properties.",
      },
      {
        question: "Can you repair TPO, EPDM and modified bitumen roofing?",
        answer:
          "Yes. We repair TPO, EPDM and torch-down modified bitumen roofs, including seam problems, membrane damage and flashing at penetrations and edges. See {Flat Roofing}(/roofing/flat-roofing) for more on these systems.",
      },
      {
        question: "What causes roof leaks around flashing and vents?",
        answer:
          "Flashing can loosen, corrode or crack over time, and the seals around vents and pipes wear out with weather and age. Poorly detailed transitions are also common sources. Water can travel before it shows inside, so the leak may not be directly under the stain.",
      },
      {
        question: "How much does a roof repair cost?",
        answer:
          "It depends on the damage, the roofing system, accessibility and the repair scope. After an inspection we provide a written estimate before any work begins.",
      },
      {
        question: "When is roof replacement a better option?",
        answer:
          "When damage or wear is spread across much of the roof, leaks keep returning after repairs, or the decking has been affected, replacement may be more practical than continued repairs. See {Roof Replacement}(/roofing/roof-replacement).",
      },
    ],
    cta: {
      title: "Concerned About Your Roof?",
      text: "Whether you've noticed a leak, damaged shingles, flashing problems, or concerns with a flat roofing system, Alderline Exteriors can help evaluate the situation and explain the next steps.",
    },
  },

  // -------------------------------------------------------------- Flat roofing
  // Copy approved by the client (Oct 2026). Systems: TPO, EPDM and torch-down
  // modified bitumen (EPDM confirmed Nov 2026); roof coatings offered. Neither system is
  // presented as always better. No lifespan, price or timeline guarantees.
  // No system photos until real ones exist (no accurate stock was found).
  {
    path: "roofing/flat-roofing",
    serviceId: "roofing",
    name: "Flat Roofing",
    cardSummary:
      "Residential and commercial flat roofing solutions, including TPO, EPDM and torch-down modified bitumen systems, plus roof coatings.",
    seo: {
      title: "Flat Roofing Chicago | TPO, EPDM & Modified Bitumen | Alderline",
      description:
        "Residential and commercial flat roofing in Chicago. Alderline Exteriors offers TPO, EPDM, torch-down modified bitumen, roof coatings, flat roof repairs, and replacements.",
    },
    hero: {
      heading: "Flat Roofing for Residential & Commercial Properties in Chicago.",
      intro:
        "Alderline Exteriors provides flat and low-slope roofing solutions for residential and commercial properties throughout Chicago's north and northwest side and nearby suburbs. Specializing in TPO, EPDM and torch-down modified bitumen roofing systems, we focus on proper installation, drainage, flashing, and the details that contribute to long-term roof performance.",
      image: "flatRoofing",
    },
    stops: ["TPO", "EPDM", "Torch-down modified bitumen", "Coatings", "Repairs"],
    sections: [
      {
        heading: "Flat roofing for every kind of building.",
        body: [
          "From Chicago two-flats, garages and additions to retail, mixed-use and small office buildings, flat and low-slope roofs share the same priorities: water that drains, seams that hold and flashing that is detailed properly.",
          "We install, repair and replace TPO, EPDM and torch-down modified bitumen roofing systems, and recommend one based on the building rather than a single product for every roof. We also provide roof painting and coating for suitable roofs, after confirming a coating suits the roof's material and condition.",
        ],
        image: "flatParapet",
      },
      {
        heading: "Common Flat Roofing Problems.",
        body: [
          "Not every flat roof problem requires full replacement. Localized damage can often be repaired; the right solution depends on the roof's condition and the extent of the problem. See {Roof Repair}(/roofing/roof-repair) for how we approach repairs.",
        ],
        points: [
          {
            title: "Ponding or standing water",
            text: "Low spots, sagging decking or blocked drains that leave water on the roof after rain or snowmelt.",
          },
          {
            title: "Damaged membranes",
            text: "Punctures, cracks, blistering or wear in the roofing membrane.",
          },
          {
            title: "Deteriorated flashing",
            text: "Flashing at parapets, walls and curbs that has loosened, cracked or separated.",
          },
          {
            title: "Seam separation or defects",
            text: "Seams that have opened or were not properly joined.",
          },
          {
            title: "Leaks at equipment and penetrations",
            text: "Rooftop units, vents, pipes and curbs where the membrane is interrupted.",
          },
          {
            title: "Drainage issues",
            text: "Drains, scuppers or gutters that are clogged, undersized or set too high to drain the roof.",
          },
          {
            title: "Aging roofing systems",
            text: "Widespread wear across the roof, where repeated repairs may no longer be practical.",
          },
        ],
      },
    ],
    options: {
      eyebrow: "Our flat roofing systems",
      heading: "Understanding Your Flat Roofing Options.",
      intro:
        "We specialize in three flat roofing systems. None is always better than the others: the right one depends on the property's design, existing conditions, roof slope, intended use and project requirements.",
      items: [
        {
          title: "TPO Roofing",
          text: "TPO is a single-ply roofing membrane commonly used on commercial and low-slope roofs. Its heat-welded seams create a continuous roofing system when properly installed, with particular attention to insulation, flashing, roof penetrations, and drainage.",
          points: [
            "Single-ply roofing membrane",
            "Heat-welded seams",
            "Commonly used on commercial and low-slope roofs",
            "Available in reflective membrane configurations",
            "Requires appropriate detailing around penetrations, edges and drainage areas",
          ],
        },
        {
          title: "EPDM Roofing",
          text: "EPDM is a single-ply synthetic rubber roofing membrane used on flat and low-slope roofs. It remains flexible through temperature changes, and its seams, flashing, edges and penetrations require careful installation according to the system's requirements.",
          points: [
            "Single-ply synthetic rubber membrane",
            "Remains flexible through temperature swings",
            "Seams joined with the system's specified tapes or adhesives",
            "Used on residential and commercial low-slope roofs",
            "Requires careful detailing at penetrations, edges and drainage",
          ],
        },
        {
          title: "Torch-Down Modified Bitumen",
          text: "Torch-down modified bitumen is a roofing system that uses heat-applied modified bitumen membranes. It is commonly used for suitable flat and low-slope roofing applications, with careful attention to membrane installation, seams, flashing, and roof transitions.",
          points: [
            "Modified bitumen membrane system",
            "Heat-applied installation method",
            "Commonly used on suitable flat and low-slope roofs",
            "Requires appropriate substrates and fire-safety precautions",
            "Proper seams, flashing and drainage are essential",
          ],
        },
      ],
    },
    materials: {
      eyebrow: "Built for Chicago weather",
      heading: "Flat Roofing Designed Around the Details.",
      intro:
        "Flat and low-slope roofs require careful planning because drainage, seams, flashing, and roof penetrations all influence performance. Chicago's rain, snow, temperature changes, and freeze-thaw cycles make these details especially important. Alderline focuses on selecting appropriate roofing systems and properly addressing the conditions of each property.",
      items: [
        {
          title: "Drainage & Water Management",
          text: "Proper slopes, drains, scuppers, and drainage paths help reduce standing water and direct runoff away from vulnerable areas.",
        },
        {
          title: "Seams & Membrane Installation",
          text: "Roofing membranes must be installed and joined according to the selected system's requirements to create a continuous protective surface.",
        },
        {
          title: "Flashing & Roof Penetrations",
          text: "Parapet walls, rooftop equipment, vents, and other penetrations require careful detailing to help prevent water intrusion.",
        },
        {
          title: "Roof Edges & Transitions",
          text: "Perimeters, wall connections, and transitions between roofing materials require compatible components and proper installation methods.",
        },
      ],
    },
    applications: {
      residential: [
        "Chicago two-flats and multi-unit buildings",
        "Residential flat and low-slope roofs",
        "Garages and additions",
        "Other suitable residential roof structures",
      ],
      commercial: [
        "Commercial buildings",
        "Retail and mixed-use properties",
        "Small office buildings",
        "Other suitable commercial flat roofing projects",
      ],
    },
    process: [
      {
        title: "Initial Consultation",
        text: "We discuss the property, existing roofing concerns, and the scope of the proposed project.",
      },
      {
        title: "Roof Assessment",
        text: "We evaluate accessible roof conditions, drainage, penetrations, flashing, and other relevant details.",
      },
      {
        title: "Roofing System Recommendation",
        text: "We discuss appropriate roofing options based on the building's needs and existing conditions.",
      },
      {
        title: "Written Estimate & Planning",
        text: "We provide a written scope of work and coordinate the project requirements.",
      },
      {
        title: "Roofing Installation",
        text: "The approved roofing system is installed with attention to membrane seams, flashing, roof edges, and drainage.",
      },
      {
        title: "Final Review",
        text: "We review the completed roofing work, cleanup, and any relevant maintenance considerations.",
      },
    ],
    difference: [
      {
        title: "System Selection",
        text: "We evaluate the property's roofing requirements before discussing suitable flat roofing systems.",
      },
      {
        title: "Drainage Considerations",
        text: "We pay attention to existing drainage conditions, water flow, and areas where water may accumulate.",
      },
      {
        title: "Flashing & Penetrations",
        text: "We focus on important roof details, including parapets, penetrations, edges, and transitions.",
      },
      {
        title: "Clear Recommendations",
        text: "We explain observed conditions, proposed materials, and the recommended scope of work before moving forward.",
      },
    ],
    faqTitle: "Common Flat Roofing Questions",
    faqs: [
      {
        question:
          "What is the difference between TPO, EPDM and torch-down modified bitumen roofing?",
        answer:
          "TPO is a single-ply membrane joined with heat-welded seams, often in a reflective, light-colored configuration. EPDM is a single-ply synthetic rubber membrane that stays flexible through temperature changes. Torch-down modified bitumen uses heat-applied, asphalt-based membranes, usually installed in layers. All three are used on flat and low-slope roofs; they differ in materials, installation method and how they are detailed.",
      },
      {
        question: "Which flat roofing system is right for my property?",
        answer:
          "It depends on the building's design, the existing roof, slope, drainage, foot traffic and how the roof is used. We assess the roof and explain why we recommend one system over the others for your building.",
      },
      {
        question: "Do you install commercial flat roofs?",
        answer:
          "Yes. We work on flat and low-slope roofs for commercial buildings, including retail, mixed-use and small office properties, as well as residential two-flats, multi-unit buildings, garages and additions.",
      },
      {
        question: "Can flat roofing be repaired instead of replaced?",
        answer:
          "Often, yes. Seam problems, flashing issues and localized membrane damage can usually be repaired. If the membrane is failing across the roof or problems keep returning, replacement may be more practical. We explain the options either way.",
      },
      {
        question: "What causes standing water on flat roofs?",
        answer:
          "Common causes include low spots in the roof, sagging decking, and drains or scuppers that are blocked or set too high. Standing water can wear membranes faster, so we look for the cause before recommending a fix.",
      },
      {
        question: "How long does a flat roofing installation take?",
        answer:
          "It depends on the roof's size, the system chosen, the condition of the existing roof and deck, access, and weather. We share an expected schedule with your written estimate.",
      },
      {
        question: "How much does flat roof replacement cost in Chicago?",
        answer:
          "Cost depends on the roof's size, the system selected, insulation and drainage work, the condition of the deck, flashing details and access. After an assessment we provide a written estimate before any work begins.",
      },
      {
        question: "Do you offer flat roof coatings?",
        answer:
          "Yes. We provide roof painting and coating services for suitable roofs. Whether a coating is appropriate depends on the existing roofing material and its condition, so we assess the roof before recommending one.",
      },
      {
        question: "What maintenance does a flat roof require?",
        answer:
          "Keep drains, scuppers and gutters clear, especially in fall, and have the roof looked at periodically and after major storms. Watch for standing water, damaged membrane and loose flashing, and address small problems before they spread.",
      },
    ],
    cta: {
      title: "Let\u2019s Talk About Your Flat Roofing Project.",
      text: "Whether you're considering a TPO or EPDM installation, a torch-down modified bitumen system, a roof coating, or repairs to an existing flat roof, Alderline Exteriors can help you evaluate your options and plan the next steps.",
    },
  },

  // -------------------------------------------------------------------- Siding
  // Copy approved by the client (Oct 2026). Materials confirmed Nov 2026:
  // vinyl, fiber cement, wood, metal, and stone and brick veneer. No
  // manufacturer certifications, no
  // lifespan or "eliminates moisture" claims.
  {
    path: "siding",
    serviceId: "siding",
    name: "Siding",
    seo: {
      title: "Siding Installation & Replacement Chicago | Alderline Exteriors",
      description:
        "Residential and commercial siding installation, replacement, and repair in Chicago. Explore siding options and request an estimate from Alderline Exteriors.",
    },
    hero: {
      heading: "Siding Installation & Replacement in Chicago.",
      intro:
        "Alderline Exteriors provides siding installation, replacement, and repair for residential and commercial properties throughout Chicago's north and northwest side and nearby suburbs. We focus on quality materials, proper moisture protection, careful installation, and clean architectural finishes that help protect and improve your property's exterior.",
      image: "siding",
    },
    stops: ["Installation", "Replacement", "Repair", "Weather barrier", "Trim"],
    sections: [
      {
        heading: "Siding services",
        body: [
          "Installation, replacement and repair, planned around the wall behind the siding as much as the finish in front of it.",
        ],
        points: [
          {
            title: "Siding Installation",
            text: "Thoughtfully installed siding systems with attention to material selection, weather protection, fastening, trim, and the details that create a clean finished appearance.",
          },
          {
            title: "Siding Replacement",
            text: "Replacement solutions for aging, damaged, or deteriorating siding, with consideration for existing wall conditions and the property's architectural style.",
          },
          {
            title: "Siding Repair",
            text: "Targeted siding repairs for damaged or loose sections, weather-related concerns, and other exterior issues where repairs are appropriate.",
          },
        ],
      },
      {
        heading: "When Is It Time to Repair or Replace Your Siding?",
        body: [
          "Not every siding problem calls for full replacement. Damage limited to a few areas can often be repaired; widespread wear usually makes replacement the more practical choice. We explain which approach fits and why.",
        ],
        points: [
          {
            title: "Cracked or Damaged Panels",
            text: "Cracks, breaks, and impact damage may expose underlying materials to moisture.",
          },
          {
            title: "Warping or Loose Siding",
            text: "Warped, buckled, or loose siding may indicate installation issues, material deterioration, or other conditions requiring evaluation.",
          },
          {
            title: "Moisture Concerns",
            text: "Staining, deterioration, or water intrusion near siding and openings may require inspection of the surrounding wall assembly.",
          },
          {
            title: "Aging or Widespread Deterioration",
            text: "When siding has extensive damage or wear, replacement may become more practical than repeated repairs.",
          },
        ],
      },
      {
        heading: "One Exterior. Connected Systems.",
        body: [
          "Roofing, siding, and gutters each serve an important purpose, but their connections matter just as much. Roof-to-wall flashing, siding transitions, gutters, and drainage details all contribute to how a building manages water. Our approach considers these connections instead of treating every exterior component in isolation.",
          "See how we approach {roofing}(/roofing) and {gutters}(/gutters).",
        ],
        image: "roofReplacement",
      },
    ],
    options: {
      eyebrow: "Siding materials",
      heading: "Siding options for your property.",
      intro:
        "We install vinyl, fiber cement, wood and metal siding, and stone and brick veneer. The right material depends on the building, its architectural style, budget and how much upkeep you want, and we review the options with you before the estimate.",
      items: [
        {
          title: "Vinyl Siding",
          text: "Vinyl siding offers a range of colors and profiles with relatively low routine maintenance requirements. Proper installation, flashing, and wall preparation remain important for long-term performance.",
          image: "sidingVinyl",
        },
        {
          title: "Fiber Cement Siding",
          text: "Fiber cement siding provides a durable exterior cladding option with a refined architectural appearance. Proper fastening, clearances, flashing, and finishing details are essential.",
          image: "sidingFiberCement",
        },
        {
          title: "Wood Siding",
          text: "Wood siding offers a natural, traditional appearance and can be painted or stained. Proper finishing, clearances and periodic maintenance help it perform well over time.",
          image: "sidingWood",
        },
        {
          title: "Metal Siding",
          text: "Metal siding panels give residential and commercial exteriors a clean, contemporary look. Correct fastening, trim and flashing details are essential.",
          image: "sidingMetal",
        },
        {
          title: "Stone & Brick Veneer",
          text: "Stone and brick veneer add texture and a substantial appearance to facades and accent walls. Moisture management behind the veneer, flashing and drainage details are essential.",
          image: "sidingStone",
        },
      ],
    },
    materials: {
      eyebrow: "Moisture protection",
      heading: "What Goes Behind the Siding Matters.",
      intro:
        "Great siding is about more than appearance. The performance of an exterior wall depends on how siding, weather-resistant barriers, flashing, drainage, and trim details work together. At Alderline, we pay attention to the components behind the finished surface, not just what you see from the street.",
      items: [
        {
          title: "Weather-Resistant Barriers",
          text: "Appropriate weather-resistant barriers help manage water that gets behind the exterior cladding and protect the underlying wall assembly.",
        },
        {
          title: "Window & Door Flashing",
          text: "Proper flashing around windows, doors, and other openings helps direct water away from vulnerable areas.",
        },
        {
          title: "Trim & Transitions",
          text: "Careful detailing around corners, rooflines, windows, and material transitions contributes to a clean appearance and proper water management.",
        },
        {
          title: "Proper Installation",
          text: "Correct fastening, spacing, clearances, and installation methods help siding systems perform as intended.",
        },
      ],
    },
    applications: {
      residential: [
        "Single-family homes",
        "Two-flats and multi-unit buildings",
        "Residential additions",
        "Exterior renovations",
      ],
      commercial: [
        "Small commercial buildings",
        "Mixed-use properties",
        "Office and retail exteriors",
        "Other suitable commercial siding projects",
      ],
    },
    benefits: [
      {
        title: "Exterior Protection",
        text: "Properly detailed siding systems help protect the underlying wall assembly from weather exposure.",
      },
      {
        title: "Architectural Appearance",
        text: "Siding materials, profiles, colors, and trim details can significantly influence a property's finished appearance.",
      },
      {
        title: "Long-Term Performance",
        text: "Appropriate materials and installation methods help siding perform as intended throughout its service life.",
      },
    ],
    process: [
      {
        title: "Initial Consultation",
        text: "We discuss your property, siding concerns, project goals, and preferred appearance.",
      },
      {
        title: "Exterior Assessment",
        text: "We evaluate accessible siding conditions, existing materials, openings, and other details relevant to the proposed work.",
      },
      {
        title: "Material Selection & Estimate",
        text: "We discuss appropriate siding options and provide a written estimate outlining the proposed work.",
      },
      {
        title: "Planning & Preparation",
        text: "We coordinate materials, scheduling, site preparation, and any necessary removal of existing siding.",
      },
      {
        title: "Siding Installation",
        text: "The approved siding system is installed with attention to the specified weather protection, fastening, flashing, trim, and finishing details.",
      },
      {
        title: "Cleanup & Final Walkthrough",
        text: "We clean the work area and review the completed installation with you.",
      },
    ],
    difference: [
      {
        title: "Attention to Wall Conditions",
        text: "We consider visible wall conditions and existing exterior details when planning siding work.",
      },
      {
        title: "Moisture Management",
        text: "We focus on weather barriers, flashing, openings, and transitions relevant to the siding system.",
      },
      {
        title: "Clean Architectural Details",
        text: "We pay attention to trim, corners, alignment, and finishing details that affect the completed appearance.",
      },
      {
        title: "Clear Recommendations",
        text: "We explain proposed materials, project scope, and relevant findings before work begins.",
      },
    ],
    faqTitle: "Common Siding Questions",
    faqs: [
      {
        question: "How do I know if my siding needs replacement?",
        answer:
          "Widespread cracking, warping, loose sections, moisture staining or deterioration across several walls are common reasons to consider replacement. Damage limited to a few areas can often be repaired. An assessment shows which applies.",
      },
      {
        question: "Can damaged siding be repaired instead?",
        answer:
          "Often, yes. Damaged or loose sections can usually be repaired or replaced individually. If the existing siding is no longer available, the new material may not match exactly, and we tell you before work begins.",
      },
      {
        question: "What siding materials does Alderline install?",
        answer:
          "We install vinyl, fiber cement, wood and metal siding, as well as stone and brick veneer. The right choice depends on the building, its style, budget and maintenance preferences, and we review the options with you during the estimate.",
      },
      {
        question: "Do you provide siding services for commercial buildings?",
        answer:
          "Yes, for suitable projects such as small commercial buildings, mixed-use properties, and office and retail exteriors. We assess each building before recommending a siding system.",
      },
      {
        question: "How does siding help protect against moisture?",
        answer:
          "Siding sheds most water, but the layers behind it do just as much work: a weather-resistant barrier, flashing at windows, doors and other openings, and trim details that direct water away from the wall. Together they help manage moisture that gets past the surface.",
      },
      {
        question: "How long does a siding replacement typically take?",
        answer:
          "It depends on the size of the building, the material chosen, the condition of the walls once the old siding comes off, access and the overall scope. We share an expected schedule with your written estimate.",
      },
      {
        question: "Can siding be replaced without replacing the roof or gutters?",
        answer:
          "Yes. Siding can be replaced on its own. Where siding meets the roof and gutters, we check the flashing and transitions so the new siding works with what is already there.",
      },
      {
        question: "How much does siding replacement cost in Chicago?",
        answer:
          "Cost depends on the material, the size of the building, existing wall conditions, accessibility and the scope of work. After an assessment we provide a written estimate before any work begins.",
      },
    ],
    cta: {
      title: "Let\u2019s Improve Your Exterior.",
      text: "Whether you're replacing aging siding, planning an exterior renovation, or addressing damaged siding, Alderline Exteriors can help you understand your options and take the next step with confidence.",
    },
  },

  // ------------------------------------------------------------------- Gutters
  // Copy approved by the client (Oct 2026). Offering confirmed Nov 2026:
  // seamless aluminum gutters in 5- and 6-inch, color choices, standard and
  // larger downspouts, gutter guards, repairs and commercial systems. Never promise that gutters alone fix foundation, basement or
  // flooding problems.
  {
    path: "gutters",
    serviceId: "gutters",
    name: "Gutters",
    seo: {
      title: "Seamless Gutters & Gutter Installation Chicago | Alderline",
      description:
        "Seamless gutter installation and replacement in Chicago for residential and commercial properties. Explore gutter and drainage solutions from Alderline Exteriors.",
    },
    hero: {
      heading: "Seamless Gutters & Drainage Solutions in Chicago.",
      intro:
        "Alderline Exteriors provides gutter installation, replacement, and drainage solutions for residential and commercial properties throughout Chicago's north and northwest side and nearby suburbs. From seamless gutters and downspouts to proper water management, we focus on careful installation, clean architectural details, and protecting your property's exterior.",
      image: "gutters",
    },
    stops: ["Seamless aluminum", "5\" & 6\" gutters", "Downspouts", "Guards", "Repairs"],
    sections: [
      {
        heading: "Gutter services",
        body: [
          "Installation, replacement and repair of gutter systems and downspouts, planned around how water leaves the roof and where it goes next.",
        ],
        points: [
          {
            title: "Seamless Gutter Installation",
            text: "Seamless gutter systems designed and installed to collect roof runoff and direct water toward properly positioned downspouts.",
          },
          {
            title: "Gutter Replacement",
            text: "Replacement solutions for damaged, deteriorating, leaking, or improperly functioning gutters, with attention to sizing, drainage, and installation details.",
          },
          {
            title: "Downspouts & Drainage",
            text: "Downspout installation and drainage planning to help manage roof runoff and direct water toward appropriate discharge locations.",
          },
          {
            title: "Gutter Repairs",
            text: "Evaluation and repair of damaged or poorly functioning gutter components where practical and appropriate.",
          },
        ],
      },
      {
        heading: "Water Management Starts at the Roofline.",
        body: [
          "Roofing, siding, gutters, and downspouts all play a role in managing rainwater. When water isn't collected or directed appropriately, it can contribute to staining, deterioration, erosion, and moisture concerns around a building. A properly planned gutter system helps manage runoff and protect vulnerable exterior areas.",
        ],
        points: [
          {
            title: "Roof-Edge Protection",
            text: "Gutters work with roof-edge flashing and fascia details to collect and direct roof runoff.",
          },
          {
            title: "Siding & Exterior Walls",
            text: "Properly functioning gutters help reduce uncontrolled water runoff along siding and exterior wall surfaces.",
          },
          {
            title: "Foundation & Ground-Level Drainage",
            text: "Downspout placement and appropriate discharge arrangements help manage water near the building's perimeter.",
          },
          {
            title: "Long-Term Exterior Maintenance",
            text: "Regular inspection and maintenance help identify clogs, leaks, loose connections, and other gutter concerns.",
          },
        ],
      },
      {
        heading: "Signs Your Gutter System May Need Attention.",
        body: [
          "Not every gutter problem calls for a full replacement. Many issues can be repaired once the cause is clear, and we explain which approach makes sense and why.",
        ],
        points: [
          {
            title: "Overflowing Gutters",
            text: "Overflow during rainfall may indicate debris accumulation, drainage restrictions, insufficient capacity, or other system issues.",
          },
          {
            title: "Sagging or Loose Gutters",
            text: "Loose fasteners, damaged fascia, or improper support can affect gutter alignment and performance.",
          },
          {
            title: "Leaking Joints or Corners",
            text: "Seams, miters, end caps, and outlets may develop leaks that require evaluation or repair.",
          },
          {
            title: "Water Pooling Near the Building",
            text: "Improper downspout discharge or surrounding drainage conditions may allow water to accumulate near the building.",
          },
          {
            title: "Damaged or Deteriorating Gutters",
            text: "Visible corrosion, cracks, separation, or physical damage may indicate that repair or replacement should be considered.",
          },
        ],
      },
      {
        heading: "One Exterior. Connected Systems.",
        body: [
          "A gutter system doesn't operate independently from the rest of a building. Roof edges, fascia, siding transitions, downspouts, and drainage details all influence how water moves around the exterior. Because Alderline works with roofing, siding, and gutters, we understand the importance of considering how these systems connect.",
        ],
        image: "roofReplacement",
      },
    ],
    materials: {
      heading: "Seamless Gutters. Thoughtful Installation.",
      intro:
        "A gutter system needs more than a clean appearance to perform properly. Gutter sizing, slope, downspout placement, fastening, and roof-edge details all influence how water moves away from the building. At Alderline, we pay attention to the complete system, not just the gutters themselves.",
      items: [
        {
          title: "Seamless Gutter Construction",
          text: "Seamless gutters are formed in continuous sections to reduce the number of joints along a gutter run. Corners, end caps, outlets, and other connections still require proper installation and sealing.",
        },
        {
          title: "Proper Sizing",
          text: "Gutter dimensions and downspout capacity should be considered in relation to roof area, drainage requirements, and the building's design.",
        },
        {
          title: "Correct Slope",
          text: "Gutters require appropriate positioning and slope to help move collected water toward the downspouts.",
        },
        {
          title: "Secure Installation",
          text: "Proper attachment, support, and roof-edge coordination are important for a gutter system's performance.",
        },
      ],
    },
    options: {
      eyebrow: "Gutter sizes & materials",
      heading: "Seamless aluminum gutters, sized for the roof.",
      intro:
        "We install seamless aluminum gutters in 5-inch and 6-inch sizes. The right size depends on roof area, drainage requirements and property conditions, and we recommend a configuration after assessing the building.",
      items: [
        {
          title: "5-inch & 6-inch seamless gutters",
          text: "Formed from aluminum in continuous runs. 5-inch gutters suit many homes; 6-inch gutters carry more water for larger or steeper roofs and runs that collect heavy runoff.",
          image: "gutterHome",
          points: [
            "Seamless aluminum construction",
            "Colors chosen to suit the trim and roofline",
            "Sized to the roof area and drainage needs",
          ],
        },
        {
          title: "Downspouts, guards & repairs",
          text: "Standard and larger-capacity downspouts placed to move water away from the building, gutter guards where they make sense, and repairs to existing systems where practical.",
          image: "gutterDetail",
          points: [
            "Standard and larger-capacity downspouts",
            "Gutter guards, with honest advice on whether they suit your property",
            "Repairs to leaking joints, sagging runs and loose sections",
            "Commercial gutter systems on suitable projects",
          ],
        },
      ],
    },
    applications: {
      residential: [
        "Single-family homes",
        "Two-flats and multi-unit residential buildings",
        "Residential additions",
        "Exterior renovations",
      ],
      commercial: [
        "Small commercial buildings",
        "Retail and mixed-use properties",
        "Office buildings",
        "Other suitable commercial exterior projects",
      ],
      note: "Commercial buildings may need different drainage capacities, gutter configurations, or roof-drainage arrangements. We assess each building rather than assuming a standard residential system suits every commercial roof.",
    },
    process: [
      {
        title: "Initial Consultation",
        text: "We discuss your property, existing gutter concerns, and the work you're considering.",
      },
      {
        title: "Exterior Assessment",
        text: "We evaluate accessible gutter conditions, roof edges, drainage paths, and relevant property details.",
      },
      {
        title: "Gutter System Recommendations",
        text: "We discuss appropriate gutter configurations, sizing, downspout locations, and available material options.",
      },
      {
        title: "Written Estimate & Planning",
        text: "We provide a written estimate and coordinate materials, scheduling, and installation details.",
      },
      {
        title: "Gutter Installation",
        text: "The approved gutter system is installed with attention to positioning, fastening, outlets, downspouts, and drainage.",
      },
      {
        title: "Cleanup & Final Review",
        text: "We clean the work area and review the completed installation and relevant drainage considerations.",
      },
    ],
    difference: [
      {
        title: "Complete Drainage Planning",
        text: "We consider roof runoff, gutter configuration, and downspout placement when discussing the proposed system.",
      },
      {
        title: "Careful Roof-Edge Detailing",
        text: "We pay attention to gutter attachment, fascia conditions, roof edges, and surrounding exterior components.",
      },
      {
        title: "Clean Installation",
        text: "We focus on straight lines, appropriate slope, secure fastening, and a neat finished appearance.",
      },
      {
        title: "Clear Recommendations",
        text: "We explain the proposed materials, system configuration, and scope of work before installation begins.",
      },
    ],
    faqTitle: "Common Gutter Questions",
    faqs: [
      {
        question: "What are seamless gutters?",
        answer:
          "Seamless gutters are formed in continuous lengths, so a run has no seams along its length. Joints remain only at corners, end caps, outlets and downspout connections, and those still need to be installed and sealed properly.",
      },
      {
        question: "How do I know if my gutters need replacement?",
        answer:
          "Signs include overflow that cleaning does not fix, sagging or loose sections, leaks at seams or corners, corrosion, cracks, or water pooling near the building. Some of these can be repaired. Replacement usually makes sense when problems run along much of the system or it no longer drains the roof properly.",
      },
      {
        question: "Are 5-inch or 6-inch gutters better for my property?",
        answer:
          "We install both, and neither is right for every property. 5-inch gutters are common on many homes, while 6-inch gutters carry more water, which can suit larger or steeper roofs or runs that collect a lot of runoff. The right system depends on roof area, runoff, drainage requirements and property conditions, together with downspout size and placement. We recommend a configuration after assessing the building.",
      },
      {
        question: "Do you install gutters on commercial properties?",
        answer:
          "Yes, on suitable commercial exterior projects such as small commercial buildings, retail and mixed-use properties, and office buildings. Commercial roofs can need different drainage capacities, gutter configurations or roof-drainage arrangements, so we assess the building before recommending a system.",
      },
      {
        question: "What causes gutters to overflow?",
        answer:
          "Common causes include debris buildup, clogged outlets or downspouts, gutters that are undersized for the roof area, too few downspouts, or gutters that have lost their slope. Finding the cause comes before choosing a fix.",
      },
      {
        question: "Do you install gutter guards?",
        answer:
          "Yes. Guards can reduce how often gutters need cleaning, especially under mature trees, but they are not maintenance-free. We explain whether they make sense for your property and let you decide.",
      },
      {
        question: "Can gutters be replaced without replacing the roof?",
        answer:
          "Yes. Gutters can usually be replaced on their own. If a roof replacement is planned soon, it can make sense to coordinate the two, because the roof edge and gutters work together. We will tell you if the fascia or roof edge needs attention first.",
      },
      {
        question: "How do downspouts help manage drainage?",
        answer:
          "Downspouts carry water from the gutters to the ground. Their size, number and placement affect how quickly gutters drain, and where they discharge affects how much water collects near the building's perimeter.",
      },
      {
        question: "How much does seamless gutter installation cost in Chicago?",
        answer:
          "It depends on the length of the gutter runs, the number of corners and downspouts, the building's height and access, the condition of the fascia, and the system chosen. After an assessment we provide a written estimate before any work begins.",
      },
    ],
    cta: {
      title: "Let\u2019s Improve Your Drainage.",
      text: "Whether you're replacing aging gutters, planning a new seamless gutter installation, or addressing drainage concerns, Alderline Exteriors can help you understand your options and plan the next steps.",
    },
  },

  // -------------------------------------------------- Storm damage & restoration
  // Copy approved by the client (Oct 2026). Roofing, siding and gutters only:
  // windows, tuckpointing and interior repairs are not advertised unless the
  // client confirms them. Insurance wording: construction services and
  // documentation only. Never claim to guarantee approval, obtain a roof
  // through insurance, negotiate settlements, determine coverage or act as a
  // public adjuster (815 ILCS 513).
  {
    path: "storm-damage-restoration",
    serviceId: "storm-damage-restoration",
    name: "Storm Damage & Restoration",
    seo: {
      title: "Storm Damage Restoration Chicago | Alderline Exteriors",
      description:
        "Storm damage inspections and exterior restoration in Chicago. Alderline Exteriors provides residential and commercial roofing, siding, and gutter repair solutions.",
    },
    hero: {
      heading: "Storm Damage & Exterior Restoration in Chicago.",
      intro:
        "Severe weather can leave roofing, siding, and gutter systems damaged or vulnerable to further problems. Alderline Exteriors provides storm damage assessments and exterior restoration services for residential and commercial properties across Chicago's north and northwest side and nearby suburbs. We focus on identifying visible damage, documenting findings, and recommending appropriate repairs.",
      image: "stormDamage",
    },
    stops: ["Assessment", "Documentation", "Written estimate", "Restoration"],
    sections: [],
    materials: {
      heading: "Storm Damage Restoration for Your Exterior.",
      intro:
        "Wind, hail, and severe weather can affect multiple exterior systems. We evaluate visible conditions and help property owners understand the repairs that may be needed to restore their roofing, siding, and gutters.",
      items: [
        {
          title: "Roofing Damage",
          text: "Assessment and repair of storm-related roofing concerns, including missing or damaged shingles, flashing issues, membrane damage, and other affected roofing components.",
        },
        {
          title: "Siding Damage",
          text: "Evaluation and repair or replacement of siding affected by wind, hail, or impact damage, with attention to moisture protection and surrounding exterior details.",
        },
        {
          title: "Gutter Damage",
          text: "Assessment and replacement or repair of damaged gutters, downspouts, and related drainage components affected by severe weather.",
        },
      ],
    },
    applications: {
      residential: [
        "Single-family homes",
        "Two-flats and multi-unit properties",
        "Shingle roofs",
        "Siding and gutters",
      ],
      commercial: [
        "Commercial roofing systems",
        "TPO, EPDM and modified bitumen flat roofs",
        "Commercial siding where applicable",
        "Exterior drainage components",
      ],
    },
    storm: {
      damageTypes: {
        heading: "Understanding Storm Damage.",
        lead: "How a storm affects a property depends on its strength, the exterior materials and their condition. Not every storm causes damage, and not every damaged exterior needs replacement.",
        items: [
          {
            title: "Wind Damage",
            text: "Strong winds may loosen or remove shingles, damage siding, displace flashing, and affect gutters or other exterior components.",
          },
          {
            title: "Hail Damage",
            text: "Hail can damage certain roofing materials, siding, gutters, and exterior finishes. The extent of damage depends on the materials, storm conditions, and property characteristics.",
          },
          {
            title: "Water Intrusion",
            text: "Storm-related damage to roofing, flashing, siding, or drainage components may create openings where moisture can enter the building.",
          },
          {
            title: "Falling Debris & Impact Damage",
            text: "Branches, airborne debris, and other impacts can damage roofing materials, siding, gutters, and exterior surfaces.",
          },
        ],
      },
      assessment: {
        heading: "Start With a Clear Assessment.",
        body: "After severe weather, understanding the condition of your exterior is an important first step. Alderline evaluates accessible roofing, siding, and gutter components, identifies visible concerns, and explains the findings so you can make informed decisions about potential repairs.",
        items: [
          {
            title: "Exterior Inspection",
            text: "We evaluate accessible roofing, siding, gutters, flashing, and other relevant exterior components for visible storm-related concerns.",
          },
          {
            title: "Damage Documentation",
            text: "Photographs and written observations help communicate what was found during the assessment.",
          },
          {
            title: "Repair Recommendations",
            text: "We explain the observed conditions and discuss whether targeted repairs or more extensive restoration may be appropriate.",
          },
          {
            title: "Written Scope of Work",
            text: "When work is proposed, we provide a written estimate outlining the recommended repairs or replacement.",
          },
        ],
        note: "An assessment covers accessible areas and visible conditions. Some damage, such as problems beneath roofing materials or behind siding, may not be visible until repair work begins. If we find more once work starts, we show you before anything changes.",
      },
      documentation: {
        heading: "Clear Documentation for Storm-Related Repairs.",
        body: "If you're considering an insurance claim following storm damage, having clear information about the property's condition and proposed repairs can be helpful. Alderline can provide documentation related to our inspections and construction estimates so property owners can better understand the work being recommended.",
        items: [
          {
            title: "Inspection Documentation",
            text: "We document relevant visible damage and the exterior conditions observed during our assessment.",
          },
          {
            title: "Repair Estimates",
            text: "We provide written estimates describing the proposed construction work.",
          },
          {
            title: "Project Communication",
            text: "We explain the work scope, materials, and installation considerations associated with the project.",
          },
        ],
        decisions: {
          title: "Insurance Decisions",
          text: "Coverage determinations, claim approvals, and settlement decisions are handled by the insurance company and the appropriate parties involved in the claim.",
        },
      },
      afterStorm: {
        heading: "What to Do After Severe Weather.",
        steps: [
          {
            title: "Prioritize Safety",
            text: "Stay away from damaged electrical components, unstable structures, and fallen debris. Avoid climbing onto the roof to inspect damage yourself.",
          },
          {
            title: "Document Visible Damage",
            text: "Take photographs of damage that can be safely observed from the ground or another secure location.",
          },
          {
            title: "Schedule an Exterior Assessment",
            text: "Have the affected roofing, siding, and gutter areas evaluated to better understand the condition of the property.",
          },
          {
            title: "Review Your Options",
            text: "Discuss the findings, recommended repairs, written estimates, and any insurance considerations before deciding how to proceed.",
          },
        ],
      },
      repairOrReplace: {
        heading: "Not Every Storm-Damaged Exterior Needs Replacement.",
        body: "Some storm-related damage can be addressed through targeted repairs, while other situations may require more extensive work. The right approach depends on the affected materials, existing conditions, extent of damage, and feasibility of repair. Alderline focuses on explaining the available options rather than automatically recommending complete replacement.",
      },
    },
    processHeading: {
      title: "A Clear Process After the Storm.",
      lead: "Six steps from the first conversation to the final review. Whether to involve insurance is your decision, and that process runs separately from our work.",
    },
    process: [
      {
        title: "Initial Consultation",
        text: "We discuss the storm event, visible concerns, and the areas of the property that may have been affected.",
      },
      {
        title: "Exterior Assessment",
        text: "We inspect accessible exterior components and document relevant visible conditions.",
      },
      {
        title: "Findings & Recommendations",
        text: "We review the findings and discuss appropriate repair or restoration options.",
      },
      {
        title: "Written Estimate & Planning",
        text: "We prepare a written scope of work and coordinate the project details.",
      },
      {
        title: "Restoration Work",
        text: "The approved roofing, siding, or gutter work is completed according to the agreed scope.",
      },
      {
        title: "Cleanup & Final Review",
        text: "We clean the work area and review the completed project with you.",
      },
    ],
    difference: [
      {
        title: "Careful Damage Assessment",
        text: "We take time to evaluate visible exterior conditions before recommending a scope of work.",
      },
      {
        title: "Clear Documentation",
        text: "We provide relevant photographs, findings, and estimates to help explain the proposed repairs.",
      },
      {
        title: "Practical Recommendations",
        text: "We discuss repair and replacement options based on the property's condition and the work required.",
      },
      {
        title: "Professional Restoration Process",
        text: "We focus on clear communication, organized scheduling, careful workmanship, and project follow-through.",
      },
    ],
    faqTitle: "Common Storm Damage Questions",
    faqs: [
      {
        question: "How do I know if my roof has storm damage?",
        answer:
          "Some signs can be seen safely from the ground: missing or lifted shingles, granules collecting at downspouts, dented gutters or vents, and new leaks or ceiling stains. Other damage is only visible up close. An exterior assessment looks at accessible areas and documents what is visible. Please do not climb onto the roof yourself.",
      },
      {
        question: "Can hail damage affect siding and gutters?",
        answer:
          "Yes. Depending on the size of the hail, the wind and the materials, hail can dent gutters and downspouts, crack or puncture some siding, and mark trim and other exterior finishes. Not every hailstorm causes damage, and an assessment shows what was actually affected.",
      },
      {
        question: "Should I schedule an inspection after a major storm?",
        answer:
          "If you see signs of damage, or a significant hail or wind event passed through your area, an assessment can help you understand the condition of your roofing, siding and gutters. Some damage, such as lifted flashing or bruised shingles, may not cause a leak right away.",
      },
      {
        question: "Does storm damage always require roof replacement?",
        answer:
          "No. Many storm-related issues can be handled with targeted repairs. Replacement may make sense when damage is widespread or repair is not practical for the existing materials. We explain the options and the reasons behind our recommendation.",
      },
      {
        question: "Do you provide storm restoration for commercial properties?",
        answer:
          "Yes. Along with homes and multi-unit residential buildings, we assess and restore storm-related damage on commercial roofing systems, including TPO, EPDM and modified bitumen flat roofs, and on commercial siding and drainage components where applicable.",
      },
      {
        question:
          "Can Alderline provide photographs and repair estimates for insurance-related purposes?",
        answer:
          "Yes. We can provide photographs and written observations from our assessment, and a written estimate for the proposed construction work. We provide construction services and documentation only. We do not make coverage decisions, interpret policies or negotiate claims; those are handled by the insurance company and the parties involved in your claim.",
      },
      {
        question:
          "Do I need to file an insurance claim before scheduling repairs?",
        answer:
          "No. Whether to file a claim is your decision. Some property owners pay for repairs directly, and others pursue insurance coverage on their own. We can assess the damage and provide a written estimate either way. If you are considering a claim, check your insurer's requirements, such as reporting deadlines, before work begins.",
      },
      {
        question: "How much does storm damage restoration cost?",
        answer:
          "It depends on the damaged materials, the size of the affected areas, accessibility, and the scope of work required. After an assessment we provide a written estimate, so you can see the proposed work and its cost before deciding.",
      },
    ],
    cta: {
      title: "Concerned About Storm Damage?",
      text: "Whether your property has experienced wind damage, hail impact, or other storm-related exterior concerns, Alderline Exteriors can help evaluate visible conditions and explain the next steps.",
    },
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
