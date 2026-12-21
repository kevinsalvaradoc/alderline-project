import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres"

import { contentSeeded } from "../migration-helpers"
import { collectionSources, globalSources } from "@/payload/registry"

/*
 * Kevin's revisions of 20 Dec 2026, data only (no schema change):
 * 1. Wording: each old default text (a whole field, matched exactly) becomes
 *    the new text, in every collection and global except customer reviews.
 *    Anything rewritten in /admin no longer matches and is left alone.
 * 2. Lists, replaced only while they still hold the old defaults:
 *    home Alderline Difference points (3 to 4), home and Contact FAQs (the
 *    commercial and Spanish answers are added), Contact "What happens next",
 *    the trust bar, the How It Works steps, the About team roles, the footer
 *    social links and the Google reviews link (only while empty).
 * 3. Service pages: the roofing price FAQ and the three gutter FAQs are added
 *    when missing; Interior Restoration's "Our Approach" section becomes the
 *    three-step "Our Restoration Process." while untouched.
 * 4. QA consistency pass: town permit text uses the standard permit sentence,
 *    town titles follow "… in {Town}, IL | Alderline", storm wording leaves
 *    the town descriptions, Oxford commas and curly apostrophes go, and the
 *    roofing and gutter ad pages show enough FAQs to include the warranty.
 * skipPublish: never triggers the Vercel deploy hook.
 */
