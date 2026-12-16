import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres"
import { contentSeeded } from "../migration-helpers"
import path from "node:path"

import { Services } from "@/payload/collections/content"
import { fromCms, toCms, type MediaResolver } from "@/payload/transform"

/*
 * Brief v2 (Dec 2026) copy for the existing service pages: hero heading and
 * intro on all six, and the approved FAQs on Roofing, Siding and Gutters.
 * Data only. A value is replaced only while it still equals the earlier
 * default, so edits made in /admin are kept. The hero photo is kept by
 * matching its existing media file. skipPublish: no deploy hook.
 */
type Data = Record<string, unknown>
const OLD: Record<string, { hero: Data; faqs: Data[] }> = {
 "roofing": {
  "hero": {
   "heading": "Residential & Commercial Roofing in Chicago",
   "intro": "Alderline Exteriors provides roof replacement, roof repair and flat roofing for residential and commercial properties across Chicago's north and northwest side and nearby suburbs, working with asphalt shingles, TPO, EPDM and torch-down modified bitumen."
  },
  "faqs": [
   {
    "question": "Do you provide residential and commercial roofing services?",
    "answer": "Yes. We work on residential pitched roofs, including asphalt shingle roofs on homes and two-flats, and on flat and low-slope roofs for residential and commercial properties."
   },
   {
    "question": "Do you handle roof repairs as well as full replacements?",
    "answer": "Yes. We do both, and we tell you honestly which one your roof needs. See {Roof Repair}(/roofing/roof-repair) and {Roof Replacement}(/roofing/roof-replacement) for how each works."
   },
   {
    "question": "What flat roofing systems do you install?",
    "answer": "We install TPO, EPDM and torch-down modified bitumen systems. The right one depends on the building, the existing roof, foot traffic and drainage. See {Flat Roofing}(/roofing/flat-roofing) for more."
   },
   {
    "question": "Do you offer roof painting and coating?",
    "answer": "Yes. We provide roof painting and coating services for suitable roofs. A coating is not right for every roof: it depends on the roofing material, its condition and the goal of the work, so we assess the roof and explain whether a coating makes sense before recommending one."
   },
   {
    "question": "How do I know whether I need a repair or replacement?",
    "answer": "It depends on how widespread the problems are, the age and condition of the roof, and how often it has leaked. Localized damage can often be repaired; widespread wear or repeated leaks may make replacement more practical. We inspect the roof and explain the options with photos."
   },
   {
    "question": "How can I request a roofing estimate?",
    "answer": "Use the {estimate request form}(/contact) or call (773) 453-4770. We inspect the roof, photograph what we find, and send written findings with an estimate."
   }
  ]
 },
 "roofing/roof-replacement": {
  "hero": {
   "heading": "Roof Replacement in Chicago",
   "intro": "Alderline Exteriors replaces roofs on residential and commercial properties throughout Chicago's north and northwest side and nearby suburbs, from aging shingle roofs to flat and low-slope systems. We plan each replacement around the building and put the scope in writing before work begins."
  },
  "faqs": [
   {
    "question": "How do I know whether my roof needs replacement?",
    "answer": "Widespread curling or cracked shingles, leaks that keep returning, soft or sagging decking, and storm damage across several slopes are common reasons to have a roof evaluated. An inspection shows whether the problems are spread across the roof or limited to specific areas, and we explain what we find with photos."
   },
   {
    "question": "Can my existing roof be repaired instead?",
    "answer": "Often, yes. When damage is limited to specific areas, such as flashing, a section of shingles or a roof penetration, a targeted {roof repair}(/roofing/roof-repair) may be the better choice. We explain the options and our reasoning either way."
   },
   {
    "question": "How long does a typical roof replacement take?",
    "answer": "A typical residential asphalt shingle roof replacement generally takes approximately one to three days. That is an estimate: larger or more complicated roofs, weather, and unexpected conditions found once the old roofing is removed can affect the timeline. We share an expected schedule with your estimate and keep you updated as work progresses."
   },
   {
    "question": "Do I need a permit for a roof replacement?",
    "answer": "It depends on the municipality and the scope of work. Some communities do not require a permit for a residential roof replacement, while others do, and rules differ for structural work and flat roofs. When a permit is required for our work, Alderline takes care of obtaining it. Our {service area pages}(/service-areas) note the local rules for each community."
   },
   {
    "question": "What happens if damaged roof decking is discovered?",
    "answer": "Decking can only be fully evaluated once the old roofing is removed. If we find damaged boards, we document them with photos and explain the repair before proceeding with any work outside the approved scope."
   },
   {
    "question": "Do you replace flat and low-slope roofs?",
    "answer": "Yes. Flat and low-slope roofs use different systems from shingle roofs, such as TPO, EPDM and torch-down modified bitumen. See our {Flat Roofing}(/roofing/flat-roofing) page for how we approach them."
   },
   {
    "question": "Do you provide roof replacement for commercial properties?",
    "answer": "Yes, we can discuss commercial roofing projects. Many commercial buildings have flat or low-slope roofs, which are covered on our {Flat Roofing}(/roofing/flat-roofing) page. We assess each building and recommend a system based on its condition and requirements."
   }
  ]
 },
 "roofing/roof-repair": {
  "hero": {
   "heading": "Roof Repair in Chicago. Find the Problem. Fix It Right.",
   "intro": "From damaged shingles and flashing issues to leaks in flat and low-slope roofing systems, Alderline Exteriors provides roof inspections and repair solutions for residential and commercial properties across Chicago's north and northwest side and nearby suburbs. We focus on understanding the problem, explaining the findings, and recommending appropriate repairs."
  },
  "faqs": [
   {
    "question": "How do I know if my roof needs repair?",
    "answer": "Common signs include ceiling stains or active leaks, missing or damaged shingles, loose or damaged flashing, granules collecting at downspouts, and standing water or visible damage on a flat roof. An inspection helps identify the cause."
   },
   {
    "question": "Can a leaking roof be repaired without replacement?",
    "answer": "Often, yes. Many leaks come from flashing, a penetration or a damaged area that can be repaired on its own. If the roof is worn across large areas or leaks keep returning in new places, replacement may be more practical. We explain which applies."
   },
   {
    "question": "Do you repair residential and commercial roofs?",
    "answer": "Yes. We repair asphalt shingle roofs on homes and multi-unit buildings, and flat and low-slope roofs on residential and commercial properties."
   },
   {
    "question": "Can you repair TPO, EPDM and modified bitumen roofing?",
    "answer": "Yes. We repair TPO, EPDM and torch-down modified bitumen roofs, including seam problems, membrane damage and flashing at penetrations and edges. See {Flat Roofing}(/roofing/flat-roofing) for more on these systems."
   },
   {
    "question": "What causes roof leaks around flashing and vents?",
    "answer": "Flashing can loosen, corrode or crack over time, and the seals around vents and pipes wear out with weather and age. Poorly detailed transitions are also common sources. Water can travel before it shows inside, so the leak may not be directly under the stain."
   },
   {
    "question": "How much does a roof repair cost?",
    "answer": "It depends on the damage, the roofing system, accessibility and the repair scope. After an inspection we provide a written estimate before any work begins."
   },
   {
    "question": "When is roof replacement a better option?",
    "answer": "When damage or wear is spread across much of the roof, leaks keep returning after repairs, or the decking has been affected, replacement may be more practical than continued repairs. See {Roof Replacement}(/roofing/roof-replacement)."
   }
  ]
 },
 "roofing/flat-roofing": {
  "hero": {
   "heading": "Flat Roofing for Residential & Commercial Properties in Chicago.",
   "intro": "Alderline Exteriors installs and repairs flat and low-slope roofs on residential and commercial properties throughout Chicago's north and northwest side and nearby suburbs. We install TPO, EPDM and torch-down modified bitumen systems, with drainage and flashing planned into every job."
  },
  "faqs": [
   {
    "question": "What is the difference between TPO, EPDM and torch-down modified bitumen roofing?",
    "answer": "TPO is a single-ply membrane joined with heat-welded seams, often in a reflective, light-colored configuration. EPDM is a single-ply synthetic rubber membrane that stays flexible through temperature changes. Torch-down modified bitumen uses heat-applied, asphalt-based membranes, usually installed in layers. All three are used on flat and low-slope roofs; they differ in materials, installation method and how they are detailed."
   },
   {
    "question": "Which flat roofing system is right for my property?",
    "answer": "It depends on the building's design, the existing roof, slope, drainage, foot traffic and how the roof is used. We assess the roof and explain why we recommend one system over the others for your building."
   },
   {
    "question": "Do you install commercial flat roofs?",
    "answer": "Yes. We work on flat and low-slope roofs for commercial buildings, including retail, mixed-use and small office properties, as well as residential two-flats, multi-unit buildings, garages and additions."
   },
   {
    "question": "Can flat roofing be repaired instead of replaced?",
    "answer": "Often, yes. Seam problems, flashing issues and localized membrane damage can usually be repaired. If the membrane is failing across the roof or problems keep returning, replacement may be more practical. We explain the options either way."
   },
   {
    "question": "What causes standing water on flat roofs?",
    "answer": "Common causes include low spots in the roof, sagging decking, and drains or scuppers that are blocked or set too high. Standing water can wear membranes faster, so we look for the cause before recommending a fix."
   },
   {
    "question": "How long does a flat roofing installation take?",
    "answer": "It depends on the roof's size, the system chosen, the condition of the existing roof and deck, access, and weather. We share an expected schedule with your written estimate."
   },
   {
    "question": "How much does flat roof replacement cost in Chicago?",
    "answer": "Cost depends on the roof's size, the system selected, insulation and drainage work, the condition of the deck, flashing details and access. After an assessment we provide a written estimate before any work begins."
   },
   {
    "question": "Do you offer flat roof coatings?",
    "answer": "Yes. We provide roof painting and coating services for suitable roofs. Whether a coating is appropriate depends on the existing roofing material and its condition, so we assess the roof before recommending one."
   },
   {
    "question": "What maintenance does a flat roof require?",
    "answer": "Keep drains, scuppers and gutters clear, especially in fall, and have the roof looked at periodically and after major storms. Watch for standing water, damaged membrane and loose flashing, and address small problems before they spread."
   }
  ]
 },
 "siding": {
  "hero": {
   "heading": "Siding Installation & Replacement in Chicago.",
   "intro": "Alderline Exteriors installs, replaces and repairs siding on residential and commercial properties throughout Chicago's north and northwest side and nearby suburbs, with the weather barrier, flashing and trim planned along with the finish."
  },
  "faqs": [
   {
    "question": "How do I know if my siding needs replacement?",
    "answer": "Widespread cracking, warping, loose sections, moisture staining or deterioration across several walls are common reasons to consider replacement. Damage limited to a few areas can often be repaired. An assessment shows which applies."
   },
   {
    "question": "Can damaged siding be repaired instead?",
    "answer": "Often, yes. Damaged or loose sections can usually be repaired or replaced individually. If the existing siding is no longer available, the new material may not match exactly, and we tell you before work begins."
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
  ]
 },
 "gutters": {
  "hero": {
   "heading": "Seamless Gutters & Drainage Solutions in Chicago.",
   "intro": "Alderline Exteriors installs and replaces seamless gutters and downspouts on residential and commercial properties throughout Chicago's north and northwest side and nearby suburbs, placed to move water away from the building."
  },
  "faqs": [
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
    "question": "Can gutters be replaced without replacing the roof?",
    "answer": "Yes. Gutters can usually be replaced on their own. If a roof replacement is planned soon, it can make sense to coordinate the two, because the roof edge and gutters work together. We will tell you if the fascia or roof edge needs attention first."
   },
   {
    "question": "How do downspouts help manage drainage?",
    "answer": "Downspouts carry water from the gutters to the ground. Their size, number and placement affect how quickly gutters drain, and where they discharge affects how much water collects near the building's perimeter."
   },
   {
    "question": "How much does seamless gutter installation cost in Chicago?",
    "answer": "It depends on the length of the gutter runs, the number of corners and downspouts, the building's height and access, the condition of the fascia, and the system chosen. After an assessment we provide a written estimate before any work begins."
   }
  ]
 }
}
const NEW: Record<string, { hero: Data; faqs: Data[] }> = {
 "roofing": {
  "hero": {
   "heading": "Roofing Services in Chicago & the Surrounding Suburbs",
   "intro": "From a leaking roof to a full replacement, we help property owners understand the right solution for their building. Explore shingle roof replacement, roof repairs and flat roofing below."
  },
  "faqs": [
   {
    "question": "Do I need a repair or replacement?",
    "answer": "We assess the roof before recommending a scope."
   },
   {
    "question": "Do you handle storm damage?",
    "answer": "We document visible exterior damage and discuss repairs. Your insurer determines coverage."
   },
   {
    "question": "Do you offer a warranty?",
    "answer": "We stand behind our workmanship. Qualifying installations are backed by a written workmanship warranty. Applicable manufacturer warranties and workmanship coverage are outlined in your project agreement."
   },
   {
    "question": "Do you provide residential and commercial roofing services?",
    "answer": "Yes. We work on residential pitched roofs, including asphalt shingle roofs on homes and two-flats, and on flat and low-slope roofs for residential and commercial properties."
   },
   {
    "question": "Do you handle roof repairs as well as full replacements?",
    "answer": "Yes. We do both, and we tell you honestly which one your roof needs. See {Roof Repair}(/roofing/roof-repair) and {Roof Replacement}(/roofing/roof-replacement) for how each works."
   },
   {
    "question": "What flat roofing systems do you install?",
    "answer": "We install TPO, EPDM and torch-down modified bitumen systems. The right one depends on the building, the existing roof, foot traffic and drainage. See {Flat Roofing}(/roofing/flat-roofing) for more."
   },
   {
    "question": "Do you offer roof painting and coating?",
    "answer": "Yes. We provide roof painting and coating services for suitable roofs. A coating is not right for every roof: it depends on the roofing material, its condition and the goal of the work, so we assess the roof and explain whether a coating makes sense before recommending one."
   },
   {
    "question": "How can I request a roofing estimate?",
    "answer": "Use the {estimate request form}(/contact) or call (773) 453-4770. We inspect the roof, photograph what we find, and send written findings with an estimate."
   }
  ]
 },
 "roofing/roof-replacement": {
  "hero": {
   "heading": "Roof Replacement Built to Protect Your Property",
   "intro": "Protect your property with a roof replacement planned around your needs. We offer architectural, 3-tab and designer/luxury shingles. We evaluate the existing roof and provide a written proposal covering removal, installation, flashing and cleanup as applicable."
  },
  "faqs": [
   {
    "question": "How do I know whether my roof needs replacement?",
    "answer": "Widespread curling or cracked shingles, leaks that keep returning, soft or sagging decking, and storm damage across several slopes are common reasons to have a roof evaluated. An inspection shows whether the problems are spread across the roof or limited to specific areas, and we explain what we find with photos."
   },
   {
    "question": "Can my existing roof be repaired instead?",
    "answer": "Often, yes. When damage is limited to specific areas, such as flashing, a section of shingles or a roof penetration, a targeted {roof repair}(/roofing/roof-repair) may be the better choice. We explain the options and our reasoning either way."
   },
   {
    "question": "How long does a typical roof replacement take?",
    "answer": "A typical residential asphalt shingle roof replacement generally takes approximately one to three days. That is an estimate: larger or more complicated roofs, weather, and unexpected conditions found once the old roofing is removed can affect the timeline. We share an expected schedule with your estimate and keep you updated as work progresses."
   },
   {
    "question": "Do I need a permit for a roof replacement?",
    "answer": "It depends on the municipality and the scope of work. Some communities do not require a permit for a residential roof replacement, while others do, and rules differ for structural work and flat roofs. When a permit is required for our work, Alderline takes care of obtaining it. Our {service area pages}(/service-areas) note the local rules for each community."
   },
   {
    "question": "What happens if damaged roof decking is discovered?",
    "answer": "Decking can only be fully evaluated once the old roofing is removed. If we find damaged boards, we document them with photos and explain the repair before proceeding with any work outside the approved scope."
   },
   {
    "question": "Do you replace flat and low-slope roofs?",
    "answer": "Yes. Flat and low-slope roofs use different systems from shingle roofs, such as TPO, EPDM and torch-down modified bitumen. See our {Flat Roofing}(/roofing/flat-roofing) page for how we approach them."
   },
   {
    "question": "Do you provide roof replacement for commercial properties?",
    "answer": "Yes, we can discuss commercial roofing projects. Many commercial buildings have flat or low-slope roofs, which are covered on our {Flat Roofing}(/roofing/flat-roofing) page. We assess each building and recommend a system based on its condition and requirements."
   }
  ]
 },
 "roofing/roof-repair": {
  "hero": {
   "heading": "Roof Repairs for Leaks and Exterior Damage",
   "intro": "Missing shingles, damaged flashing or interior water stains? We assess visible roof conditions and recommend targeted repairs when practical. If replacement is the better option, we explain why. Emergency roof repairs are available subject to crew availability; call (773) 453-4770 for urgent assistance."
  },
  "faqs": [
   {
    "question": "How do I know if my roof needs repair?",
    "answer": "Common signs include ceiling stains or active leaks, missing or damaged shingles, loose or damaged flashing, granules collecting at downspouts, and standing water or visible damage on a flat roof. An inspection helps identify the cause."
   },
   {
    "question": "Can a leaking roof be repaired without replacement?",
    "answer": "Often, yes. Many leaks come from flashing, a penetration or a damaged area that can be repaired on its own. If the roof is worn across large areas or leaks keep returning in new places, replacement may be more practical. We explain which applies."
   },
   {
    "question": "Do you repair residential and commercial roofs?",
    "answer": "Yes. We repair asphalt shingle roofs on homes and multi-unit buildings, and flat and low-slope roofs on residential and commercial properties."
   },
   {
    "question": "Can you repair TPO, EPDM and modified bitumen roofing?",
    "answer": "Yes. We repair TPO, EPDM and torch-down modified bitumen roofs, including seam problems, membrane damage and flashing at penetrations and edges. See {Flat Roofing}(/roofing/flat-roofing) for more on these systems."
   },
   {
    "question": "What causes roof leaks around flashing and vents?",
    "answer": "Flashing can loosen, corrode or crack over time, and the seals around vents and pipes wear out with weather and age. Poorly detailed transitions are also common sources. Water can travel before it shows inside, so the leak may not be directly under the stain."
   },
   {
    "question": "How much does a roof repair cost?",
    "answer": "It depends on the damage, the roofing system, accessibility and the repair scope. After an inspection we provide a written estimate before any work begins."
   },
   {
    "question": "When is roof replacement a better option?",
    "answer": "When damage or wear is spread across much of the roof, leaks keep returning after repairs, or the decking has been affected, replacement may be more practical than continued repairs. See {Roof Replacement}(/roofing/roof-replacement)."
   }
  ]
 },
 "roofing/flat-roofing": {
  "hero": {
   "heading": "Flat & Low-Slope Roofing",
   "intro": "Flat roofs require careful attention to drainage, seams and flashing. We offer modified bitumen (torch-down), TPO, EPDM and PVC systems, plus suitable roof coatings. We evaluate existing conditions and recommend a repair, coating or replacement suited to the property."
  },
  "faqs": [
   {
    "question": "What is the difference between TPO, EPDM and torch-down modified bitumen roofing?",
    "answer": "TPO is a single-ply membrane joined with heat-welded seams, often in a reflective, light-colored configuration. EPDM is a single-ply synthetic rubber membrane that stays flexible through temperature changes. Torch-down modified bitumen uses heat-applied, asphalt-based membranes, usually installed in layers. All three are used on flat and low-slope roofs; they differ in materials, installation method and how they are detailed."
   },
   {
    "question": "Which flat roofing system is right for my property?",
    "answer": "It depends on the building's design, the existing roof, slope, drainage, foot traffic and how the roof is used. We assess the roof and explain why we recommend one system over the others for your building."
   },
   {
    "question": "Do you install commercial flat roofs?",
    "answer": "Yes. We work on flat and low-slope roofs for commercial buildings, including retail, mixed-use and small office properties, as well as residential two-flats, multi-unit buildings, garages and additions."
   },
   {
    "question": "Can flat roofing be repaired instead of replaced?",
    "answer": "Often, yes. Seam problems, flashing issues and localized membrane damage can usually be repaired. If the membrane is failing across the roof or problems keep returning, replacement may be more practical. We explain the options either way."
   },
   {
    "question": "What causes standing water on flat roofs?",
    "answer": "Common causes include low spots in the roof, sagging decking, and drains or scuppers that are blocked or set too high. Standing water can wear membranes faster, so we look for the cause before recommending a fix."
   },
   {
    "question": "How long does a flat roofing installation take?",
    "answer": "It depends on the roof's size, the system chosen, the condition of the existing roof and deck, access, and weather. We share an expected schedule with your written estimate."
   },
   {
    "question": "How much does flat roof replacement cost in Chicago?",
    "answer": "Cost depends on the roof's size, the system selected, insulation and drainage work, the condition of the deck, flashing details and access. After an assessment we provide a written estimate before any work begins."
   },
   {
    "question": "Do you offer flat roof coatings?",
    "answer": "Yes. We provide roof painting and coating services for suitable roofs. Whether a coating is appropriate depends on the existing roofing material and its condition, so we assess the roof before recommending one."
   },
   {
    "question": "What maintenance does a flat roof require?",
    "answer": "Keep drains, scuppers and gutters clear, especially in fall, and have the roof looked at periodically and after major storms. Watch for standing water, damaged membrane and loose flashing, and address small problems before they spread."
   }
  ]
 },
 "siding": {
  "hero": {
   "heading": "Siding Installation, Replacement & Repair",
   "intro": "Refresh your exterior and protect your property with siding repair or replacement. We review the existing siding, discuss suitable materials and finishes, and outline the work in a written estimate."
  },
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
  ]
 },
 "gutters": {
  "hero": {
   "heading": "Seamless Gutters & Downspouts",
   "intro": "Protect your roofline and foundation with gutters and downspouts designed to direct rainwater away from your property. We evaluate existing drainage and recommend the right layout for your building."
  },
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
  ]
 }
}

