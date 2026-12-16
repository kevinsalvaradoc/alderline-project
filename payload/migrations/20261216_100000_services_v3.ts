import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres"
import path from "node:path"

import { contentSeeded } from "../migration-helpers"
import { Services } from "@/payload/collections/content"
import { SiteSettings } from "@/payload/globals"
import { collectionSources, globalSources } from "@/payload/registry"
import { fromCms, toCms, type MediaResolver } from "@/payload/transform"
import { imagesDefaults } from "@/lib/content/images"
import { servicePagesDefaults } from "@/lib/content/services"

/*
 * Brief v3 (10 Dec 2026), data only:
 * 1. Siding, Gutters and Interior Restoration become one-page layouts (anchored
 *    sections, brief copy). Each field is replaced only while it still equals
 *    the previous default; blocks the v3 page no longer uses are cleared only
 *    while untouched. Edits made in /admin are kept.
 * 2. Core service summaries (menus, town pages): replaced only while untouched.
 * 3. Leadership is named only "Kevin A." and "Jeffry V." in every collection,
 *    global and photo description.
 * skipPublish: never triggers the Vercel deploy hook.
 */
type Data = Record<string, unknown>
const OLD_PAGES: Record<string, Data> = {
 "siding": {
  "seo": {
   "title": "Siding Installation & Replacement in Chicago | Alderline",
   "description": "Residential and commercial siding installation, replacement, and repair in Chicago. Explore siding options and request an estimate from Alderline Exteriors."
  },
  "hero": {
   "heading": "Siding Installation, Replacement & Repair",
   "intro": "Refresh your exterior and protect your property with siding repair or replacement. We review the existing siding, discuss suitable materials and finishes, and outline the work in a written estimate.",
   "image": "siding"
  },
  "stops": [
   "Installation",
   "Replacement",
   "Repair",
   "Weather barrier",
   "Trim"
  ],
  "sections": [
   {
    "heading": "Siding services",
    "body": [
     "Installation, replacement and repair, planned around the wall behind the siding as much as the finish in front of it."
    ],
    "points": [
     {
      "title": "Siding Installation",
      "text": "New siding, from material selection through the weather barrier, fastening and trim."
     },
     {
      "title": "Siding Replacement",
      "text": "Replacement solutions for aging, damaged, or deteriorating siding, with consideration for existing wall conditions and the property's architectural style."
     },
     {
      "title": "Siding Repair",
      "text": "Targeted siding repairs for damaged or loose sections, weather-related concerns, and other exterior issues where repairs are appropriate."
     }
    ]
   },
   {
    "heading": "When Is It Time to Repair or Replace Your Siding?",
    "body": [
     "Not every siding problem calls for full replacement. Damage limited to a few areas can often be repaired; widespread wear usually makes replacement the more practical choice. We explain which approach fits and why."
    ],
    "points": [
     {
      "title": "Cracked or Damaged Panels",
      "text": "Cracks, breaks, and impact damage may expose underlying materials to moisture."
     },
     {
      "title": "Warping or Loose Siding",
      "text": "Warped, buckled, or loose siding may indicate installation issues, material deterioration, or other conditions requiring evaluation."
     },
     {
      "title": "Moisture Concerns",
      "text": "Staining, deterioration, or water intrusion near siding and openings may require inspection of the surrounding wall assembly."
     },
     {
      "title": "Aging or Widespread Deterioration",
      "text": "When siding has extensive damage or wear, replacement may become more practical than repeated repairs."
     }
    ]
   },
   {
    "heading": "One Exterior. Connected Systems.",
    "body": [
     "Roofing, siding, and gutters each serve an important purpose, but their connections matter just as much. Roof-to-wall flashing, siding transitions, gutters, and drainage details all contribute to how a building manages water. Our approach considers these connections instead of treating every exterior component in isolation.",
     "See how we approach {roofing}(/roofing) and {gutters}(/gutters)."
    ],
    "image": "roofReplacement"
   }
  ],
  "options": {
   "eyebrow": "Siding materials",
   "heading": "Siding options for your property.",
   "intro": "We install vinyl, fiber cement, wood and metal siding, and stone and brick veneer. The right material depends on the building, its architectural style, budget and how much upkeep you want, and we review the options with you before the estimate.",
   "items": [
    {
     "title": "Vinyl Siding",
     "text": "Vinyl siding offers a range of colors and profiles with relatively low routine maintenance requirements. Proper installation, flashing, and wall preparation remain important for long-term performance.",
     "image": "sidingVinyl"
    },
    {
     "title": "Fiber Cement Siding",
     "text": "Fiber cement siding provides a durable exterior cladding option with a refined architectural appearance. Proper fastening, clearances, flashing, and finishing details are essential.",
     "image": "sidingFiberCement"
    },
    {
     "title": "Wood Siding",
     "text": "Wood siding offers a natural, traditional appearance and can be painted or stained. Proper finishing, clearances and periodic maintenance help it perform well over time.",
     "image": "sidingWood"
    },
    {
     "title": "Metal Siding",
     "text": "Metal siding panels give residential and commercial exteriors a clean, contemporary look. Correct fastening, trim and flashing details are essential.",
     "image": "sidingMetal"
    },
    {
     "title": "Stone & Brick Veneer",
     "text": "Stone and brick veneer add texture and a substantial appearance to facades and accent walls. Moisture management behind the veneer, flashing and drainage details are essential.",
     "image": "sidingStone"
    }
   ]
  },
  "materials": {
   "eyebrow": "Moisture protection",
   "heading": "What Goes Behind the Siding Matters.",
   "intro": "An exterior wall depends on how the siding, weather-resistant barrier, flashing, drainage and trim work together. We plan the layers behind the finished surface, not just what you see from the street.",
   "items": [
    {
     "title": "Weather-Resistant Barriers",
     "text": "Appropriate weather-resistant barriers help manage water that gets behind the exterior cladding and protect the underlying wall assembly."
    },
    {
     "title": "Window & Door Flashing",
     "text": "Proper flashing around windows, doors, and other openings helps direct water away from vulnerable areas."
    },
    {
     "title": "Trim & Transitions",
     "text": "Detailing at corners, rooflines, windows and material transitions affects both the finished look and how water leaves the wall."
    },
    {
     "title": "Proper Installation",
     "text": "Correct fastening, spacing, clearances, and installation methods help siding systems perform as intended."
    }
   ]
  },
  "applications": {
   "residential": [
    "Single-family homes",
    "Two-flats and multi-unit buildings",
    "Residential additions",
    "Exterior renovations"
   ],
   "commercial": [
    "Small commercial buildings",
    "Mixed-use properties",
    "Office and retail exteriors",
    "Other suitable commercial siding projects"
   ]
  },
  "benefits": [
   {
    "title": "Exterior Protection",
    "text": "Properly detailed siding systems help protect the underlying wall assembly from weather exposure."
   },
   {
    "title": "Architectural Appearance",
    "text": "Siding materials, profiles, colors, and trim details can significantly influence a property's finished appearance."
   },
   {
    "title": "Long-Term Performance",
    "text": "Appropriate materials and installation methods help siding perform as intended throughout its service life."
   }
  ],
  "process": [
   {
    "title": "Initial Consultation",
    "text": "We discuss your property, siding concerns, project goals, and preferred appearance."
   },
   {
    "title": "Exterior Assessment",
    "text": "We evaluate accessible siding conditions, existing materials, openings, and other details relevant to the proposed work."
   },
   {
    "title": "Material Selection & Estimate",
    "text": "We discuss appropriate siding options and provide a written estimate outlining the proposed work."
   },
   {
    "title": "Planning & Preparation",
    "text": "We coordinate materials, scheduling, site preparation, and any necessary removal of existing siding."
   },
   {
    "title": "Siding Installation",
    "text": "We install the approved siding system, including the weather barrier, flashing, fastening and trim."
   },
   {
    "title": "Cleanup & Final Walkthrough",
    "text": "We clean the work area and review the completed installation with you."
   }
  ],
  "difference": [
   {
    "title": "Wall Conditions Checked First",
    "text": "We consider visible wall conditions and existing exterior details when planning siding work."
   },
   {
    "title": "Moisture Management",
    "text": "We plan the weather barrier, flashing and transitions around openings along with the siding."
   },
   {
    "title": "Clean Architectural Details",
    "text": "Straight trim lines, clean corners and consistent alignment across the finished wall."
   },
   {
    "title": "Clear Recommendations",
    "text": "We explain proposed materials, project scope, and relevant findings before work begins."
   }
  ],
  "faqTitle": "Common Siding Questions",
  "faqs": [
   {
    "question": "Can damaged siding be repaired?",
    "answer": "It depends on the damage, underlying conditions and matching material availability."
   },
   {
    "question": "Can you help me choose colors?",
    "answer": "We discuss available materials and finishes during the estimate."
   },
   {
    "question": "How do I know if my siding needs replacement?",
    "answer": "Widespread cracking, warping, loose sections, moisture staining or deterioration across several walls are common reasons to consider replacement. Damage limited to a few areas can often be repaired. An assessment shows which applies."
   },
   {
    "question": "What siding materials does Alderline install?",
    "answer": "We install vinyl, fiber cement, wood and metal siding, as well as stone and brick veneer. The right choice depends on the building, its style, budget and maintenance preferences, and we review the options with you during the estimate."
   },
   {
    "question": "Do you provide siding services for commercial buildings?",
    "answer": "Yes, for suitable projects such as small commercial buildings, mixed-use properties, and office and retail exteriors. We assess each building before recommending a siding system."
   },
   {
    "question": "How does siding help protect against moisture?",
    "answer": "Siding sheds most water, but the layers behind it do just as much work: a weather-resistant barrier, flashing at windows, doors and other openings, and trim details that direct water away from the wall. Together they help manage moisture that gets past the surface."
   },
   {
    "question": "How long does a siding replacement typically take?",
    "answer": "It depends on the size of the building, the material chosen, the condition of the walls once the old siding comes off, access and the overall scope. We share an expected schedule with your written estimate."
   },
   {
    "question": "Can siding be replaced without replacing the roof or gutters?",
    "answer": "Yes. Siding can be replaced on its own. Where siding meets the roof and gutters, we check the flashing and transitions so the new siding works with what is already there."
   },
   {
    "question": "How much does siding replacement cost in Chicago?",
    "answer": "Cost depends on the material, the size of the building, existing wall conditions, accessibility and the scope of work. After an assessment we provide a written estimate before any work begins."
   }
  ],
  "cta": {
   "title": "Let’s Improve Your Exterior.",
   "text": "Whether you're replacing aging siding, planning an exterior renovation, or addressing damaged siding, Alderline Exteriors can help you understand your options and take the next step with confidence."
  }
 },
 "gutters": {
  "seo": {
   "title": "Seamless Gutters & Gutter Installation Chicago | Alderline",
   "description": "Seamless gutter installation and replacement in Chicago for residential and commercial properties, plus downspouts and drainage, from Alderline Exteriors."
  },
  "hero": {
   "heading": "Seamless Gutters & Downspouts",
   "intro": "Protect your roofline and foundation with gutters and downspouts designed to direct rainwater away from your property. We evaluate existing drainage and recommend the right layout for your building.",
   "image": "gutters"
  },
  "stops": [
   "Seamless aluminum",
   "5\" & 6\" gutters",
   "Downspouts",
   "Guards",
   "Repairs"
  ],
  "sections": [
   {
    "heading": "Gutter services",
    "body": [
     "Installation, replacement and repair of gutter systems and downspouts, planned around how water leaves the roof and where it goes next."
    ],
    "points": [
     {
      "title": "Seamless Gutter Installation",
      "text": "Seamless gutter systems designed and installed to collect roof runoff and direct water toward properly positioned downspouts."
     },
     {
      "title": "Gutter Replacement",
      "text": "Replacement of damaged, leaking or poorly draining gutters, including a check of the existing sizing and downspout layout."
     },
     {
      "title": "Downspouts & Drainage",
      "text": "Downspout installation and drainage planning to help manage roof runoff and direct water toward appropriate discharge locations."
     },
     {
      "title": "Gutter Repairs",
      "text": "Evaluation and repair of damaged or poorly functioning gutter components where practical and appropriate."
     }
    ]
   },
   {
    "heading": "Water Management Starts at the Roofline.",
    "body": [
     "Roofing, siding, gutters, and downspouts all play a role in managing rainwater. When water isn't collected or directed appropriately, it can contribute to staining, deterioration, erosion, and moisture concerns around a building. A properly planned gutter system helps manage runoff and protect vulnerable exterior areas."
    ],
    "points": [
     {
      "title": "Roof-Edge Protection",
      "text": "Gutters work with roof-edge flashing and fascia details to collect and direct roof runoff."
     },
     {
      "title": "Siding & Exterior Walls",
      "text": "Properly functioning gutters help reduce uncontrolled water runoff along siding and exterior wall surfaces."
     },
     {
      "title": "Foundation & Ground-Level Drainage",
      "text": "Downspout placement and appropriate discharge arrangements help manage water near the building's perimeter."
     },
     {
      "title": "Long-Term Exterior Maintenance",
      "text": "Regular inspection and maintenance help identify clogs, leaks, loose connections, and other gutter concerns."
     }
    ]
   },
   {
    "heading": "Signs Your Gutter System May Need Attention.",
    "body": [
     "Not every gutter problem calls for a full replacement. Many issues can be repaired once the cause is clear, and we explain which approach makes sense and why."
    ],
    "points": [
     {
      "title": "Overflowing Gutters",
      "text": "Overflow during rainfall may indicate debris accumulation, drainage restrictions, insufficient capacity, or other system issues."
     },
     {
      "title": "Sagging or Loose Gutters",
      "text": "Loose fasteners, damaged fascia, or improper support can affect gutter alignment and performance."
     },
     {
      "title": "Leaking Joints or Corners",
      "text": "Seams, miters, end caps, and outlets may develop leaks that require evaluation or repair."
     },
     {
      "title": "Water Pooling Near the Building",
      "text": "Improper downspout discharge or surrounding drainage conditions may allow water to accumulate near the building."
     },
     {
      "title": "Damaged or Deteriorating Gutters",
      "text": "Visible corrosion, cracks, separation, or physical damage may indicate that repair or replacement should be considered."
     }
    ]
   },
   {
    "heading": "One Exterior. Connected Systems.",
    "body": [
     "A gutter system doesn't operate independently from the rest of a building. Roof edges, fascia, siding transitions, downspouts, and drainage details all influence how water moves around the exterior. Because Alderline works with roofing, siding, and gutters, we understand the importance of considering how these systems connect."
    ],
    "image": "roofReplacement"
   }
  ],
  "materials": {
   "heading": "Seamless Gutters, Sized to the Roof.",
   "intro": "Gutter sizing, slope, downspout placement, fastening and roof-edge details all affect how water moves away from the building. We plan the complete drainage path, from the roof edge to the downspout outlet.",
   "items": [
    {
     "title": "Seamless Gutter Construction",
     "text": "Seamless gutters are formed in continuous sections to reduce the number of joints along a gutter run. Corners, end caps, outlets, and other connections still require proper installation and sealing."
    },
    {
     "title": "Proper Sizing",
     "text": "Gutter dimensions and downspout capacity should be considered in relation to roof area, drainage requirements, and the building's design."
    },
    {
     "title": "Correct Slope",
     "text": "Gutters require appropriate positioning and slope to help move collected water toward the downspouts."
    },
    {
     "title": "Secure Installation",
     "text": "Proper attachment, support, and roof-edge coordination are important for a gutter system's performance."
    }
   ]
  },
  "options": {
   "eyebrow": "Gutter sizes & materials",
   "heading": "Seamless aluminum gutters, sized for the roof.",
   "intro": "We install seamless aluminum gutters in 5-inch and 6-inch sizes. The right size depends on roof area, drainage requirements and property conditions, and we recommend a configuration after assessing the building.",
   "items": [
    {
     "title": "5-inch & 6-inch seamless gutters",
     "text": "Formed from aluminum in continuous runs. 5-inch gutters suit many homes; 6-inch gutters carry more water for larger or steeper roofs and runs that collect heavy runoff.",
     "image": "gutterHome",
     "points": [
      "Seamless aluminum construction",
      "Colors chosen to suit the trim and roofline",
      "Sized to the roof area and drainage needs"
     ]
    },
    {
     "title": "Downspouts, guards & repairs",
     "text": "Standard and larger-capacity downspouts placed to move water away from the building, gutter guards where they make sense, and repairs to existing systems where practical.",
     "image": "gutterDetail",
     "points": [
      "Standard and larger-capacity downspouts",
      "Gutter guards, with honest advice on whether they suit your property",
      "Repairs to leaking joints, sagging runs and loose sections",
      "Commercial gutter systems on suitable projects"
     ]
    }
   ]
  },
  "applications": {
   "residential": [
    "Single-family homes",
    "Two-flats and multi-unit residential buildings",
    "Residential additions",
    "Exterior renovations"
   ],
   "commercial": [
    "Small commercial buildings",
    "Retail and mixed-use properties",
    "Office buildings",
    "Other suitable commercial exterior projects"
   ],
   "note": "Commercial buildings may need different drainage capacities, gutter configurations, or roof-drainage arrangements. We assess each building rather than assuming a standard residential system suits every commercial roof."
  },
  "process": [
   {
    "title": "Initial Consultation",
    "text": "We discuss your property, existing gutter concerns, and the work you're considering."
   },
   {
    "title": "Exterior Assessment",
    "text": "We evaluate accessible gutter conditions, roof edges, drainage paths, and relevant property details."
   },
   {
    "title": "Gutter System Recommendations",
    "text": "We discuss appropriate gutter configurations, sizing, downspout locations, and available material options."
   },
   {
    "title": "Written Estimate & Planning",
    "text": "We provide a written estimate and coordinate materials, scheduling, and installation details."
   },
   {
    "title": "Gutter Installation",
    "text": "We install the approved gutter system, including outlets, downspouts and fasteners."
   },
   {
    "title": "Cleanup & Final Review",
    "text": "We clean the work area and review the completed installation and relevant drainage considerations."
   }
  ],
  "difference": [
   {
    "title": "Complete Drainage Planning",
    "text": "We consider roof runoff, gutter configuration, and downspout placement when discussing the proposed system."
   },
   {
    "title": "Roof-Edge Detailing",
    "text": "We look at gutter attachment, fascia condition, the roof edge and nearby exterior components."
   },
   {
    "title": "Clean Installation",
    "text": "We focus on straight lines, appropriate slope, secure fastening, and a neat finished appearance."
   },
   {
    "title": "Clear Recommendations",
    "text": "We explain the proposed materials, system configuration, and scope of work before installation begins."
   }
  ],
  "faqTitle": "Common Gutter Questions",
  "faqs": [
   {
    "question": "Can gutters be replaced without replacing the roof?",
    "answer": "Often, yes; we assess the roof edge and fascia first."
   },
   {
    "question": "Do you replace downspouts?",
    "answer": "Yes, as part of an agreed drainage scope."
   },
   {
    "question": "What are seamless gutters?",
    "answer": "Seamless gutters are formed in continuous lengths, so a run has no seams along its length. Joints remain only at corners, end caps, outlets and downspout connections, and those still need to be installed and sealed properly."
   },
   {
    "question": "How do I know if my gutters need replacement?",
    "answer": "Signs include overflow that cleaning does not fix, sagging or loose sections, leaks at seams or corners, corrosion, cracks, or water pooling near the building. Some of these can be repaired. Replacement usually makes sense when problems run along much of the system or it no longer drains the roof properly."
   },
   {
    "question": "Are 5-inch or 6-inch gutters better for my property?",
    "answer": "We install both, and neither is right for every property. 5-inch gutters are common on many homes, while 6-inch gutters carry more water, which can suit larger or steeper roofs or runs that collect a lot of runoff. The right system depends on roof area, runoff, drainage requirements and property conditions, together with downspout size and placement. We recommend a configuration after assessing the building."
   },
   {
    "question": "Do you install gutters on commercial properties?",
    "answer": "Yes, on suitable commercial exterior projects such as small commercial buildings, retail and mixed-use properties, and office buildings. Commercial roofs can need different drainage capacities, gutter configurations or roof-drainage arrangements, so we assess the building before recommending a system."
   },
   {
    "question": "What causes gutters to overflow?",
    "answer": "Common causes include debris buildup, clogged outlets or downspouts, gutters that are undersized for the roof area, too few downspouts, or gutters that have lost their slope. Finding the cause comes before choosing a fix."
   },
   {
    "question": "Do you install gutter guards?",
    "answer": "Yes. Guards can reduce how often gutters need cleaning, especially under mature trees, but they are not maintenance-free. We explain whether they make sense for your property and let you decide."
   },
   {
    "question": "How do downspouts help manage drainage?",
    "answer": "Downspouts carry water from the gutters to the ground. Their size, number and placement affect how quickly gutters drain, and where they discharge affects how much water collects near the building's perimeter."
   },
   {
    "question": "How much does seamless gutter installation cost in Chicago?",
    "answer": "It depends on the length of the gutter runs, the number of corners and downspouts, the building's height and access, the condition of the fascia, and the system chosen. After an assessment we provide a written estimate before any work begins."
   }
  ],
  "cta": {
   "title": "Let’s Improve Your Drainage.",
   "text": "Whether you're replacing aging gutters, planning a new seamless gutter installation, or addressing drainage concerns, Alderline Exteriors can help you understand your options and plan the next steps."
  }
 },
 "interior-restoration": {
  "seo": {
   "title": "Interior Restoration After Roof Leaks in Chicago | Alderline Exteriors",
   "description": "Repairs to ceilings, walls, insulation and finishes damaged by roof or exterior leaks in Chicago and nearby suburbs, once the source is resolved."
  },
  "cardSummary": "Repairs to ceilings, walls and finishes damaged by exterior water intrusion.",
  "hero": {
   "heading": "Interior Restoration After Roof Leaks",
   "intro": "When water enters through a roof or exterior, ceilings, walls and interior finishes can be damaged. Alderline Exteriors helps restore affected areas once the source is resolved and the property is ready for repairs.",
   "image": "roofRepair"
  },
  "stops": [
   "Drywall & ceilings",
   "Insulation",
   "Painting",
   "Flooring & trim"
  ],
  "sections": [
   {
    "heading": "Service scope",
    "body": [
     "Drywall and ceilings; damaged insulation replacement; painting, flooring, trim and finish carpentry. We restore affected finishes and materials as defined in the written scope."
    ]
   },
   {
    "heading": "Our approach",
    "body": [
     "Identify and address the source of water intrusion, assess the affected interior and confirm it is ready for reconstruction, then provide a clear scope for restoring damaged materials and finishes."
    ]
   }
  ],
  "benefits": [
   {
    "title": "Source first",
    "text": "The leak is identified and addressed before any interior work begins."
   },
   {
    "title": "A written scope",
    "text": "You know which materials and finishes will be restored before work starts."
   },
   {
    "title": "One contact",
    "text": "The same local team handles the exterior repair and the interior restoration."
   }
  ],
  "faqs": [
   {
    "question": "Do you fix the leak before repairing the interior?",
    "answer": "Yes. We identify and address the source of water intrusion first, and confirm the area is ready for reconstruction before interior repairs begin."
   },
   {
    "question": "Do you offer water extraction or mold remediation?",
    "answer": "No. We focus on repair and reconstruction after water intrusion. Emergency water extraction, mold remediation and hazardous materials are handled by specialists."
   }
  ],
  "cta": {
   "title": "Have interior damage from a roof leak?",
   "text": "Tell us what happened and we can discuss the next steps."
  }
 }
}
const SUM_OLD: Record<string, string> = {
 "roofing": "Residential and commercial roof installation, replacement, and repair, including asphalt shingles, TPO, EPDM, torch-down modified bitumen, and roof coatings.",
 "siding": "Siding installation, replacement and repair in vinyl, fiber cement, wood, metal, and stone and brick veneer.",
 "gutters": "Seamless gutters, downspouts, and drainage solutions designed to manage water and help protect your property's exterior."
}
const NAMES: [string, string][] = [["Kevin Alvarado", "Kevin A."], ["Jeffry Ventura", "Jeffry V."]]

