import type { Article } from "./types"
import cms_articles from "./cms/articles.json"

/**
 * Exterior Insights articles (brief section 11), edited in Payload as Guides:
 * structured blocks, not HTML, so the client can edit them.
 *
 * Editorial rules: no prices we cannot stand behind, no insurance or claim
 * advice beyond 815 ILCS 513 limits, and every article links to the service
 * and area pages it supports.
 */
export const articlesDefaults: Article[] = [
  {
    slug: "roof-replacement-cost-factors-chicago",
    title: "Roof Replacement Cost in Chicago: What to Expect",
    seo: {
      title: "Roof Replacement Cost in Chicago: What to Expect | Alderline",
      description:
        "What drives roof replacement cost in Chicago: roof size, pitch, tear-off layers, decking, flashing, ventilation, permits, and how to compare estimates.",
    },
    excerpt:
      "Two estimates for the same roof can be far apart. Here is what actually moves the number, and how to read a quote line by line.",
    image: "roofReplacement",
    published: "2026-10-27",
    updated: "2026-10-30",
    readingMinutes: 6,
    topic: "Roofing",
    body: [
      {
        type: "p",
        text: "Property owners often get two or three roof estimates and find them far apart. Usually the difference is not the shingles. It is what each contractor included underneath them, how they measured, and what they assumed about the parts of the roof nobody can see until the old roof comes off.",
      },
      {
        type: "p",
        text: "These are the factors that move the price of an asphalt shingle roof replacement on Chicago-area homes, and the questions worth asking about each one. Flat and low-slope roofs on two-flats and commercial buildings have their own cost factors, such as the membrane system, insulation and drainage work.",
      },
      {
        type: "callout",
        text: "We do not publish price ranges here, because a number without an inspection is rarely accurate for a specific roof. The written estimate after an inspection is the reliable figure.",
      },
      { type: "h2", text: "1. Roof size, measured in squares" },
      {
        type: "p",
        text: "Roofers price by the square: 100 square feet of roof surface. The roof surface is larger than the home's floor area, because it includes the overhangs and the slope. A clear estimate states the number of squares and how it was measured, whether by hand on the roof or from aerial measurement.",
      },
      { type: "h2", text: "2. Pitch and complexity" },
      {
        type: "p",
        text: "Steeper roofs take longer and need more safety equipment. Dormers, valleys, skylights, chimneys and walls that meet the roof all add flashing work and cutting. Two roofs with the same number of squares can differ a lot in labor because one is a simple gable and the other is broken up by dormers and valleys.",
      },
      { type: "h2", text: "3. How many layers come off" },
      {
        type: "p",
        text: "Older Chicago homes sometimes have two layers of shingles. Each layer adds tear-off labor and disposal weight. A full tear-off is what lets the crew inspect and repair the decking, and install new underlayment and flashing, so it is worth confirming that it is included.",
      },
      { type: "h2", text: "4. Decking repairs" },
      {
        type: "p",
        text: "The wood deck under the shingles can only be fully assessed once the old roof is off. Good estimates say how decking repairs are handled: how damaged boards are identified, how they are priced, and that you will be shown photos before anything is added.",
      },
      { type: "h2", text: "5. The layers you never see" },
      {
        type: "p",
        text: "This is where estimates differ most. Ask whether each of these is included, and where:",
      },
      {
        type: "list",
        items: [
          "Ice and water protection at the eaves and valleys, where ice dams and heavy runoff hit hardest in Chicago winters.",
          "Synthetic underlayment over the rest of the deck.",
          "New flashing at chimneys, walls and vents, rather than reusing old metal.",
          "Drip edge at the roof edges so water goes into the gutters, not behind them.",
          "Ventilation: balanced intake at the soffits and exhaust at or near the ridge.",
        ],
      },
      {
        type: "callout",
        text: "A low number that leaves out flashing, ventilation or ice protection is not a cheaper version of the same roof. It is a different roof.",
      },
      { type: "h2", text: "6. Shingle line and color" },
      {
        type: "p",
        text: "Architectural shingles are the common choice for pitched roofs in the Chicago area. Within that category, product lines differ in weight, appearance and the manufacturer warranty they carry. The estimate should name the product line, not just the color.",
      },
      { type: "h2", text: "7. Access, permits and disposal" },
      {
        type: "p",
        text: "Tight lots, detached garages, landscaping that needs protecting and where the dumpster can sit all affect labor. Most municipalities around Chicago require a permit for a roof replacement, and permit fees vary by town. Ask who pulls the permit and whether the fee is included.",
      },
      { type: "h2", text: "How to compare estimates" },
      {
        type: "list",
        items: [
          "Put the estimates side by side and check the number of squares first.",
          "Check that each one lists the same layers: tear-off, ice and water protection, underlayment, flashing, drip edge, ventilation.",
          "Ask how decking repairs are priced and approved.",
          "Ask who pulls the permit and what the cleanup includes.",
          "Ask what workmanship warranty the contractor provides, in writing.",
        ],
      },
      {
        type: "p",
        text: "Our estimates are written to be compared this way: every layer listed, every assumption stated, and photos of what we found on the inspection.",
      },
    ],
    related: [
      { name: "Roof replacement", href: "/roofing/roof-replacement" },
      { name: "Roof repair", href: "/roofing/roof-repair" },
      { name: "Request an estimate", href: "/contact#estimate" },
    ],
  },
  {
    slug: "shingle-vs-flat-roof-chicago-homes",
    title: "Shingle Roofs vs. Flat Roofs: Which Is Right for Your Property?",
    seo: {
      title: "Shingle Roofs vs. Flat Roofs in Chicago | Alderline",
      description:
        "How pitched shingle roofs and flat roofs differ, where TPO, EPDM and torch-down modified bitumen fit, and what to check on each.",
    },
    excerpt:
      "Plenty of Chicago homes have both: a pitched shingle roof up front and a flat section over the back. They fail in different ways.",
    image: "flatRoofing",
    published: "2026-10-27",
    updated: "2026-11-01",
    readingMinutes: 6,
    topic: "Flat Roofing",
    body: [
      {
        type: "p",
        text: "Walk any block on the north or northwest side and you will see both kinds of roof, often on the same building. Bungalows and frame houses carry pitched shingle roofs. Two-flats, three-flats, rear additions, garages and enclosed porches are often flat or low-slope. Many commercial buildings, from corner retail to small offices, have flat or low-slope roofs too. Each roof type needs a different system, and each fails in its own way.",
      },
      { type: "h2", text: "Pitched roofs: shedding water" },
      {
        type: "p",
        text: "A pitched roof sheds water by gravity. Shingles overlap so water runs down and off, and the layers underneath catch anything that gets past them. The weak points are the places where the roof is interrupted: valleys, chimneys, walls, vents and the eaves where ice dams form in winter.",
      },
      {
        type: "list",
        items: [
          "Look for shingles that are curling, cracked or losing granules across the roof.",
          "Check flashing at chimneys and walls for gaps, rust or lifted edges.",
          "Watch the eaves in winter: thick ice at the edge can push water back under the shingles.",
        ],
      },
      { type: "h2", text: "Flat roofs: holding a continuous membrane" },
      {
        type: "p",
        text: "A flat or low-slope roof cannot rely on overlap and gravity alone. It needs a continuous waterproof membrane and enough slope to move water to drains, scuppers or gutters. Three common systems are TPO, EPDM and torch-down modified bitumen.",
      },
      { type: "h3", text: "TPO" },
      {
        type: "p",
        text: "A single-ply membrane whose seams are heat-welded into a continuous surface. It is common on commercial and low-slope roofs and is available in reflective, light-colored configurations. Penetrations, edges and drainage areas need proper detailing.",
      },
      { type: "h3", text: "EPDM" },
      {
        type: "p",
        text: "A single-ply synthetic rubber membrane used on flat and low-slope roofs. It stays flexible through temperature swings. Seams, flashing, edges and penetrations need to be installed according to the system's requirements.",
      },
      { type: "h3", text: "Torch-down modified bitumen" },
      {
        type: "p",
        text: "An asphalt-based membrane applied with heat, usually in layers. It is used on suitable flat and low-slope roofs, including many Chicago two-flats and garages. It needs an appropriate substrate, fire-safety precautions during installation, and well-made seams and flashing.",
      },
      {
        type: "p",
        text: "No system is always better. The right one depends on the building's design, the existing roof, slope, drainage, foot traffic and how the roof is used.",
      },
      {
        type: "list",
        items: [
          "Look for ponding: water still standing a couple of days after rain or snowmelt.",
          "Check seams and the flashing where the roof meets parapet walls.",
          "Keep drains and scuppers clear, especially in fall.",
        ],
      },
      { type: "h2", text: "Where the two meet" },
      {
        type: "p",
        text: "The transition between a flat section and a pitched roof, or between a roof and an addition, is one of the most common leak points on Chicago buildings. It needs flashing that works with both systems. When one part of the roof is replaced, it is worth having the transition inspected at the same time.",
      },
      {
        type: "callout",
        text: "A flat roof that ponds water will wear faster no matter which membrane is on it. Drainage comes first.",
      },
      { type: "h2", text: "Repair or replace?" },
      {
        type: "p",
        text: "For both kinds of roof, the question is whether the problem is local or spread across the roof. A failed seam, a cracked pipe boot or loose flashing can usually be repaired. Widespread wear, repeated leaks in new places, or soft decking usually mean the system is near the end of its life. We show photos either way, and if a repair will do, we say so.",
      },
    ],
    related: [
      { name: "Flat Roofing", href: "/roofing/flat-roofing" },
      { name: "Roof Replacement", href: "/roofing/roof-replacement" },
      { name: "Roof Repair", href: "/roofing/roof-repair" },
    ],
  },
  {
    slug: "what-to-do-after-hail-or-wind-damage",
    title: "What to Do After Hail or Wind Damage",
    seo: {
      title: "What to Do After Hail or Wind Damage | Alderline Exteriors",
      description:
        "A checklist for Chicago-area property owners after hail or wind: what to check safely from the ground, what to document, and how a storm inspection works.",
    },
    excerpt:
      "A calm checklist for the days after a storm: what to check from the ground, what to photograph, and how an inspection works.",
    image: "storm",
    published: "2026-10-27",
    updated: "2026-10-30",
    readingMinutes: 5,
    topic: "Storm Damage",
    body: [
      {
        type: "p",
        text: "Severe thunderstorms with hail and strong wind are a regular part of spring and summer in the Chicago area. Some damage is obvious, like a branch on the roof. Most is not: bruised shingles, lifted tabs and small dents are hard to see from the ground and may not leak until months later.",
      },
      { type: "h2", text: "1. Stay safe and stay off the roof" },
      {
        type: "p",
        text: "Do not climb onto the roof after a storm. Wet shingles are slippery and damage can make the surface unstable. Keep clear of downed lines and call your utility for anything electrical.",
      },
      { type: "h2", text: "2. Check what you can from the ground" },
      {
        type: "list",
        items: [
          "Shingles or pieces of shingle in the yard.",
          "Dents in gutters, downspouts, vents and window wraps.",
          "Cracked or holed siding, especially on the side the storm came from.",
          "Damaged screens, window frames or glass.",
          "Granules collecting at the bottom of downspouts.",
          "Water stains on ceilings or in the attic.",
        ],
      },
      { type: "h2", text: "3. Photograph everything, with dates" },
      {
        type: "p",
        text: "Take photos of any damage you can see, plus a few wide shots of each side of the building. If hail fell, a photo of hailstones next to a coin or ruler helps show their size. Keep the photos together with the date of the storm.",
      },
      { type: "h2", text: "4. Prevent further damage" },
      {
        type: "p",
        text: "If water is getting in, move belongings away and catch the water. A temporary cover on a damaged area can limit interior damage. Keep receipts for anything you buy to protect the home.",
      },
      { type: "h2", text: "5. Get an inspection" },
      {
        type: "p",
        text: "A storm inspection looks at the accessible roof, siding, gutters and other exterior components up close. We document what we find with dated photos and written observations, and explain it in plain language, including when the damage is minor or not storm-related. Not every storm causes damage, and not every damaged roof needs replacing: many issues can be handled with targeted repairs.",
      },
      {
        type: "callout",
        text: "Whether to contact your insurance carrier is your decision. Coverage and claim decisions are made by the insurance company and the parties involved in the claim. We provide construction services and documentation: we do not file, manage or negotiate claims, decide coverage, or pay, waive or rebate deductibles.",
      },
      { type: "h2", text: "6. Be careful with door-to-door offers" },
      {
        type: "p",
        text: "After large storms, out-of-area crews often go door to door. Take your time. Ask for a written estimate, a local address and phone number, and references, and check that the contractor holds an Illinois roofing license before any roofing work starts.",
      },
    ],
    related: [
      {
        name: "Storm damage and restoration",
        href: "/storm-damage-restoration",
      },
      { name: "Roof repair", href: "/roofing/roof-repair" },
      { name: "Siding", href: "/siding" },
    ],
  },
]

export const articles: Article[] =
  (cms_articles as unknown as Article[] | null) ?? articlesDefaults

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug)
}