const strip = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(strip) : v && typeof v === "object"
    ? Object.fromEntries(Object.entries(v as Data).filter(([k]) => k !== "id" && k !== "pending").map(([k, x]) => [k, strip(x)]))
    : v
const same = (a: unknown, b: unknown) => JSON.stringify(strip(a)) === JSON.stringify(strip(b))

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  if (!(await contentSeeded(payload, req))) return // fresh database: content:seed writes the current defaults
  const media: MediaResolver = async (ref) => {
    const src = typeof ref === "string" ? null : (ref as { src?: string })?.src
    if (!src) return null
    // Uploaded copies can carry a numeric suffix (rain.jpg -> rain-1.jpg)
    const base = path.basename(src)
    const ext = path.extname(base)
    const stem = base.slice(0, -ext.length)
    const found = await payload.find({ collection: "media", where: { filename: { like: stem } }, limit: 50, overrideAccess: true, req })
    const re = new RegExp(`^${stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(-\\d+)?${ext.replace(".", "\\.")}$`)
    const docs = found.docs as { id: number; filename?: string }[]
    return (docs.find((d) => d.filename === base) ?? docs.find((d) => re.test(d.filename ?? "")))?.id ?? null
  }
  for (const [p, next] of Object.entries(NEW)) {
    const res = await payload.find({ collection: "services", where: { path: { equals: p } }, limit: 1, depth: 1, overrideAccess: true, req })
    const doc = res.docs[0]
    if (!doc) continue
    const page = fromCms(Services.fields, doc as unknown as Data)
    const hero = page.hero as Data
    const patch: Data = {}
    if (hero && hero.heading === OLD[p].hero.heading && hero.intro === OLD[p].hero.intro) patch.hero = { ...hero, ...next.hero }
    if (!same(page.faqs, OLD[p].faqs) || same(next.faqs, OLD[p].faqs)) {
      // FAQs were edited in /admin (or unchanged by v2): leave them
    } else patch.faqs = next.faqs
    if (!Object.keys(patch).length) continue
    const data = await toCms(Services.fields, { ...page, ...patch }, media)
    const only = Object.fromEntries(Object.keys(patch).map((k) => [k, data[k]]))
    await payload.update({ collection: "services", id: doc.id, data: only as never, overrideAccess: true, context: { skipPublish: true }, req })
    payload.logger.info(`[services_v2_copy] ${p}: ${Object.keys(patch).join(", ")}`)
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Copy changes are not reverted automatically; restore earlier wording in /admin if needed.
}
