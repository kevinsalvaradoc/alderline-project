import type { ServicePage } from "./types"
import cms_servicePages from "./cms/services.json"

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
 * - Services are roofing, siding, gutters and interior restoration.
 *   Windows, tuckpointing and interior repairs are not advertised unless the
 *   client confirms them (client, Oct 2026).
 */
export const servicePagesDefaults: ServicePage[] = [
  // ----------------------------------------------------------------- Roofing
  // Brief v3 (10 Dec 2026): /roofing is the only roofing service page. Three
  // in-page sections (#shingle-roofing, #flat-roofing, #roof-repairs) replace
  // the retired roof replacement, roof repair and flat roofing pages, which
  // redirect here. Each section's estimate button pre-selects the roof type.
  {
    path: "roofing",
    serviceId: "roofing",
    name: "Roofing",
    seo: {
      title: "Roofing in Chicago: Shingle, Flat Roofs & Repairs | Alderline",
      description:
        "Shingle roof replacement, flat roofing (torch-down, TPO, EPDM, PVC) and roof repairs for homes and businesses in Chicago and nearby suburbs.",
    },
    hero: {
      heading: "Roofing Built to Last.",
      intro:
        "Residential and commercial roofing solutions designed to protect your property. From targeted repairs to complete roof replacements, we provide experienced workmanship, quality materials and clear recommendations tailored to your building.",
      image: "roofing",
    },
    stops: [],
    sections: [
      {
        anchor: "shingle-roofing",
        roofType: "Roof Replacement",
        heading: "Shingle Roofing",
        body: [
          "Protect your property with quality asphalt shingle roofing. We offer architectural, three-tab and designer shingles, with solutions tailored to your home's appearance, performance needs and budget.",
        ],
        points: [
          { title: "Architectural shingles", text: "Layered, dimensional shingles and the most common choice for pitched roofs in the Chicago area." },
          { title: "Three-tab shingles", text: "Flat, single-layer shingles with a uniform look." },
          { title: "Designer shingles", text: "Heavier profiles with the look of slate or wood shake." },
        ],
        image: "evening",
      },
      {
        anchor: "flat-roofing",
        roofType: "Flat Roofing",
        heading: "Flat & Low-Slope Roofing",
        body: [
          "Dependable flat roofing solutions for residential and commercial properties. We install and repair modified bitumen, TPO, EPDM and PVC roofing systems, with careful attention to drainage, seams and flashing.",
        ],
        points: [
          { title: "Modified bitumen (torch-down)", text: "A layered, asphalt-based membrane, common on two-flats, garages and commercial roofs." },
          { title: "TPO", text: "A light-colored single-ply membrane with heat-welded seams." },
          { title: "EPDM", text: "A single-ply synthetic rubber membrane." },
          { title: "PVC", text: "A single-ply membrane with heat-welded seams." },
          { title: "Roof coatings", text: "For suitable roofs, once we have confirmed the material and its condition." },
        ],
        image: "flatParapet",
      },
      {
        anchor: "roof-repairs",
        roofType: "Roof Repair",
        heading: "Roof Repairs",
        body: [
          "Address roof leaks, damaged shingles, deteriorated flashing and other roofing concerns before they lead to more extensive property damage. We evaluate the condition of your roof and recommend the appropriate repair or replacement solution.",
          "Emergency roof repairs are available subject to crew availability; call (773) 453-4770 for urgent assistance.",
        ],
        points: [
          { title: "Roof leaks", text: "Traced to the source before we recommend a repair." },
          { title: "Damaged or missing shingles", text: "Replaced to match where matching material is available." },
          { title: "Flashing and roof penetrations", text: "Walls, chimneys, vents and other roof transitions." },
          { title: "Emergency repairs", text: "Subject to crew availability. Call for urgent requests." },
        ],
        image: "roofRepairWork",
      },
    ],
    faqTitle: "Roofing Questions",
    faqs: [
      {
        question: "Do I need a repair or replacement?",
        answer: "We evaluate the condition of your roof first. If a targeted repair will solve the problem, we recommend the repair; if the roof is near the end of its life, we explain why a replacement makes more sense.",
      },
      {
        question: "What affects the price of a roofing project?",
        answer:
          "The size and pitch of the roof, the roofing system you choose, how many existing layers need to be removed, the condition of the decking and details such as flashing and ventilation. Your written estimate shows what is included before work begins.",
      },
      {
        question: "Do you handle storm damage?",
        answer:
          "We document visible exterior damage and discuss repairs. Your insurer determines coverage.",
      },
      {
        question: "What roofing systems do you install?",
        answer:
          "Architectural, three-tab and designer shingles for pitched roofs, and modified bitumen (torch-down), TPO, EPDM and PVC for flat and low-slope roofs, plus roof coatings where suitable.",
      },
      {
        question: "Do you offer a warranty?",
        answer:
          "Qualifying installations are backed by a written workmanship warranty. Warranty duration, coverage, exclusions and applicable manufacturer warranties are outlined in your project agreement.",
      },
    ],
    cta: {
      title: "Planning a roofing project?",
      text: "Get a clear estimate from our local team.",
    },
  },
  // ------------------------------------------------------------------ Siding
  // Brief v3 (10 Dec 2026): one Siding page with in-page sections; material
  // descriptions are informational, not separate pages.
  {
    path: "siding",
    serviceId: "siding",
    name: "Siding",
    seo: {
      title: "Siding Installation & Repair in Chicago | Alderline",
      description:
        "Vinyl, fiber cement, engineered wood and aluminum siding, siding repairs, and soffit, fascia and trim for Chicago-area homes and businesses.",
    },
    hero: {
      heading: "Siding Built for Lasting Curb Appeal.",
      intro:
        "Enhance your property's appearance, protection and long-term performance with professional siding installation, replacement and repair. We help you select materials and finishes that complement your property and withstand Chicago's changing seasons.",
      image: "sidingHero",
    },
    stops: [],
    sections: [
      {
        anchor: "siding-installation",
        heading: "Siding Installation & Replacement",
        body: [
          "Transform your property's exterior with quality vinyl, fiber cement, engineered wood or aluminum siding. Our installations focus on durability, moisture protection and a clean, finished appearance.",
        ],
        points: [
          { title: "Vinyl siding", text: "Low maintenance, in a wide range of styles and colors." },
          { title: "Fiber cement siding", text: "A heavier, weather-resistant board with a refined look." },
          { title: "Engineered wood siding", text: "The look of natural wood in a manufactured product." },
          { title: "Aluminum siding", text: "A lightweight metal option." },
        ],
        image: "sidingInstall",
      },
      {
        anchor: "siding-repairs",
        heading: "Siding Repairs",
        body: [
          "Restore damaged, loose or missing siding panels to help protect your property and maintain its appearance. We evaluate the affected areas and recommend practical repair solutions.",
        ],
        points: [
          { title: "Damaged or missing panels", text: "Replaced where matching material is available." },
          { title: "Loose sections", text: "Re-secured, with the surrounding siding checked." },
        ],
        image: "sidingRepair",
      },
      {
        anchor: "soffit-fascia-trim",
        heading: "Soffit, Fascia & Trim",
        body: [
          "Complete and protect your roofline with professionally installed soffit, fascia and exterior trim. These components support ventilation, moisture protection and a finished exterior appearance.",
        ],
        points: [
          { title: "Soffit", text: "Repair or replacement under the roof overhang." },
          { title: "Fascia", text: "The board along the roof edge that carries the gutters." },
          { title: "Trim and related flashing", text: "Corners, windows and other exterior details." },
        ],
        image: "soffit",
      },
    ],
    faqTitle: "Siding Questions",
    faqs: [
      {
        question: "Can damaged siding be repaired?",
        answer: "It depends on the damage, underlying conditions and matching material availability.",
      },
      {
        question: "Can you help me choose colors?",
        answer: "We discuss available materials and finishes during the estimate.",
      },
      {
        question: "Do you offer a warranty?",
        answer:
          "Qualifying installations are backed by a written workmanship warranty. Warranty duration, coverage, exclusions and applicable manufacturer warranties are outlined in your project agreement.",
      },
    ],
    cta: {
      title: "Planning a siding project?",
      text: "Get a clear estimate from our local team.",
    },
  },
  // ----------------------------------------------------------------- Gutters
  // Brief v3 (10 Dec 2026): one Gutters page with in-page sections.
  {
    path: "gutters",
    serviceId: "gutters",
    name: "Gutters",
    seo: {
      title: "Seamless Gutter Installation in Chicago | Alderline",
      description:
        "5-inch and 6-inch seamless gutters, downspouts, gutter repairs and gutter guards for homes and businesses in Chicago and nearby suburbs.",
    },
    hero: {
      heading: "Gutters Built for Lasting Protection.",
      intro:
        "Protect your roofline, siding and foundation with professionally installed gutter and downspout systems. Our solutions help manage rainwater, improve drainage and reduce the risk of water-related property damage.",
      image: "guttersHero",
    },
    stops: [],
    sections: [
      {
        anchor: "seamless-gutters",
        heading: "Gutter Installation & Replacement",
        body: ["Custom-fit 5-inch and 6-inch seamless aluminum gutter systems designed to complement your property and efficiently manage roof runoff."],
        points: [
          { title: "5-inch and 6-inch options", text: "Sized for the roof area and how much water it sheds." },
          { title: "Seamless runs", text: "Formed to length, with fewer joints along the roof edge." },
        ],
        image: "gutterSeamless",
      },
      {
        anchor: "repairs-downspouts",
        heading: "Gutter Repairs & Downspouts",
        body: ["Restore proper drainage by addressing leaking, loose or damaged gutters and deteriorated downspouts. We evaluate your existing system and recommend practical improvements."],
        points: [
          { title: "Gutter repairs", text: "Leaks, loose sections and sagging runs." },
          { title: "Downspouts", text: "Replaced or re-routed as part of an agreed drainage scope." },
        ],
        image: "gutterDetail",
      },
      {
        anchor: "gutter-guards",
        heading: "Gutter Guards",
        body: ["Help reduce leaves and debris inside your gutters with professionally installed gutter protection systems. Gutter guards can reduce maintenance needs and help maintain proper water flow."],
        points: [{ title: "Less debris in the gutters", text: "Fewer clogs from leaves and seed pods." }],
        image: "gutterGuard",
      },
      {
        anchor: "fascia",
        heading: "Fascia",
        body: ["Protect and restore the boards supporting your gutter system. We assess damaged or deteriorated fascia and provide repair or replacement solutions to help maintain a secure, finished roofline."],
        image: "fascia",
      },
    ],
    faqTitle: "Gutter Questions",
    faqs: [
      {
        question: "Why are my gutters overflowing?",
        answer:
          "Usually because of clogs from leaves and debris, sagging sections, too few downspouts or gutters that are too small for the roof area they drain. We evaluate your existing system and recommend practical improvements.",
      },
      {
        question: "Do I need 5-inch or 6-inch gutters?",
        answer:
          "It depends on the roof area, its pitch and how much water it sheds. 5-inch gutters suit many homes; larger or steeper roofs often need 6-inch gutters. We recommend a size after assessing your property.",
      },
      {
        question: "Are gutter guards worth it?",
        answer:
          "Gutter guards help reduce leaves and debris inside your gutters, which can reduce maintenance and help maintain proper water flow. They don't remove the need for maintenance entirely, so we'll tell you whether they make sense for your property.",
      },
      {
        question: "Can gutters be replaced without replacing the roof?",
        answer: "Often, yes; we assess the roof edge and fascia first.",
      },
      {
        question: "Do you replace downspouts?",
        answer: "Yes, as part of an agreed drainage scope.",
      },
      {
        question: "Do you offer a warranty?",
        answer:
          "Qualifying installations are backed by a written workmanship warranty. Warranty duration, coverage, exclusions and applicable manufacturer warranties are outlined in your project agreement.",
      },
    ],
    cta: {
      title: "Planning a gutter project?",
      text: "Get a clear estimate from our local team.",
    },
  },
  // ---------------------------------------------------- Interior Restoration
  // Brief v3 (10 Dec 2026): supporting service only. No remodeling, water
  // extraction, mold remediation or hazardous-material claims, and no
  // promises of insurance coverage.
  {
    path: "interior-restoration",
    serviceId: "interior-restoration",
    name: "Interior Restoration",
    seo: {
      title: "Interior Water Damage Repairs in Chicago | Alderline",
      description:
        "Repairs to ceilings, walls, insulation and finishes damaged by roof or exterior leaks in Chicago and nearby suburbs, once the source is resolved.",
    },
    cardSummary: "Repairs to ceilings, walls and finishes damaged by exterior water intrusion.",
    hero: {
      heading: "Restore Your Interior.",
      intro:
        "Water intrusion can damage ceilings, walls, insulation, flooring and interior finishes. Once the source of the damage has been addressed and the affected areas are ready for reconstruction, Alderline Exteriors helps restore the interior of your property.",
      image: "interiorRoom",
    },
    stops: [],
    sections: [
      {
        anchor: "drywall-ceilings",
        heading: "Drywall & Ceilings",
        body: ["Repair or replace affected drywall and ceiling materials, restoring surfaces and preparing them for a clean, finished appearance."],
        points: [
          { title: "Water-damaged drywall", text: "Removed and replaced where needed." },
          { title: "Ceilings", text: "Repaired and finished ready for paint." },
        ],
        image: "interior",
      },
      {
        anchor: "painting-insulation",
        heading: "Painting & Insulation",
        body: ["Replace damaged insulation and restore interior wall and ceiling finishes with professional preparation and painting."],
        points: [
          { title: "Insulation", text: "Replaced in the affected areas." },
          { title: "Painting", text: "Walls and ceilings finished to match." },
        ],
        image: "painting",
      },
      {
        anchor: "flooring",
        heading: "Flooring",
        body: ["Restore affected flooring to bring your property back to a functional and finished condition."],
        points: [
          { title: "Damaged flooring", text: "Repaired or replaced to suit the room." },
          { title: "Transitions", text: "Finished cleanly where new flooring meets existing floors." },
        ],
        image: "flooring",
      },
      {
        anchor: "trim-carpentry",
        heading: "Trim & Finish Carpentry",
        body: ["Restore affected baseboards, casings and interior trim to bring your property back to a functional and finished condition."],
        points: [
          { title: "Baseboards and trim", text: "Repaired or replaced where water damaged them." },
          { title: "Door and window casings", text: "Restored to match the surrounding trim." },
        ],
        image: "trimCarpentry",
      },
    ],
    processHeading: { title: "Our Restoration Process." },
    process: [
      { title: "Assess", text: "Evaluate the affected areas and identify the source of water intrusion." },
      { title: "Plan", text: "Confirm readiness for reconstruction and prepare a clear scope of work." },
      { title: "Restore", text: "Repair affected materials and restore interior finishes." },
    ],
    faqTitle: "Interior Restoration Questions",
    faqs: [
      {
        question: "Do you repair the source of the leak first?",
        answer:
          "Yes. The roof, siding or gutter issue is identified and addressed before interior restoration begins.",
      },
      {
        question: "Do you offer water extraction or mold remediation?",
        answer:
          "No. We focus on repair and reconstruction after water intrusion. Emergency water extraction, mold remediation and hazardous materials are handled by specialists.",
      },
      {
        question: "Do you offer a warranty?",
        answer:
          "Qualifying installations are backed by a written workmanship warranty. Warranty duration, coverage, exclusions and applicable manufacturer warranties are outlined in your project agreement.",
      },
    ],
    cta: {
      title: "Have interior damage from a roof leak?",
      text: "Tell us what happened and we can discuss the next steps.",
    },
  },
]

export const servicePages: ServicePage[] =
  (cms_servicePages as unknown as ServicePage[] | null) ?? servicePagesDefaults

export function getServicePage(path: string): ServicePage | undefined {
  const normalized = path.replace(/^\/+|\/+$/g, "")
  return servicePages.find((page) => page.path === normalized)
}