/** A photo compares by file name: a slot name ("siding") and the uploaded copy ("…-1.jpg") are the same photo */
const photoName = (v: unknown): unknown => {
  const src = typeof v === "string" ? imagesDefaults[v as keyof typeof imagesDefaults]?.src ?? v : (v as { src?: string } | null)?.src
  return typeof src === "string" ? path.basename(src.split("?")[0]).replace(/-\d+(\.\w+)$/, "$1") : v
}
const strip = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(strip) : v && typeof v === "object"
    ? Object.fromEntries(Object.entries(v as Data).filter(([k, x]) => k !== "id" && x !== null && x !== undefined && x !== "" && x !== false && !(Array.isArray(x) && x.length === 0)).map(([k, x]) => [k, k === "image" ? photoName(x) : strip(x)]))
    : v
const same = (a: unknown, b: unknown) => JSON.stringify(strip(a)) === JSON.stringify(strip(b))
const empty = (v: unknown) => v === null || v === undefined || v === "" || (Array.isArray(v) && v.length === 0)

/** Replace an untouched old default, fill a new empty field, keep anything else */
function merge(cur: unknown, old: unknown, next: unknown): unknown {
  if (old === undefined) return empty(cur) ? next : cur
  if (next && typeof next === "object" && !Array.isArray(next) && old && typeof old === "object" && !Array.isArray(old)) {
    const c = (cur ?? {}) as Data
    const out: Data = { ...c }
    for (const [k, v] of Object.entries(next as Data)) {
      const o = (old as Data)[k]
      out[k] = k === "image" ? (o !== undefined && photoName(c[k]) === photoName(o) ? v : c[k] ?? v) : merge(c[k], o, v)
    }
    return out
  }
  return same(cur, old) ? next : cur
}