type Data = Record<string, unknown>
const MAP = new Map<string, string>([
 [
  "We stand behind our workmanship. Qualifying installations are backed by a written workmanship warranty. Warranty duration, coverage, exclusions and any applicable manufacturer warranties are outlined in the project agreement.",
  "Qualifying installations are backed by a written workmanship warranty. Warranty duration, coverage, exclusions and applicable manufacturer warranties are outlined in your project agreement."
 ],
 [
  "We accept cash, checks, Zelle, credit cards and ACH bank transfers. Any applicable payment fees are disclosed before payment.",
  "We accept cash, checks, Zelle, credit cards and ACH payments. Any applicable payment fees are disclosed before payment."
 ],
 [
  "Yes. Along with homes and multi-unit residential buildings, we work on small commercial buildings, retail and office properties, mixed-use buildings and suitable commercial flat roofing projects.",
  "Yes. We provide exterior services for residential and commercial properties, subject to project requirements and availability."
 ],
 [
  "Roofing, siding and gutter repairs and replacements for Chicago-area homes and businesses. Clear estimates, dependable communication and attention to the details that protect your property.",
  "Protect your property and improve its appearance with quality roofing, siding and gutter solutions. Honest recommendations, clear estimates and dependable workmanship from start to finish."
 ],
 [
  "See what our customers have to say about their experience working with Alderline Exteriors.",
  "Real experiences from customers who have trusted Alderline Exteriors with their properties."
 ],
 [
  "Our installation crews include skilled tradespeople with over 20 years of hands-on industry experience. We bring experienced craftsmanship, attention to detail and clear communication to each project.",
  "We believe hiring a contractor should be straightforward. From your first estimate to the final walkthrough, we focus on doing the job right and keeping you informed."
 ],
 [
  "Professional roofing solutions for residential and commercial properties throughout Chicago and the surrounding suburbs. From a leaking roof to a full replacement, we help you choose the right solution.",
  "Residential and commercial roofing solutions designed to protect your property. From targeted repairs to complete roof replacements, we provide experienced workmanship, quality materials and clear recommendations tailored to your building."
 ],
 [
  "Protect your property with a roof replacement planned around your needs. We offer architectural, 3-tab and designer/luxury shingles. We evaluate the existing roof and provide a written proposal covering removal, installation, flashing and cleanup as applicable.",
  "Protect your property with quality asphalt shingle roofing. We offer architectural, three-tab and designer shingles, with solutions tailored to your home's appearance, performance needs and budget."
 ],
 [
  "Flat roofs require careful attention to drainage, seams and flashing. We offer modified bitumen (torch-down), TPO, EPDM and PVC systems, plus suitable roof coatings. We evaluate existing conditions and recommend a repair, coating or replacement suited to the property.",
  "Dependable flat roofing solutions for residential and commercial properties. We install and repair modified bitumen, TPO, EPDM and PVC roofing systems, with careful attention to drainage, seams and flashing."
 ],
 [
  "Missing shingles, damaged flashing or interior water stains? We assess visible roof conditions and recommend targeted repairs when practical. If replacement is the better option, we explain why.",
  "Address roof leaks, damaged shingles, deteriorated flashing and other roofing concerns before they lead to more extensive property damage. We evaluate the condition of your roof and recommend the appropriate repair or replacement solution."
 ],
 [
  "We assess the roof before recommending a scope.",
  "We evaluate the condition of your roof first. If a targeted repair will solve the problem, we recommend the repair; if the roof is near the end of its life, we explain why a replacement makes more sense."
 ],
 [
  "Refresh your exterior and protect your property with siding repair or replacement. We review the existing siding, discuss suitable materials and finishes, and outline the work in a written estimate.",
  "Enhance your property's appearance, protection and long-term performance with professional siding installation, replacement and repair. We help you select materials and finishes that complement your property and withstand Chicago's changing seasons."
 ],
 [
  "Choose from vinyl, fiber cement, engineered wood and aluminum siding, as appropriate for the property.",
  "Transform your property's exterior with quality vinyl, fiber cement, engineered wood or aluminum siding. Our installations focus on durability, moisture protection and a clean, finished appearance."
 ],
 [
  "Address localized damage when repair is practical and matching materials are available.",
  "Restore damaged, loose or missing siding panels to help protect your property and maintain its appearance. We evaluate the affected areas and recommend practical repair solutions."
 ],
 [
  "Repair or replace these components as needed; review related flashing and exterior details as part of the scope.",
  "Complete and protect your roofline with professionally installed soffit, fascia and exterior trim. These components support ventilation, moisture protection and a finished exterior appearance."
 ],
 [
  "Protect your roofline and foundation with gutters and downspouts designed to direct rainwater away from your property. We evaluate existing drainage and recommend the right layout for your building.",
  "Protect your roofline, siding and foundation with professionally installed gutter and downspout systems. Our solutions help manage rainwater, improve drainage and reduce the risk of water-related property damage."
 ],
 [
  "5-inch and 6-inch seamless gutters, sized for the property.",
  "Custom-fit 5-inch and 6-inch seamless aluminum gutter systems designed to complement your property and efficiently manage roof runoff."
 ],
 [
  "Repair suitable existing systems and improve water discharge.",
  "Restore proper drainage by addressing leaking, loose or damaged gutters and deteriorated downspouts. We evaluate your existing system and recommend practical improvements."
 ],
 [
  "Help reduce debris buildup; maintenance may still be needed.",
  "Help reduce leaves and debris inside your gutters with professionally installed gutter protection systems. Gutter guards can reduce maintenance needs and help maintain proper water flow."
 ],
 [
  "Discuss damaged wood repairs if identified.",
  "Protect and restore the boards supporting your gutter system. We assess damaged or deteriorated fascia and provide repair or replacement solutions to help maintain a secure, finished roofline."
 ],
 [
  "When water enters through a roof or exterior, ceilings, walls and interior finishes can be damaged. Alderline Exteriors helps restore affected areas once the source is resolved and the property is ready for repairs.",
  "Water intrusion can damage ceilings, walls, insulation, flooring and interior finishes. Once the source of the damage has been addressed and the affected areas are ready for reconstruction, Alderline Exteriors helps restore the interior of your property."
 ],
 [
  "Restore affected drywall and ceilings as defined in the written scope.",
  "Repair or replace affected drywall and ceiling materials, restoring surfaces and preparing them for a clean, finished appearance."
 ],
 [
  "Damaged insulation replacement and painting of the restored areas.",
  "Replace damaged insulation and restore interior wall and ceiling finishes with professional preparation and painting."
 ],
 [
  "Repair or replace flooring damaged by water intrusion, as defined in the written scope.",
  "Restore affected flooring to bring your property back to a functional and finished condition."
 ],
 [
  "Restore interior trim, baseboards and other finish carpentry for a clean, finished look.",
  "Restore affected baseboards, casings and interior trim to bring your property back to a functional and finished condition."
 ],
 [
  "Siding Installation, Replacement & Repair in Chicago | Alderline",
  "Siding Installation & Repair in Chicago | Alderline"
 ],
 [
  "Seamless Gutters & Downspouts in Chicago | Alderline Exteriors",
  "Seamless Gutter Installation in Chicago | Alderline"
 ],
 [
  "Interior Restoration After Roof Leaks in Chicago | Alderline Exteriors",
  "Interior Water Damage Repairs in Chicago | Alderline"
 ],
 [
  "Alderline Exteriors provides roofing, siding and gutter solutions for residential and commercial properties throughout Chicago and the surrounding suburbs. Our installation crews include skilled tradespeople with over 20 years of hands-on industry experience.",
  "Alderline Exteriors is a locally owned and operated exterior contracting company serving residential and commercial properties throughout Chicago and the surrounding suburbs. We combine experienced installation crews, professional project management and dependable customer service to deliver quality results."
 ],
 [
  "We combine hands-on craftsmanship with professional project management, clear communication and dependable service. We serve customers in English and Spanish.",
  "Alderline Exteriors was built around a straightforward approach: quality work, honest recommendations and clear communication. We believe property owners should understand what is being recommended, why it matters and what to expect throughout their project."
 ],
 [
  "You should understand what is being recommended and why, know what to expect at each step, and see the finished work before anyone calls it done. In practice that means honest recommendations, a written estimate, an organized job site and a walkthrough at the end of every project.",
  "From the initial consultation to the final walkthrough, our focus is on professional service, organized project execution and attention to detail."
 ],
 [
  "Our goal is simple: honest exterior work, explained clearly and done properly, from the first conversation to the final walkthrough.",
  "To protect and improve properties through quality craftsmanship, honest communication and dependable service, building lasting relationships with the customers and communities we serve."
 ],
 [
  "Kevin has six years of business management experience across property maintenance, landscaping and general contracting. He oversees business operations, customer relations and company development, with a focus on clear communication and a professional customer experience.",
  "Kevin brings six years of business management experience across property maintenance, landscaping and construction. He oversees business operations, customer relations, financial management and company development, with an emphasis on professionalism, clear communication and a positive customer experience."
 ],
 [
  "Jeffry brings three years of job-site leadership as a foreman, broad trade knowledge and a specialty in roofing, siding and gutters. He oversees and performs field work, coordinates crews and focuses on quality workmanship and efficient project execution.",
  "Jeffry brings hands-on construction experience and three years of job-site leadership as a foreman, specializing in roofing, siding and gutters. He oversees field operations, crew coordination, installation standards and quality control, ensuring projects are completed with care and attention to detail."
 ],
 [
  "Tell us a little about your project. We offer free estimates and initial inspections for eligible projects throughout Chicago and the surrounding suburbs. Appointment availability depends on location, project scope and our seasonal schedule. Any applicable charge is disclosed and agreed before scheduling.",
  "Tell us about your project. We offer free estimates for eligible roofing, siding, gutter and interior restoration projects throughout Chicago and the surrounding suburbs. Our team will contact you to discuss your needs, confirm availability and coordinate the next steps."
 ],
 [
  "Roofing, Siding & Gutters in Chicago & Suburbs | Alderline",
  "Chicago & Suburban Service Areas | Alderline"
 ],
 [
  "Roofing, Siding & Gutters Across Chicago & Nearby Suburbs.",
  "Serving Chicago & the Surrounding Suburbs."
 ],
 [
  "Alderline Exteriors provides residential and commercial roofing, siding, gutters and interior restoration throughout Chicago's north and northwest side and surrounding suburbs, from roof replacements on homes to flat roofs on commercial buildings.",
  "Alderline Exteriors provides professional roofing, siding, gutter and interior restoration services for residential and commercial properties throughout Chicago and neighboring communities."
 ],
 [
  "From Chicago neighborhoods to nearby suburban communities, Alderline Exteriors provides roofing, siding, gutter, and exterior restoration services for residential and commercial properties. Explore our primary service areas below.",
  "We proudly serve homeowners, property managers and businesses throughout Chicago and the surrounding suburbs. Explore our primary service areas below or contact our team to confirm availability for your property."
 ],
 [
  "Permit requirements and construction regulations can vary depending on the municipality and project scope. Before work begins, applicable requirements should be reviewed so the project can be planned appropriately. Not every project requires a permit; when one is required for our work, Alderline takes care of obtaining it. Each town page notes the local rules we have verified with the municipality.",
  "Permit and contractor registration requirements vary by municipality and project scope. Applicable requirements are reviewed before work begins, and permit responsibilities are outlined in the project agreement."
 ],
 [
  "Yes. Permit requirements and construction rules vary by municipality and by the scope of the project, and not every project needs one. When a permit is required for our work, Alderline takes care of obtaining it.",
  "Yes. Permit and contractor registration requirements vary by municipality and project scope. Applicable requirements are reviewed before work begins, and permit responsibilities are outlined in the project agreement."
 ],
 [
  "We offer free estimates and initial inspections for eligible projects throughout Chicago and the surrounding suburbs. Appointment availability depends on location, project scope and our seasonal schedule. Any applicable charge is disclosed and agreed before scheduling.",
  "Yes. We offer free estimates for eligible projects. Availability depends on location, project scope and scheduling. Any applicable inspection fees are disclosed before scheduling."
 ],
 [
  "Getting started is simple.",
  "Your Project. Made Simple."
 ],
 [
  "Three steps from your first call to the finished work.",
  "A straightforward process from the first conversation to the finished project."
 ],
 [
  "The City's roofing guide says repairs covering 25 percent or less of the roof in a 12-month period do not need a permit. Anything at or above 25 percent, including a full replacement, does. When a permit is required for our work, Alderline takes care of obtaining it.",
  "The City's roofing guide says repairs covering 25 percent or less of the roof in a 12-month period do not need a permit. Anything at or above 25 percent, including a full replacement, does. Applicable requirements are reviewed before work begins, and permit responsibilities are outlined in the project agreement."
 ],
 [
  "Norridge has its own Roof Permit Application for roofing work that needs one. Current requirements should be confirmed with the Village's Building Department before work starts, and when a permit is required for our work, Alderline takes care of obtaining it.",
  "Norridge has its own Roof Permit Application for roofing work that needs one. Applicable requirements are reviewed before work begins, and permit responsibilities are outlined in the project agreement."
 ],
 [
  "Permit rules for roofing, siding and gutter work are set by the Village of Niles, and they can differ between a small repair, a full replacement and a commercial building. Rules and requirements vary, so the property owner should confirm what applies with the Village.",
  "Permit rules for roofing, siding and gutter work are set by the Village of Niles, and they can differ between a small repair, a full replacement and a commercial building."
 ],
 [
  "Alderline confirms what applies to the job before work is scheduled, so the scope and timing of the project account for it.",
  "Applicable requirements are reviewed before work begins, and permit responsibilities are outlined in the project agreement."
 ],
 [
  "The Village of Glenview sets its own permit rules for roofing, siding and gutter work, and requirements can depend on the scope of the project and the property. The property owner should confirm with the Village what applies, and homes in an association may also have their own rules on materials and colors.",
  "The Village of Glenview sets its own permit rules for roofing, siding and gutter work, and requirements can depend on the scope of the project and the property. Homes in an association may also have their own rules on materials and colors."
 ],
 [
  "Alderline confirms what applies to the job before work is scheduled, so material choices and timing fit the requirements.",
  "Applicable requirements are reviewed before work begins, and permit responsibilities are outlined in the project agreement."
 ],
 [
  "Roof replacement, siding and gutter work in Mount Prospect falls under the Village's permit rules, which can differ for residential and commercial properties and for different kinds of work. Rules and requirements vary, so the property owner should confirm with the Village of Mount Prospect what applies.",
  "Roof replacement, siding and gutter work in Mount Prospect falls under the Village's permit rules, which can differ for residential and commercial properties and for different kinds of work."
 ],
 [
  "Alderline confirms what applies to the job before work is scheduled, so the replacement plan accounts for it.",
  "Applicable requirements are reviewed before work begins, and permit responsibilities are outlined in the project agreement."
 ],
 [
  "The Village of Arlington Heights sets permit requirements for roofing, siding and gutter work, and they can vary with the property type and the scope of work. The property owner should confirm with the Village what applies. Townhome and condominium owners should also check their association's rules.",
  "The Village of Arlington Heights sets permit requirements for roofing, siding and gutter work, and they can vary with the property type and the scope of work. Townhome and condominium owners should also check their association's rules."
 ],
 [
  "Alderline confirms what applies to the job before work is scheduled, so the project plan reflects it.",
  "Applicable requirements are reviewed before work begins, and permit responsibilities are outlined in the project agreement."
 ],
 [
  "Elmhurst is a city, so permit rules for roofing, siding and gutter work come from the City of Elmhurst. Requirements vary with the type and scope of work, and drainage changes can raise questions of their own, so the property owner should confirm with the City what applies.",
  "Elmhurst is a city, so permit rules for roofing, siding and gutter work come from the City of Elmhurst. Requirements vary with the type and scope of work, and drainage changes can raise questions of their own."
 ],
 [
  "Alderline confirms what applies to the job before work is scheduled, so the plan for the roof, gutters and downspouts fits the requirements.",
  "Applicable requirements are reviewed before work begins, and permit responsibilities are outlined in the project agreement."
 ],
 [
  "Yes. We repair and replace roofs, siding and gutters on commercial buildings, including flat and low-slope roofs on retail, office and light industrial buildings.",
  "Yes. We provide exterior services for residential and commercial properties, subject to project requirements and availability. In Niles that includes flat and low-slope roofs on retail, office and light industrial buildings."
 ],
 [
  "Roofing, Siding & Gutters, NW Side Chicago | Alderline",
  "Roofing, Siding & Gutters in Chicago, IL | Alderline"
 ],
 [
  "Roofing, Siding & Gutters in Niles, IL | Alderline Exteriors",
  "Roofing, Siding & Gutters in Niles, IL | Alderline"
 ],
 [
  "Roofing, Siding & Gutters in Glenview, IL | Alderline Exteriors",
  "Roofing, Siding & Gutters in Glenview, IL | Alderline"
 ],
 [
  "Roofing, Siding & Gutters in Mount Prospect, IL | Alderline Exteriors",
  "Roofing, Siding & Gutters in Mount Prospect, IL | Alderline"
 ],
 [
  "Roofing, Siding & Gutters in Arlington Heights, IL | Alderline Exteriors",
  "Roofing, Siding & Gutters in Arlington Heights, IL | Alderline"
 ],
 [
  "Roofing, Siding & Gutters in Elmhurst, IL | Alderline Exteriors",
  "Roofing, Siding & Gutters in Elmhurst, IL | Alderline"
 ],
 [
  "Roofing, siding, gutters and storm damage repair for bungalows, two-flats and frame homes on Chicago's north and northwest side. Request an estimate.",
  "Roofing, siding and gutters for bungalows, two-flats and frame homes on Chicago's north and northwest side. Request a free estimate from Alderline."
 ],
 [
  "Roofing, siding, gutters and storm repair for Park Ridge Tudors, Georgians, Cape Cods and new builds. Estimates from our Chicago northwest side office.",
  "Roofing, siding and gutters for Park Ridge Tudors, Georgians, Cape Cods and new builds. Request a free estimate from Alderline Exteriors."
 ],
 [
  "Roofing, siding, gutters and storm repair for Des Plaines ranches and split-levels, built to the City's roofing rules. Request an estimate from Alderline.",
  "Roofing, siding and gutters for Des Plaines ranches and split-levels, built to the City's roofing rules. Request a free estimate from Alderline."
 ],
 [
  "Roofing, siding, gutters and storm damage repair for Skokie's postwar brick homes and older bungalows. Inspections, photos and written estimates.",
  "Roofing, siding and gutters for Skokie's postwar brick homes and older bungalows. Request a free estimate from Alderline."
 ],
 [
  "Roofing, siding, gutters and storm repair for Norridge brick ranches and Georgians, built to Village requirements. Request an estimate from Alderline.",
  "Roofing, siding and gutters for Norridge brick ranches and Georgians, built to Village requirements. Request a free estimate from Alderline."
 ],
 [
  "Chicago's north and northwest side, including neighborhoods such as Edison Park, Norwood Park, Jefferson Park and Portage Park, and nearby suburbs including Park Ridge, Norridge, Skokie and Des Plaines.",
  "Chicago and the surrounding suburbs, including Park Ridge, Des Plaines, Skokie, Norridge, Niles, Glenview, Mount Prospect, Arlington Heights and Elmhurst. If your property is outside our listed cities, contact us to confirm availability."
 ],
 [
  "Residential and commercial roofing, siding, gutters and interior restoration across Chicago, Park Ridge, Norridge, Skokie and nearby suburbs.",
  "Residential and commercial roofing, siding, gutters and interior restoration across Chicago and nine nearby suburbs, from Park Ridge and Skokie to Arlington Heights and Elmhurst."
 ],
 [
  "Do you provide roofing, siding, and gutter services in Park Ridge?",
  "Do you provide roofing, siding and gutter services in Park Ridge?"
 ],
 [
  "Residential and commercial roofing services, including roof replacement, repairs, asphalt shingles, TPO, EPDM, torch-down modified bitumen, and roof coatings.",
  "Residential and commercial roofing services, including roof replacement, repairs, asphalt shingles, TPO, EPDM, torch-down modified bitumen and roof coatings."
 ],
 [
  "Seamless gutter installation, replacement, downspouts, and drainage solutions.",
  "Seamless gutter installation, replacement, downspouts and drainage solutions."
 ],
 [
  "Properties throughout Chicago and the surrounding suburbs experience changing weather conditions, including snow, ice, heavy rain, strong winds, and seasonal temperature fluctuations. Roofing, siding, and gutter systems all play important roles in helping buildings manage these conditions.",
  "Properties throughout Chicago and the surrounding suburbs experience changing weather conditions, including snow, ice, heavy rain, strong winds and seasonal temperature fluctuations. Roofing, siding and gutter systems all play important roles in helping buildings manage these conditions."
 ],
 [
  "Roofing materials, flashing, ventilation where applicable, and drainage details help protect properties against seasonal weather exposure.",
  "Roofing materials, flashing, ventilation where applicable and drainage details help protect properties against seasonal weather exposure."
 ],
 [
  "Proper siding installation, weather-resistant barriers, and flashing details help manage moisture and protect exterior wall assemblies.",
  "Proper siding installation, weather-resistant barriers and flashing details help manage moisture and protect exterior wall assemblies."
 ],
 [
  "Whether you're planning roofing, siding, gutter work, or exterior restoration in Chicago or a nearby suburb, Alderline Exteriors is ready to discuss your project and help you understand the next steps.",
  "Whether you're planning roofing, siding, gutter work or interior restoration in Chicago or a nearby suburb, Alderline Exteriors is ready to discuss your project and help you understand the next steps."
 ],
 [
  "Whether you're planning roofing, siding, gutter work, or exterior restoration, Alderline Exteriors is ready to discuss your project and help you understand the next steps.",
  "Whether you're planning roofing, siding, gutter work or interior restoration, Alderline Exteriors is ready to discuss your project and help you understand the next steps."
 ],
 [
  "Learn about Alderline Exteriors, providing residential and commercial roofing, siding, gutters, and exterior restoration services in Chicago and nearby suburbs.",
  "Learn about Alderline Exteriors, providing residential and commercial roofing, siding, gutters and interior restoration in Chicago and nearby suburbs."
 ],
 [
  "Roofing, siding, and gutters are separate systems, but the way they connect plays an important role in protecting a building. From roof edges and flashing to siding transitions and drainage, the details between these systems matter.",
  "Roofing, siding and gutters are separate systems, but the way they connect plays an important role in protecting a building. From roof edges and flashing to siding transitions and drainage, the details between these systems matter."
 ],
 [
  "Alderline approaches exterior projects with an understanding of how these components work together, helping property owners make informed decisions about repairs, replacements, and improvements.",
  "Alderline approaches exterior projects with an understanding of how these components work together, helping property owners make informed decisions about repairs, replacements and improvements."
 ],
 [
  "How do we request an estimate?",
  "Do you offer free estimates?"
 ],
 [
  "Use the form on this page or call (773) 453-4770. We inspect the home, then send written findings, photos and the estimate.",
  "Yes. We offer free estimates for eligible projects. Availability depends on location, project scope and scheduling. Any applicable inspection fees are disclosed before scheduling."
 ],
 [
  "We’ve received your request and will contact you to discuss your project.",
  "We've received your request and will contact you to discuss your project."
 ],
 [
  "Designer and luxury shingles",
  "Designer shingles"
 ],
 [
  "3-tab shingles",
  "Three-tab shingles"
 ],
 [
  "Architectural, 3-tab and designer shingles for pitched roofs, and modified bitumen (torch-down), TPO, EPDM and PVC for flat and low-slope roofs, plus roof coatings where suitable.",
  "Architectural, three-tab and designer shingles for pitched roofs, and modified bitumen (torch-down), TPO, EPDM and PVC for flat and low-slope roofs, plus roof coatings where suitable."
 ],
 [
  "Our installation crews include tradespeople with 20+ years of industry experience.",
  "Experienced installation crews"
 ],
 [
  "Tell us about the property and how to reach you. We’ll contact you to discuss your project.",
  "Tell us about the property and how to reach you. We'll contact you to discuss your project."
 ],
 [
  "Replace aging gutters and downspouts with a layout suited to your property. Request an estimate from our local team.",
  "Replace aging gutters and downspouts with a layout suited to your property. Request a free estimate from our local team."
 ],
 [
  "Serving Chicago and the surrounding suburbs.",
  "Serving Chicago & the Surrounding Suburbs."
 ]
])

