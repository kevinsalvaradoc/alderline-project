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
        "Professional roofing solutions for residential and commercial properties throughout Chicago and the surrounding suburbs. From a leaking roof to a full replacement, we help you choose the right solution.",
      image: "roofing",
    },
    stops: [],
    sections: [
      {
        anchor: "shingle-roofing",
        roofType: "Roof Replacement",
        heading: "Shingle Roofing",
        body: [
          "Protect your property with a roof replacement planned around your needs. We offer architectural, 3-tab and designer/luxury shingles. We evaluate the existing roof and provide a written proposal covering removal, installation, flashing and cleanup as applicable.",
        ],
        points: [
          { title: "Architectural shingles", text: "Layered, dimensional shingles and the most common choice for pitched roofs in the Chicago area." },
          { title: "3-tab shingles", text: "Flat, single-layer shingles with a uniform look." },
          { title: "Designer and luxury shingles", text: "Heavier profiles with the look of slate or wood shake." },
        ],
        image: "evening",
      },
      {
        anchor: "flat-roofing",
        roofType: "Flat Roofing",
        heading: "Flat & Low-Slope Roofing",
        body: [
          "Flat roofs require careful attention to drainage, seams and flashing. We offer modified bitumen (torch-down), TPO, EPDM and PVC systems, plus suitable roof coatings. We evaluate existing conditions and recommend a repair, coating or replacement suited to the property.",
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
          "Missing shingles, damaged flashing or interior water stains? We assess visible roof conditions and recommend targeted repairs when practical. If replacement is the better option, we explain why.",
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
        answer: "We assess the roof before recommending a scope.",
      },
      {
        question: "Do you handle storm damage?",
        answer:
          "We document visible exterior damage and discuss repairs. Your insurer determines coverage.",
      },
      {
        question: "What roofing systems do you install?",
        answer:
          "Architectural, 3-tab and designer shingles for pitched roofs, and modified bitumen (torch-down), TPO, EPDM and PVC for flat and low-slope roofs, plus roof coatings where suitable.",
      },
      {
        question: "Do you offer a warranty?",
        answer:
          "We stand behind our workmanship. Qualifying installations are backed by a written workmanship warranty. Warranty duration, coverage, exclusions and any applicable manufacturer warranties are outlined in the project agreement.",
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
      title: "Siding Installation, Replacement & Repair in Chicago | Alderline",
      description:
        "Vinyl, fiber cement, engineered wood and aluminum siding, siding repairs, and soffit, fascia and trim for Chicago-area homes and businesses.",
    },
    hero: {
      heading: "Siding Built for Lasting Curb Appeal.",
      intro:
        "Refresh your exterior and protect your property with siding repair or replacement. We review the existing siding, discuss suitable materials and finishes, and outline the work in a written estimate.",
      image: "sidingHero",
    },
    stops: [],
    sections: [
      {
        anchor: "siding-installation",
        heading: "Siding Installation & Replacement",
        body: [
          "Choose from vinyl, fiber cement, engineered wood and aluminum siding, as appropriate for the property.",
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
          "Address localized damage when repair is practical and matching materials are available.",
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
          "Repair or replace these components as needed; review related flashing and exterior details as part of the scope.",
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
          "We stand behind our workmanship. Qualifying installations are backed by a written workmanship warranty. Warranty duration, coverage, exclusions and any applicable manufacturer warranties are outlined in the project agreement.",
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
      title: "Seamless Gutters & Downspouts in Chicago | Alderline Exteriors",
      description:
        "5-inch and 6-inch seamless gutters, downspouts, gutter repairs and gutter guards for homes and businesses in Chicago and nearby suburbs.",
    },
    hero: {
      heading: "Gutters Built for Lasting Protection.",
      intro:
        "Protect your roofline and foundation with gutters and downspouts designed to direct rainwater away from your property. We evaluate existing drainage and recommend the right layout for your building.",
      image: "guttersHero",
    },
    stops: [],
    sections: [
      {
        anchor: "seamless-gutters",
        heading: "Gutter Installation & Replacement",
        body: ["5-inch and 6-inch seamless gutters, sized for the property."],
        points: [
          { title: "5-inch and 6-inch options", text: "Sized for the roof area and how much water it sheds." },
          { title: "Seamless runs", text: "Formed to length, with fewer joints along the roof edge." },
        ],
        image: "gutterSeamless",
      },
      {
        anchor: "repairs-downspouts",
        heading: "Gutter Repairs & Downspouts",
        body: ["Repair suitable existing systems and improve water discharge."],
        points: [
          { title: "Gutter repairs", text: "Leaks, loose sections and sagging runs." },
          { title: "Downspouts", text: "Replaced or re-routed as part of an agreed drainage scope." },
        ],
        image: "gutterDetail",
      },
      {
        anchor: "gutter-guards",
        heading: "Gutter Guards",
        body: ["Help reduce debris buildup; maintenance may still be needed."],
        points: [{ title: "Less debris in the gutters", text: "Fewer clogs from leaves and seed pods." }],
        image: "gutterGuard",
      },
      {
        anchor: "fascia",
        heading: "Fascia",
        body: ["Discuss damaged wood repairs if identified."],
        image: "fascia",
      },
    ],
    faqTitle: "Gutter Questions",
    faqs: [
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
          "We stand behind our workmanship. Qualifying installations are backed by a written workmanship warranty. Warranty duration, coverage, exclusions and any applicable manufacturer warranties are outlined in the project agreement.",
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
      title: "Interior Restoration After Roof Leaks in Chicago | Alderline Exteriors",
      description:
        "Repairs to ceilings, walls, insulation and finishes damaged by roof or exterior leaks in Chicago and nearby suburbs, once the source is resolved.",
    },
    cardSummary: "Repairs to ceilings, walls and finishes damaged by exterior water intrusion.",
    hero: {
      heading: "Restore Your Interior.",
      intro:
        "When water enters through a roof or exterior, ceilings, walls and interior finishes can be damaged. Alderline Exteriors helps restore affected areas once the source is resolved and the property is ready for repairs.",
      image: "interiorRoom",
    },
    stops: [],
    sections: [
      {
        anchor: "drywall-ceilings",
        heading: "Drywall & Ceilings",
        body: ["Restore affected drywall and ceilings as defined in the written scope."],
        points: [
          { title: "Water-damaged drywall", text: "Removed and replaced where needed." },
          { title: "Ceilings", text: "Repaired and finished ready for paint." },
        ],
        image: "interior",
      },
      {
        anchor: "painting-insulation",
        heading: "Painting & Insulation",
        body: ["Damaged insulation replacement and painting of the restored areas."],
        points: [
          { title: "Insulation", text: "Replaced in the affected areas." },
          { title: "Painting", text: "Walls and ceilings finished to match." },
        ],
        image: "painting",
      },
      {
        anchor: "flooring",
        heading: "Flooring",
        body: ["Repair or replace flooring damaged by water intrusion, as defined in the written scope."],
        points: [
          { title: "Damaged flooring", text: "Repaired or replaced to suit the room." },
          { title: "Transitions", text: "Finished cleanly where new flooring meets existing floors." },
        ],
        image: "flooring",
      },
      {
        anchor: "trim-carpentry",
        heading: "Trim & Finish Carpentry",
        body: ["Restore interior trim, baseboards and other finish carpentry for a clean, finished look."],
        points: [
          { title: "Baseboards and trim", text: "Repaired or replaced where water damaged them." },
          { title: "Door and window casings", text: "Restored to match the surrounding trim." },
        ],
        image: "trimCarpentry",
      },
      {
        anchor: "our-approach",
        heading: "Our Approach",
        body: [
          "Identify and address the source of water intrusion, assess the affected interior and confirm it is ready for reconstruction, then provide a clear scope for restoring damaged materials and finishes.",
        ],
      },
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
          "We stand behind our workmanship. Qualifying installations are backed by a written workmanship warranty. Warranty duration, coverage, exclusions and any applicable manufacturer warranties are outlined in the project agreement.",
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