const rename = (v: unknown): unknown => {
  if (typeof v === "string") return NAMES.reduce((s, [a, b]) => s.split(a).join(b), v)
  if (Array.isArray(v)) return v.map(rename)
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v as Data).map(([k, x]) => [k, rename(x)]))
  return v
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  if (!(await contentSeeded(payload, req))) return // fresh database: content:seed writes the current defaults
  const ctx = { skipPublish: true }
  // Photo slot names and existing photos resolve to media by filename (uploaded copies may carry "-1")
  const media: MediaResolver = async (ref) => {
    const src = typeof ref === "string" ? imagesDefaults[ref as keyof typeof imagesDefaults]?.src : (ref as { src?: string } | null)?.src
    if (!src) return null
    const base = path.basename(src.split("?")[0])
    const ext = path.extname(base)
    const stem = base.slice(0, -ext.length).replace(/-\d+$/, "")
    const found = await payload.find({ collection: "media", where: { filename: { like: stem } }, limit: 50, overrideAccess: true, req })
    const docs = found.docs as { id: number; filename?: string }[]
    const re = new RegExp(`^${stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(-\\d+)?${ext.replace(".", "\\.")}$`)
    const hit = docs.find((d) => d.filename === base) ?? docs.find((d) => re.test(d.filename ?? ""))
    if (hit) return hit.id
    // A photo slot the live library never received (e.g. "interior"): upload it from public/
    const slot = typeof ref === "string" ? imagesDefaults[ref as keyof typeof imagesDefaults] : null
    if (!slot?.src.startsWith("/images/")) return null
    const file = path.join(process.cwd(), "public", slot.src)
    try {
      const created = await payload.create({ collection: "media", data: { alt: slot.alt } as never, filePath: file, overrideAccess: true, context: ctx, req })
      payload.logger.info(`[services_v3] uploaded ${base}`)
      return created.id
    } catch (e) {
      payload.logger.warn(`[services_v3] could not upload ${base}: ${String(e)}`)
      return null
    }
  }


  /* 1. Service pages */
  for (const [pagePath, OLD] of Object.entries(OLD_PAGES)) {
    const NEW = servicePagesDefaults.find((p) => p.path === pagePath) as unknown as Data
    const { docs } = await payload.find({ collection: "services", where: { path: { equals: pagePath } }, depth: 1, limit: 1, overrideAccess: true, req })
    if (!docs[0] || !NEW) continue
    const page = fromCms(Services.fields, docs[0] as unknown as Data)
    const patch: Data = {}
    const cleared: string[] = []
    for (const k of new Set([...Object.keys(OLD), ...Object.keys(NEW)])) {
      if (k === "path" || k === "serviceId" || k === "name") continue
      if (NEW[k] === undefined) {
        if (!empty(page[k]) && same(page[k], OLD[k])) cleared.push(k)
        continue
      }
      const merged = merge(page[k], OLD[k], NEW[k])
      if (!same(merged, page[k])) patch[k] = merged
    }
    if (!Object.keys(patch).length && !cleared.length) continue
    const data = await toCms(Services.fields, { ...page, ...patch }, media)
    const only: Data = Object.fromEntries(Object.keys(patch).map((k) => [k, data[k]]))
    for (const k of cleared) {
      const raw = (docs[0] as unknown as Data)[k]
      only[k] = Array.isArray(raw) ? [] : Object.fromEntries(Object.entries((raw ?? {}) as Data).filter(([kk]) => kk !== "id").map(([kk, vv]) => [kk, Array.isArray(vv) ? [] : null]))
    }
    await payload.update({ collection: "services", id: docs[0].id, data: only as never, overrideAccess: true, context: ctx, req })
    payload.logger.info(`[services_v3] ${pagePath}: ${Object.keys(patch).join(", ")}${cleared.length ? `; cleared ${cleared.join(", ")}` : ""}`)
  }

  /* 2. Core service summaries */
  const settingsDoc = await payload.findGlobal({ slug: "site-settings", depth: 0, overrideAccess: true, req })
  const settings = fromCms(SiteSettings.fields, settingsDoc as unknown as Data)
  const core = (settings.coreServices ?? []) as { id: string; summary: string }[]
  const defaults = (await import("@/lib/content/site")).siteDefaults.coreServices
  let changed = false
  const nextCore = core.map((c) => {
    const def = defaults.find((x) => x.id === c.id)
    if (def && SUM_OLD[c.id] && c.summary === SUM_OLD[c.id] && def.summary !== c.summary) { changed = true; return { ...c, summary: def.summary } }
    return c
  })
  if (changed) {
    const data = await toCms(SiteSettings.fields, { ...settings, coreServices: nextCore }, async () => null)
    await payload.updateGlobal({ slug: "site-settings", data: { coreServices: data.coreServices } as never, overrideAccess: true, context: ctx, req })
    payload.logger.info("[services_v3] site-settings: core service summaries")
  }

  /* 3. Leadership names */
  for (const { slug } of [...collectionSources, { slug: "media" as const }]) {
    const { docs } = await payload.find({ collection: slug, depth: 0, limit: 500, pagination: false, overrideAccess: true, req })
    for (const doc of docs as unknown as Data[]) {
      const patch: Data = {}
      for (const [k, v] of Object.entries(doc)) {
        if (["id", "createdAt", "updatedAt", "url", "filename", "thumbnailURL", "sizes"].includes(k)) continue
        const next = rename(v)
        if (JSON.stringify(next) !== JSON.stringify(v)) patch[k] = next
      }
      if (Object.keys(patch).length) {
        await payload.update({ collection: slug, id: doc.id as number, data: patch as never, depth: 0, overrideAccess: true, context: ctx, req })
        payload.logger.info(`[services_v3] names: ${slug} ${String(doc.slug ?? doc.path ?? doc.filename ?? doc.id)} (${Object.keys(patch).join(", ")})`)
      }
    }
  }
  for (const { slug } of globalSources) {
    const doc = (await payload.findGlobal({ slug, depth: 0, overrideAccess: true, req })) as unknown as Data
    const patch: Data = {}
    for (const [k, v] of Object.entries(doc)) {
      if (k === "id" || k === "createdAt" || k === "updatedAt" || k === "globalType") continue
      const next = rename(v)
      if (JSON.stringify(next) !== JSON.stringify(v)) patch[k] = next
    }
    if (Object.keys(patch).length) {
      await payload.updateGlobal({ slug, data: patch as never, depth: 0, overrideAccess: true, context: ctx, req })
      payload.logger.info(`[services_v3] names: ${slug} (${Object.keys(patch).join(", ")})`)
    }
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content changes are not reverted automatically (restore the pre-deploy backup if needed).
}