const replaceText = (v: unknown): unknown => {
  if (typeof v === "string") return MAP.get(v) ?? v
  if (Array.isArray(v)) return v.map(replaceText)
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v as Data).map(([k, x]) => [k, replaceText(x)]))
  return v
}

/** Compare list content without Payload's row ids */
const bare = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(bare)
  if (v && typeof v === "object")
    return Object.fromEntries(Object.entries(v as Data).filter(([k, x]) => k !== "id" && x !== null && x !== undefined && x !== false).map(([k, x]) => [k, bare(x)]))
  return v
}
const same = (a: unknown, b: unknown) => JSON.stringify(bare(a)) === JSON.stringify(bare(b))
const rows = (v: unknown) => (Array.isArray(v) ? (v as Data[]) : [])

const COM = { question: "Do you work on commercial properties?", answer: "Yes. We provide exterior services for residential and commercial properties, subject to project requirements and availability." }
const ES = { question: "Do you provide service in Spanish?", answer: "Yes. Our team provides customer service and project communication in both English and Spanish." }

const OLD_POINTS = [
  { title: "Quality Workmanship", text: "Careful, detail-oriented work on every project." },
  { title: "Durable Materials", text: "Materials suited to the property and to Chicago weather." },
  { title: "Dependable Service", text: "Clear communication and honest recommendations." },
]
const NEW_POINTS = [
  { title: "Honest Recommendations", text: "We'll explain your options and recommend what makes sense for your property, whether that's a repair or a complete replacement." },
  { title: "Clear Estimates", text: "Know what's included, what it costs and what to expect before work begins." },
  { title: "Experienced Installation Crews", text: "Skilled tradespeople, hands-on project supervision and attention to the details that matter." },
  { title: "Work We Stand Behind", text: "Quality materials, dependable workmanship and written warranty coverage for qualifying installations." },
]
const OLD_NEXT = [
  { title: "We get in touch", text: "We call you to talk through the project and set a time." },
  { title: "Inspection and photos", text: "We inspect the home and photograph what we find." },
  { title: "Written estimate", text: "Clear findings and a line-by-line estimate. If a repair will do, we say so." },
]
const NEW_NEXT = [
  { title: "Initial Consultation", text: "Our team contacts you to discuss your project and coordinate an appointment." },
  { title: "Property Assessment", text: "We evaluate the affected areas, document our findings and discuss available solutions." },
  { title: "Written Estimate", text: "Receive clear recommendations, a detailed scope of work and transparent project pricing." },
]
const OLD_TRUST = [
  { icon: "craft", label: "Installation crews with 20+ years of experience" },
  { icon: "shield", label: "Written workmanship warranty" },
  { icon: "pin", label: "Locally owned" },
]
const NEW_TRUST = [
  { icon: "craft", label: "Experienced Installation Crews" },
  { icon: "shield", label: "Written Workmanship Warranty" },
  { icon: "pin", label: "Locally Owned & Operated" },
]
const OLD_STEPS = [
  { title: "Request an estimate", text: "Tell us what you need." },
  { title: "Review your options", text: "We assess the property and provide a written proposal." },
  { title: "Schedule the work", text: "Once approved, we agree on timing and complete the project." },
]
const NEW_STEPS = [
  { title: "Request an Estimate", text: "Tell us about your project and schedule a property assessment." },
  { title: "Review Your Options", text: "Receive clear recommendations, a written estimate and answers to your questions." },
  { title: "Enjoy the Results", text: "Our team completes the agreed work and reviews the finished project with you." },
]
const GOOGLE = "https://maps.app.goo.gl/qVuxHhPoqB4mgv1Q6"
const SOCIAL = [
  { label: "Google", href: GOOGLE },
  { label: "Facebook", href: "https://www.facebook.com/AlderlineExteriors/" },
  { label: "Instagram", href: "https://www.instagram.com/alderlineexteriors" },
]
const ROLES: Record<string, [string, string]> = {
  "Kevin A.": ["General Manager", "General Manager & Co-Owner"],
  "Jeffry V.": ["Operations Manager", "Operations Manager & Co-Owner"],
}
const ROOF_PRICE = {
  question: "What affects the price of a roofing project?",
  answer: "The size and pitch of the roof, the roofing system you choose, how many existing layers need to be removed, the condition of the decking and details such as flashing and ventilation. Your written estimate shows what is included before work begins.",
}
const GUTTER_FAQS = [
  {
    question: "Why are my gutters overflowing?",
    answer: "Usually because of clogs from leaves and debris, sagging sections, too few downspouts or gutters that are too small for the roof area they drain. We evaluate your existing system and recommend practical improvements.",
  },
  {
    question: "Do I need 5-inch or 6-inch gutters?",
    answer: "It depends on the roof area, its pitch and how much water it sheds. 5-inch gutters suit many homes; larger or steeper roofs often need 6-inch gutters. We recommend a size after assessing your property.",
  },
  {
    question: "Are gutter guards worth it?",
    answer: "Gutter guards help reduce leaves and debris inside your gutters, which can reduce maintenance and help maintain proper water flow. They don't remove the need for maintenance entirely, so we'll tell you whether they make sense for your property.",
  },
]
const OLD_APPROACH = "Identify and address the source of water intrusion, assess the affected interior and confirm it is ready for reconstruction, then provide a clear scope for restoring damaged materials and finishes."
const PROCESS = [
  { title: "Assess", text: "Evaluate the affected areas and identify the source of water intrusion." },
  { title: "Plan", text: "Confirm readiness for reconstruction and prepare a clear scope of work." },
  { title: "Restore", text: "Repair affected materials and restore interior finishes." },
]

/** Adds FAQs that are missing (matched by question), after the given question or at the start */
function addFaqs(list: Data[], add: Data[], after?: string): Data[] {
  const have = new Set(list.map((f) => String(f.question ?? "")))
  const missing = add.filter((f) => !have.has(String(f.question)))
  if (!missing.length) return list
  const at = after ? list.findIndex((f) => f.question === after) + 1 : 0
  return [...list.slice(0, at), ...missing, ...list.slice(at)]
}

/** Ad landing pages show the first N service FAQs: keep the warranty answer in view after the new FAQs */
const LANDING_FAQS: Record<string, [number, number]> = { roofing: [4, 5], gutters: [4, 6] }

function patchService(doc: Data, n: Data) {
  if (doc.path === "roofing") n.faqs = addFaqs(rows(n.faqs), [ROOF_PRICE], "Do I need a repair or replacement?")
  if (doc.path === "gutters") n.faqs = addFaqs(rows(n.faqs), GUTTER_FAQS)
  if (doc.path === "interior-restoration") {
    const sections = rows(n.sections)
    const approach = sections.find((x) => x.anchor === "our-approach")
    // Untouched means exactly as shipped: the one paragraph, no points, no photo
    const untouched =
      approach &&
      approach.heading === "Our Approach" &&
      same(approach.body, [{ p: OLD_APPROACH }]) &&
      !rows(approach.points).length &&
      !approach.image
    if (untouched && !rows(n.process).length) {
      n.sections = sections.filter((x) => x !== approach)
      n.process = PROCESS
      n.processHeading = { title: "Our Restoration Process." }
    }
  }
}

function patchGlobal(slug: string, n: Data) {
  if (slug === "home") {
    const standard = { ...((n.standard ?? {}) as Data) }
    if (standard.eyebrow === "Why Alderline") standard.eyebrow = "Why choose Alderline"
    if (same(standard.points, OLD_POINTS)) standard.points = NEW_POINTS
    n.standard = standard
    // The three standard FAQs as shipped (already reworded above): add the two new ones
    const faqs = rows(n.faqs)
    const qs = faqs.map((f) => f.question)
    if (faqs.length === 3 && same(qs, ["Do you offer free estimates?", "Do you offer a warranty?", "What payment methods do you accept?"])) n.faqs = addFaqs(faqs, [COM, ES], "What payment methods do you accept?")
  }
  if (slug === "contact") {
    if (same(n.next, OLD_NEXT)) n.next = NEW_NEXT
    const faqs = rows(n.faqs)
    if (faqs.length === 3 && faqs[2]?.question === "What payment methods do you accept?") n.faqs = addFaqs(faqs, [COM, ES], "What payment methods do you accept?")
  }
  if (slug === "about") {
    const team = { ...((n.team ?? {}) as Data) }
    team.members = rows(team.members).map((m) => {
      const r = ROLES[String(m.name)]
      return r && m.role === r[0] ? { ...m, role: r[1] } : m
    })
    n.team = team
  }
  if (slug === "site-settings") {
    if (same(n.trustPoints, OLD_TRUST)) n.trustPoints = NEW_TRUST
    if (same(n.projectProcess, OLD_STEPS)) n.projectProcess = NEW_STEPS
    if (!rows(n.social).length) n.social = SOCIAL
    if (!n.googleReviewUrl) n.googleReviewUrl = GOOGLE
  }
}

/** Article "related" links: the estimate link uses the site-wide button label */
const fixEstimateLink = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(fixEstimateLink)
  if (v && typeof v === "object") {
    const o = v as Data
    if (o.name === "Request an estimate" && o.href === "/contact#estimate") return { ...o, name: "Request a Free Estimate" }
    return Object.fromEntries(Object.entries(o).map(([k, x]) => [k, fixEstimateLink(x)]))
  }
  return v
}

const SKIP = new Set(["id", "createdAt", "updatedAt", "globalType", "_status"])

function diff(doc: Data, n: Data): Data {
  const patch: Data = {}
  for (const [k, v] of Object.entries(n)) {
    if (SKIP.has(k)) continue
    if (JSON.stringify(v) !== JSON.stringify(doc[k])) patch[k] = v
  }
  return patch
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  if (!(await contentSeeded(payload, req))) return // fresh database: content:seed writes the current defaults
  const ctx = { skipPublish: true }

  // Customer reviews are quoted word for word and are never rewritten
  for (const { slug } of collectionSources.filter((c) => c.slug !== "reviews")) {
    const { docs } = await payload.find({ collection: slug, depth: 0, limit: 1000, pagination: false, overrideAccess: true, req })
    for (const doc of docs as unknown as Data[]) {
      const n = (slug === "articles" ? fixEstimateLink(replaceText(doc)) : replaceText(doc)) as Data
      if (slug === "services") patchService(doc, n)
      if (slug === "landing-pages") {
        const c = LANDING_FAQS[String(doc.slug)]
        if (c && n.faqCount === c[0]) n.faqCount = c[1]
      }
      const patch = diff(doc, n)
      if (Object.keys(patch).length) {
        await payload.update({ collection: slug, id: doc.id as number, data: patch as never, depth: 0, overrideAccess: true, context: ctx, req })
        payload.logger.info(`[dec20_revisions] ${slug} ${String(doc.slug ?? doc.path ?? doc.id)} (${Object.keys(patch).join(", ")})`)
      }
    }
  }
  for (const { slug } of globalSources) {
    const doc = (await payload.findGlobal({ slug, depth: 0, overrideAccess: true, req })) as unknown as Data
    const n = replaceText(doc) as Data
    patchGlobal(slug, n)
    const patch = diff(doc, n)
    if (Object.keys(patch).length) {
      await payload.updateGlobal({ slug, data: patch as never, depth: 0, overrideAccess: true, context: ctx, req })
      payload.logger.info(`[dec20_revisions] ${slug} (${Object.keys(patch).join(", ")})`)
    }
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content changes are not reverted automatically (restore the pre-deploy backup if needed).
}
