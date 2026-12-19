import { newTowns } from "./towns-new"
import type { TownPage, TownSlug } from "./types"
import cms_towns from "./cms/towns.json"

/**
 * Town pages. Each page is written for that town's housing stock, weather
 * exposure and permit rules so no two pages read the same.
 *
 * Shared weather source (all towns):
 * - NWS Chicago severe weather climatology, which states damaging hail is most
 *   frequent in May and June and damaging winds in June and July:
 *   https://www.weather.gov/lot/SevereWeatherClimatologyNew
 *
 * Insurance wording follows 815 ILCS 513: we inspect, document and explain;
 * the homeowner decides whether to contact their carrier.
 */

/*
 * CHICAGO (north and northwest side)
 * Sources:
 * - Chicago bungalow facts (1910 to mid-1930s, brick, 1.5 stories over a full
 *   basement, low-pitched hipped roof with wide overhangs, more than 80,000
 *   still standing): https://www.chicagobungalow.org/chicago-bungalow
 * - Portage Park Bungalow Historic District (brick bungalows built 1915-1930):
 *   https://en.wikipedia.org/wiki/Portage_Park_Bungalow_Historic_District
 * - Roofing work that does not need a building permit (pitch of at least 2:12
 *   on residential buildings up to 4 stories; permit required for any
 *   structural repair and any work on low-slope roofs; CDOT permit for use of
 *   the public way; landmark caveat):
 *   https://www.chicago.gov/city/en/sites/guide-to-building-permits/home/help/faq/DOB/bldg-permit-not-required/worktype/roof.html
 * - Exterior walls: in-kind replacement of wood, vinyl, aluminum, fiber cement,
 *   stucco or EIFS siding on residential buildings up to 4 stories needs no
 *   building permit:
 *   https://www.chicago.gov/city/en/sites/guide-to-building-permits/home/help/faq/DOB/bldg-permit-not-required/all.html
 * - Express Permit Program, reroofing (repair up to 25%, recover over one
 *   layer, replacement without structural work; Illinois roofing contractor
 *   license required; existing-condition photo required):
 *   https://www.chicago.gov/city/en/sites/guide-to-building-permits/home/instructions/EPP/ROOF.html
 * - Chicago Building Code 14B-15-1515 Solar reflectance (low-sloped roofs:
 *   initial reflectance 0.72 or three-year-aged 0.5):
 *   https://codelibrary.amlegal.com/codes/chicago/latest/chicago_il/0-0-0-2666265
 * UNVERIFIED, client to fact-check:
 * - Two-flats with flat (low-slope) roofs and frame cottages being common in
 *   Avondale, Logan Square, Irving Park and Albany Park. Widely described but
 *   not confirmed on an official source.
 * - Old Irving Park having older frame (Victorian-era) houses with steeper,
 *   more complex roofs.
 * - Office drive times to neighborhoods are described only in rough terms.
 */
const chicago: TownPage = {
  slug: "chicago-il",
  image: "about",
  name: "Chicago",
  seo: {
    title: "Roofing, Siding & Gutters, NW Side Chicago | Alderline",
    description:
      "Roofing, siding, gutters and storm damage repair for bungalows, two-flats and frame homes on Chicago's north and northwest side. Request an estimate.",
  },
  heading: "Roofing, Siding & Gutters on Chicago's Northwest Side.",
  intro: [
    "We are based on Chicago's northwest side. The homes around us are mostly brick bungalows, two-flats and older frame houses, many close to a century old.",
    "Those buildings need different roofs on the same block. A bungalow has a low-pitched shingle roof. A two-flat next door often has a flat roof behind a parapet. We plan each job around the building in front of us, not a standard package.",
  ],
  neighborhoods: [
    "Avondale",
    "Logan Square",
    "Irving Park",
    "Old Irving Park",
    "Portage Park",
    "Jefferson Park",
    "Albany Park",
    "North Center",
    "Mayfair",
    "Norwood Park",
    "Edison Park",
  ],
  housing: {
    heading: "Bungalow belt brick, two-flats and frame houses",
    body: [
      "Much of the northwest side sits in Chicago's bungalow belt. These brick homes went up from about 1910 to the mid-1930s: one and a half stories over a full basement, with a low-pitched hipped roof and wide overhangs. Portage Park has a historic district of them.",
      "Mixed in are brick two-flats and three-flats, many with low-slope roofs, and wood-frame houses with siding. Some of these roofs have been covered over more than once, and a lot of the original sheet metal, flashing and box gutters has been patched for decades.",
    ],
    issues: [
      {
        title: "Low-pitched bungalow roofs",
        text: "A shallow hipped roof sheds water slowly, so worn shingles and lifted tabs leak sooner than on a steep roof. Wide overhangs also hide rotted fascia and soffit boards until gutters start to pull away.",
      },
      {
        title: "Flat roofs on two-flats",
        text: "Low-slope roofs behind parapet walls collect water at drains and scuppers. Failed seams, cracked parapet flashing and ponding are the usual causes of top-floor ceiling stains.",
      },
      {
        title: "Dormers and add-ons",
        text: "Many bungalows got attic dormers and rear additions over the years. Every place a newer roof meets the original one is a flashing joint that needs a close look.",
      },
      {
        title: "Tight gangways and gutters",
        text: "Houses sit a few feet apart on narrow lots, so downspouts often dump water into a shared gangway. Gutters sized and pitched to move water toward the front or back keep it off foundations and neighbors' walls.",
      },
    ],
  },
  weather: {
    heading: "City storms, mature trees and freeze-thaw",
    body: [
      "The National Weather Service office for Chicago reports that damaging hail is most common in May and June and damaging winds in June and July. On the northwest side, the bigger wind risk is often the old parkway trees: limbs come down on roofs, gutters and siding during summer storms.",
      "Winter brings repeated freeze-thaw cycles. On a low-pitched bungalow roof, snow that melts and refreezes at the eaves can back water under shingles. Flat roofs see the same cycle at drains and parapet joints, where ice opens small cracks into leaks.",
    ],
  },
  permits: {
    heading: "Chicago Department of Buildings rules for roofs and siding",
    body: [
      "The City of Chicago Department of Buildings says a building permit is not required for repair, recover or replacement of a roof with a pitch of at least 2:12 on a residential building up to four stories. A permit is required for any structural repair and for any work on a low-slope roof. Most two-flat flat roofs fall in that second group, and reroofing permits can go through the city's Express Permit Program, which requires a licensed Illinois roofing contractor.",
      "Chicago's building code also sets a minimum solar reflectance for new coverings on low-slope roofs, so a replacement flat roof usually means a light, reflective surface. Like-for-like siding replacement on a home up to four stories does not need a building permit, but a dumpster in the street or alley needs a separate permit from the Chicago Department of Transportation. Landmark properties can have different rules. Requirements can change and vary with project scope, so applicable requirements are reviewed before work begins.",
    ],
  },
  serviceNotes: {
    roofing:
      "We repair and replace shingle roofs on bungalows and frame houses, and low-slope roofs on two-flats and commercial buildings in TPO, EPDM or torch-down modified bitumen, built to Chicago's code for each roof type.",
    siding:
      "On frame houses and the rear walls of brick buildings, we replace worn siding and the trim, soffit and fascia around it.",
    gutters:
      "We size and pitch seamless gutters for narrow city lots so downspouts move water away from gangways and basements.",
    "storm-damage-restoration":
      "After a storm drops limbs on a roof or tears siding, we inspect, photograph the damage and write it up so you can decide whether to contact your insurance carrier.",
  },
  faqs: [
    {
      question:
        "Do I need a permit to replace the roof on my Chicago bungalow?",
      answer:
        "Usually not. The Department of Buildings does not require a permit to replace a roof with a pitch of at least 2:12 on a residential building up to four stories, as long as there is no structural work. The work still has to meet the Chicago building code. Applicable requirements are reviewed before work begins.",
    },
    {
      question: "What about the flat roof on my two-flat?",
      answer:
        "Low-slope roofs need a building permit in Chicago. Reroofing permits can be filed through the city's Express Permit Program. The new covering has to meet the city's reflectance requirement for low-slope roofs, which is why most replacement flat roofs in the city are light-colored.",
    },
    {
      question: "Which neighborhoods do you cover?",
      answer:
        "We work across the north and northwest side, including Avondale, Logan Square, Irving Park, Old Irving Park, Portage Park, Jefferson Park, Albany Park, North Center, Mayfair, Norwood Park and Edison Park. If you are close to these areas, call and ask.",
    },
  ],
  nearby: ["norridge-il", "park-ridge-il", "skokie-il"],
}

/*
 * PARK RIDGE
 * Sources:
 * - City of Park Ridge, Permits and Inspections (permit required for siding;
 *   no permit for residential roof replacement, but roofing contractors must
 *   be licensed with the City; reviews up to two weeks, busy season May to
 *   September; online Civic Access Portal):
 *   https://www.parkridge.us/resident_service/resident_resources/permits_and_inspections.php
 * - Department of Community Preservation and Development:
 *   https://www.parkridge.us/your_government/city_departments/community_preservation_and_development.php
 * - Park Ridge Historical Society landmark list (Tudor Revival and Cotswold
 *   Cottage houses on Cedar Street; "Spanish Town" neighborhood; many Georgian
 *   houses built during WWII for Douglas Aircraft plant workers):
 *   https://www.parkridgehistorycenter.org/park-ridge-landmarks/
 * UNVERIFIED, client to fact-check:
 * - Cape Cods and ranches from the 1940s-1960s making up a large share of
 *   homes (seen only on a real-estate guide, homes.com).
 * - Teardown and new-build trend (widely reported, not confirmed on an
 *   official source).
 * - Siding permit rule is quoted from the City page; the page does not say
 *   whether gutter-only work needs a permit.
 */
const parkRidge: TownPage = {
  slug: "park-ridge-il",
  image: "roofReplacement",
  name: "Park Ridge",
  seo: {
    title: "Roofing, Siding & Gutters in Park Ridge, IL | Alderline",
    description:
      "Roofing, siding, gutters and storm repair for Park Ridge Tudors, Georgians, Cape Cods and new builds. Estimates from our Chicago northwest side office.",
  },
  heading: "Roofing, Siding & Gutters in Park Ridge, IL.",
  intro: [
    "Alderline Exteriors provides roofing, siding, gutters and interior restoration for residential and commercial properties in Park Ridge, Illinois, from roof replacements to new siding and better drainage.",
    "Park Ridge has one of the widest mixes of house styles near Chicago. A 1920s Tudor Revival can sit a few doors from a wartime Georgian, a postwar Cape Cod and a house finished last year.",
    "Each of those roofs fails in its own way. Steep Tudor gables, plain Georgian hip roofs and Cape Cod dormers all need different flashing, ventilation and gutter layouts. We look at the house you have before we recommend anything.",
  ],
  housing: {
    heading: "Tudors, wartime Georgians, Cape Cods and new builds",
    body: [
      "Park Ridge's older blocks include Tudor Revival and Cotswold-style cottages, some recognized as local landmarks. The Park Ridge Historical Society notes that many Georgian houses went up during World War II for workers at the Douglas Aircraft plant at Mannheim and River Roads.",
      "After the war came Cape Cods and ranches, and in recent decades many older homes have been replaced with larger new builds. That means a single street can have roofs from four or five different eras, each at a different point in its life.",
    ],
    issues: [
      {
        title: "Steep, complex Tudor roofs",
        text: "Tall front gables, intersecting rooflines and chimneys create many valleys and step-flashing joints. These are the first places to leak on an older Tudor, often well before the shingles wear out.",
      },
      {
        title: "Cape Cod dormers and attic heat",
        text: "Finished upper floors under a Cape Cod roof leave little room for insulation and airflow. That traps heat in summer, ages shingles faster, and helps ice dams form at the eaves in winter.",
      },
      {
        title: "Mismatched additions",
        text: "Rear additions and second-story pop-ups often tie a newer roof into an older one. Poor tie-ins and uneven gutter lines are common sources of water staining.",
      },
      {
        title: "Wood trim on older houses",
        text: "Decades of paint over wood fascia, soffits and gable trim can hide soft spots. We check trim before hanging new gutters so they are fastened to solid wood.",
      },
    ],
  },
  weather: {
    heading: "Tree-lined streets and spring storms",
    body: [
      "Park Ridge has mature trees along most residential streets. Leaves, seed pods and twigs fill gutters quickly, and overloaded gutters overflow behind the fascia. In summer storm season, falling limbs are a common cause of roof and gutter damage.",
      "Steep roofs shed snow well, but the lower slopes on dormers and porch roofs hold it. That is where we tend to look first for ice dam damage after a hard winter.",
    ],
  },
  permits: {
    heading: "Park Ridge permits for roofing and siding",
    body: [
      "Permits in Park Ridge go through the City's Department of Community Preservation and Development. The City says a permit is not required for residential roof replacement, but roofing contractors must be licensed with the City. Siding does require a permit.",
      "Applications are filed online through the City's Civic Access Portal. The City notes reviews take up to two weeks, and that two weeks is standard during its busy season from May through September, so we build that into siding schedules. Requirements can change and vary with project scope, so applicable requirements are reviewed before work begins.",
    ],
  },
  serviceNotes: {
    roofing:
      "We replace and repair roofs on Park Ridge Tudors, Georgians and Cape Cods, including the valleys, chimneys and dormer flashing where those roofs tend to leak. Flat sections on additions, garages and commercial buildings get TPO, EPDM or torch-down modified bitumen.",
    siding:
      "Siding work in Park Ridge needs a City permit, so schedules account for the City's review time.",
    gutters:
      "For houses under mature trees, we size seamless gutters and downspouts to handle heavy leaf and seed load.",
    "storm-damage-restoration":
      "When a storm brings down a limb, we inspect the roof, gutters and siding, document what we find with photos and a written report, and explain your repair options.",
  },
  faqs: [
    {
      question: "Does Park Ridge require a permit for a new roof?",
      answer:
        "According to the City of Park Ridge, a permit is not required for a residential roof replacement, but the roofing contractor must be licensed with the City. Structural changes are a different matter. Applicable requirements are reviewed before work begins.",
    },
    {
      question: "Can you match the look of an older Park Ridge home?",
      answer:
        "We choose shingle color and profile, trim details and gutter style to suit the house. On a Tudor or Georgian, that usually means keeping the roofline and trim simple and letting the architecture lead.",
    },
    {
      question: "How long does a siding permit take in Park Ridge?",
      answer:
        "The City says permit reviews take up to two weeks, and two weeks is standard from May through September. Start dates are planned around that review time.",
    },
  ],
  nearby: ["des-plaines-il", "norridge-il", "chicago-il"],
}

/*
 * DES PLAINES
 * Sources:
 * - City of Des Plaines Community & Economic Development, "Roofing Repairs and
 *   Permits in the City of Des Plaines" guide (repair of 25% or less of the
 *   roof in a 12-month period needs no permit; 25% or more needs a permit;
 *   self-adhering ice and water shield at gutter edges extending at least 24
 *   inches inside the heated space, and in all valleys; existing coverings must
 *   be removed if water-soaked, if wood shake/slate/clay/cement/asbestos-cement
 *   tile, or if two or more layers exist; attic venting 1 sq ft per 150 sq ft):
 *   https://www.desplainesil.gov/files/assets/city/v/1/ced/licenses-and-permits/roof-guide.pdf
 * - Building and Permits page (Customer Self Service portal):
 *   https://www.desplainesil.gov/access-your-government/city-departments/community-and-economic-development/building-and-permits
 * - Des Plaines flooding (1,200 acres in FEMA floodplain; most NFIP policies of
 *   any Illinois community; some homes flooded eight or nine times since the
 *   mid-1980s; April 2013 flooding; city has bought out 68 properties):
 *   https://prepare.illinoisfloods.org/recover/success-stories/city-of-des-plaines
 *   https://www.nrdc.org/bio/anna-weber/blueprint-buyout-des-plaines-il
 * UNVERIFIED, client to fact-check:
 * - Housing stock described as mostly postwar ranches, raised ranches and
 *   split-levels with some older homes near downtown. Postwar growth tied to
 *   O'Hare is widely reported, but no official housing-style source found.
 * - Whether siding or gutter-only work needs a permit in Des Plaines.
 */
const desPlaines: TownPage = {
  slug: "des-plaines-il",
  image: "siding",
  name: "Des Plaines",
  seo: {
    title: "Roofing, Siding & Gutters in Des Plaines, IL | Alderline",
    description:
      "Roofing, siding, gutters and storm repair for Des Plaines ranches and split-levels, built to the City's roofing rules. Request an estimate from Alderline.",
  },
  heading: "Roofing, Siding & Gutters in Des Plaines, IL.",
  intro: [
    "Most Des Plaines neighborhoods filled in after World War II. Many homes are ranches, raised ranches and split-levels, with older houses closer to downtown.",
    "Des Plaines is also a river town. Water management matters here more than in most suburbs, and gutters and downspouts are part of that, even though they cannot stop a river flood.",
  ],
  housing: {
    heading: "Postwar ranches, split-levels and river neighborhoods",
    body: [
      "Ranches and split-levels have long, low rooflines with lots of eave and not much height. That makes them simple to roof, but it also means long gutter runs, wide roof planes that catch wind, and attics that are often under-ventilated.",
      "Many of these homes are now on their second or third roof. Earlier reroofs were sometimes laid over the old shingles, and siding from the 1970s and 1980s is reaching the end of its life on a lot of houses.",
    ],
    issues: [
      {
        title: "Layered roofs",
        text: "Older reroofs were often installed over existing shingles. The City's roofing guide requires tear-off where two or more layers already exist, so we check layer count before quoting.",
      },
      {
        title: "Weak attic ventilation",
        text: "Low ranch and split-level attics often have too few vents. Trapped heat shortens shingle life and moisture causes frost and mold on the underside of the deck in winter.",
      },
      {
        title: "Long gutter runs on low eaves",
        text: "Long, low eaves need correctly pitched gutters and enough downspouts. Undersized systems overflow in heavy rain and drop water right next to the foundation.",
      },
      {
        title: "Aging siding on split-levels",
        text: "Split-levels often mix brick on the lower level with siding above. The joint between them and the trim around it is where water usually gets behind older siding.",
      },
    ],
  },
  weather: {
    heading: "Heavy rain, flooding history and summer storms",
    body: [
      "Des Plaines has a long history of river flooding. The City reports 1,200 acres in a FEMA floodplain, and after the April 2013 flood it began buying out homes in the most flood-prone areas. Roofs and gutters cannot prevent river flooding, but well-sized gutters and downspouts that discharge away from the house help with everyday heavy rain.",
      "Summer thunderstorms are the other main risk. The National Weather Service's Chicago office notes damaging winds are most common in June and July. Long, low ranch rooflines catch wind along their edges, so after a storm we check for lifted shingles at ridges and rakes, loose gutters and torn siding.",
    ],
  },
  permits: {
    heading: "Des Plaines roofing permit rules",
    body: [
      "The City of Des Plaines Community and Economic Development Department handles building permits, and applications are filed online. Its roofing guide says general repairs to 25 percent or less of a roof within 12 months do not need a permit. Work on 25 percent or more does.",
      "The same guide spells out what the City expects on a permitted roof: self-adhering ice and water shield at the gutter edges and in valleys, removal of existing roofing where there are already two or more layers, and minimum attic ventilation. Permitted roofing work is planned to meet those requirements. Requirements for siding and gutter work can vary with project scope, so they are reviewed before work begins.",
    ],
  },
  serviceNotes: {
    roofing:
      "Our Des Plaines shingle replacements are planned to the City's roofing guide, including tear-off where layers have built up and ice and water shield at the eaves and valleys. Flat and low-slope roofs on commercial and mixed-use buildings use TPO, EPDM or torch-down modified bitumen.",
    siding:
      "We replace worn siding on ranches and split-levels and seal the joints where siding meets brick.",
    gutters:
      "We lay out seamless gutters and downspouts for long ranch eaves so water discharges well away from the foundation.",
    "storm-damage-restoration":
      "After wind or hail, we assess the roof, siding and gutters, document visible damage with photos, and provide a written estimate for any repairs.",
  },
  faqs: [
    {
      question: "When do I need a roofing permit in Des Plaines?",
      answer:
        "The City's roofing guide says repairs covering 25 percent or less of the roof in a 12-month period do not need a permit. Anything at or above 25 percent, including a full replacement, does. When a permit is required for our work, Alderline takes care of obtaining it.",
    },
    {
      question: "Can you put new shingles over my old ones?",
      answer:
        "Not if there are already two or more layers, or if the existing roof is water-soaked or is wood shake, slate or tile. The City's guide requires removal in those cases. Even when a layover is allowed, we usually recommend a tear-off so we can inspect the deck.",
    },
    {
      question: "Will new gutters stop my basement from flooding?",
      answer:
        "Gutters cannot stop river or sewer flooding. What they can do is collect roof water and carry it away from the foundation, which helps with seepage during heavy rain. We will tell you plainly what gutters can and cannot fix.",
    },
  ],
  nearby: ["park-ridge-il", "norridge-il", "chicago-il"],
}

/*
 * SKOKIE
 * Sources:
 * - Village of Skokie FAQ: "A replacement roof does not require a permit. This
 *   rule applies to 'tear-offs' as well as installing new roofing material.
 *   Permits are required if the size or structure of the roof is altered.
 *   Always verify that the State of Illinois has licensed your roofing
 *   contractor." https://www.skokie.org/FAQ.aspx?QID=121
 * - Village of Skokie, Building & Renovation Permits (no permit for installing
 *   siding, gutters or downspouts, roof replacement, tuckpointing; Building &
 *   Inspection Services Division): https://www.skokie.org/204/Building-Permits
 * - Village of Skokie, History of Skokie (postwar housing boom):
 *   https://www.skokie.org/485/History-of-Skokie
 * - Skokie: A Centennial History, ch. 5 (1920s lots zoned for apartments;
 *   postwar shift to single-family homes; 124 homes built in 1945 vs 1,554 in
 *   1954): http://skokiecentennialbook.com/chapters/5/
 * UNVERIFIED, client to fact-check:
 * - Specific styles: brick bungalows on 1920s lots, postwar brick ranches,
 *   Georgians and split-levels. Consistent with the history above but not
 *   stated on an official source.
 */
const skokie: TownPage = {
  slug: "skokie-il",
  image: "evening",
  name: "Skokie",
  seo: {
    title: "Roofing, Siding & Gutters in Skokie, IL | Alderline",
    description:
      "Roofing, siding, gutters and storm damage repair for Skokie's postwar brick homes and older bungalows. Inspections, photos and written estimates.",
  },
  heading: "Roofing, Siding & Gutters in Skokie, IL.",
  intro: [
    "Skokie was laid out for growth in the 1920s, then built out fast after World War II. Skokie's centennial history counts 124 new homes built in 1945 and 1,554 in 1954 alone.",
    "That means a lot of Skokie houses are close in age, built in a short window, and reaching the same points in their life together. Roofs, gutters and trim installed in the same decade tend to need attention in the same decade.",
  ],
  housing: {
    heading: "A 1950s building boom on 1920s lots",
    body: [
      "Skokie's first real estate boom in the 1920s platted lots across the village, but much of that land sat empty through the Depression. After the war, the Village shifted its focus to single-family homes, and those lots filled with brick houses in a matter of years.",
      "Today that shows up as blocks of brick bungalows, ranches, Georgians and split-levels with similar rooflines. The brick walls hold up well. The weak points are usually the roof, the wood or aluminum trim, the gutters, and any frame sections such as dormers, gables and rear additions.",
    ],
    issues: [
      {
        title: "Same-age roofs on the same block",
        text: "When neighbors' roofs went on in the same years, they wear out on a similar timeline. Granule loss, curling and brittle shingles are common once a roof is past its expected life.",
      },
      {
        title: "Aluminum trim and soffits",
        text: "Many brick homes had their wood eaves wrapped in aluminum decades ago. Loose or dented wrap lets water and pests reach the wood behind it.",
      },
      {
        title: "Siding on gables and dormers",
        text: "Brick usually stops at the eaves, and the gable ends or dormers above are clad in siding. Those small sections take the most wind and are often the first to crack or loosen.",
      },
      {
        title: "Chimney flashing",
        text: "Brick chimneys on these homes are often original. Worn counterflashing where the chimney meets the roof is a frequent source of leaks.",
      },
    ],
  },
  weather: {
    heading: "Storms, ice and wind",
    body: [
      "Skokie gets the same spring and summer thunderstorms as the rest of the Chicago area, with hail most common in May and June and damaging winds in June and July, according to the National Weather Service's Chicago office. After a storm, we check ridges, hips and roof edges, where wind lifts shingles first.",
      "In winter, the low eaves on bungalows and ranches are where ice dams form. Clean, well-pitched gutters and good attic ventilation reduce how much meltwater refreezes at the roof edge.",
    ],
  },
  permits: {
    heading: "Skokie permit rules for roofs, siding and gutters",
    body: [
      "The Village of Skokie says a replacement roof does not require a permit, including tear-offs. It also lists installing siding, gutters or downspouts among work that does not need a permit. A permit is required if the size or structure of the roof changes.",
      "The Village advises homeowners to verify that the State of Illinois has licensed their roofing contractor. Questions go to the Building & Inspection Services Division in the Community Development Department. Requirements can change and vary with project scope, so applicable requirements are reviewed before work begins.",
    ],
  },
  serviceNotes: {
    roofing:
      "We replace and repair roofs on Skokie's brick bungalows, ranches and Georgians, including chimney flashing and vent upgrades, and flat roofs on garages and commercial buildings in TPO, EPDM or torch-down modified bitumen.",
    siding:
      "On Skokie brick homes, siding work is often limited to gables, dormers and additions, and we price it that way.",
    gutters:
      "We replace older gutters with seamless gutters sized to the roof, and repair or rewrap the fascia behind them.",
    "storm-damage-restoration":
      "After a hail or wind storm, we inspect the roof, gutters and siding, and give you a photo report so you can decide whether to contact your insurance carrier.",
  },
  faqs: [
    {
      question: "Do I need a permit to replace my roof in Skokie?",
      answer:
        "According to the Village of Skokie, no. A replacement roof, including a tear-off, does not require a permit. A permit is required if the size or structure of the roof is altered. The Village does ask homeowners to confirm their roofer holds an Illinois roofing license.",
    },
    {
      question: "Do siding or gutters need a permit in Skokie?",
      answer:
        "The Village lists installing siding, gutters or downspouts as work that does not need a permit. Requirements can change, so they are reviewed before work begins.",
    },
    {
      question: "My house is brick. Do I still need siding work?",
      answer:
        "Often only in a few places: gable ends, dormers, rear additions and the trim at the eaves. We will look at those sections and tell you if anything needs replacing.",
    },
  ],
  nearby: ["chicago-il", "park-ridge-il"],
}

/*
 * NORRIDGE
 * Sources:
 * - Village of Norridge, Village History (incorporated December 4, 1948; farms
 *   displaced in the late 1940s and 1950s for homes; doubled in size in 1954;
 *   over 4,900 homes; about two square miles; sits on a moraine ridge):
 *   https://www.villageofnorridge.com/resident-information/village-history
 * - Village of Norridge, Permit Applications (Roof Permit Application listed;
 *   residential siding, soffits, windows and tuckpointing on the list of work
 *   no longer requiring a permit, updated June 19, 2024 under Sec. 38-18;
 *   contractor submits a copy of the contract with the application):
 *   https://www.villageofnorridge.com/departments/building-health-departments/permit-applications
 * - Norridge and Harwood Heights form an enclave within Chicago:
 *   https://en.wikipedia.org/wiki/Norridge,_Illinois
 * UNVERIFIED, client to fact-check:
 * - Housing stock described as mostly brick ranches, raised ranches and
 *   Georgians. Consistent with the Village history but not stated there.
 * - Whether gutter-only work needs a permit in Norridge (not listed either way).
 * - Roof permit fee seen in a search snippet ($0.10 per square foot) is not used.
 */
const norridge: TownPage = {
  slug: "norridge-il",
  image: "roofing",
  name: "Norridge",
  seo: {
    title: "Roofing, Siding & Gutters in Norridge, IL | Alderline",
    description:
      "Roofing, siding, gutters and storm repair for Norridge brick ranches and Georgians, built to Village requirements. Request an estimate from Alderline.",
  },
  heading: "Roofing, Siding & Gutters in Norridge, IL.",
  intro: [
    "Norridge and Harwood Heights form a small island of suburbs surrounded by Chicago's northwest side. Norridge was incorporated in 1948, and most of its homes were built on former farmland in the late 1940s and 1950s.",
    "With more than 4,900 homes in about two square miles, Norridge is compact and consistent. Many houses share the same basic build, and many are now due for a second or third roof, new gutters and fresh trim.",
  ],
  housing: {
    heading: "Postwar brick ranches and Georgians",
    body: [
      "The typical Norridge house is a postwar brick home: a ranch, a raised ranch or a two-story Georgian on a standard lot. Brick walls mean less siding to maintain, so the roof, eaves, soffits and gutters carry most of the upkeep.",
      "Because so much of the village went up at once, roofs and gutters on a block tend to age together. Many homes also have additions, enclosed porches or finished attics added over the decades, each with its own roof tie-in.",
    ],
    issues: [
      {
        title: "Low ranch roofs and ventilation",
        text: "Ranch attics are shallow and often short on intake vents at the soffits. Poor airflow shortens shingle life and can lead to ice dams along the eaves.",
      },
      {
        title: "Georgian hip roofs",
        text: "Two-story Georgians usually have hip roofs with several ridges. Hip and ridge caps take the most wind and are where storm damage usually shows first.",
      },
      {
        title: "Soffits and fascia",
        text: "With brick walls, the eaves are the main exposed wood on the house. Rot behind old aluminum wrap is common and needs fixing before new gutters go up.",
      },
      {
        title: "Porch and addition roofs",
        text: "Enclosed porches and rear additions often have low-slope roofs tied into the main roof. These joints are a frequent leak point on older homes.",
      },
    ],
  },
  weather: {
    heading: "Open exposure and summer wind",
    body: [
      "The Village sits on a low moraine ridge between the Chicago and Des Plaines river valleys. The National Weather Service's Chicago office notes damaging winds are most common in June and July and damaging hail in May and June, and those are the months we expect most storm calls.",
      "In winter, the long eaves on ranches see the most ice. Gutters full of fall leaves make it worse because meltwater has nowhere to drain. Cleaning and correctly pitching gutters before winter helps.",
    ],
  },
  permits: {
    heading: "Norridge Building Department permits",
    body: [
      "Permits in Norridge are handled by the Village's Building Department. The Village has a dedicated Roof Permit Application, and for contractor work it asks for a copy of the contract with the application.",
      "Under a Village update dated June 19, 2024, residential siding, soffits and windows are on the list of work that no longer requires a permit. The Village does not list gutters either way, so that should be confirmed before work begins. Requirements can change and vary with project scope, so applicable requirements are reviewed before work begins.",
    ],
  },
  serviceNotes: {
    roofing:
      "We replace roofs on Norridge ranches and Georgians, including vent upgrades for shallow attics, and flat roofs on garages and commercial buildings in TPO, EPDM or torch-down modified bitumen.",
    siding:
      "Most Norridge siding work is on gables, dormers, additions and soffits, and the Village does not require a permit for residential siding or soffits.",
    gutters:
      "We replace old gutters with seamless gutters sized for long ranch eaves and repair the fascia behind them first.",
    "storm-damage-restoration":
      "After a wind or hail storm, we assess the exterior, document visible damage with photos and written observations, and explain the repair options.",
  },
  faqs: [
    {
      question: "Do I need a permit for a new roof in Norridge?",
      answer:
        "Norridge has its own Roof Permit Application for roofing work that needs one. Current requirements should be confirmed with the Village's Building Department before work starts, and when a permit is required for our work, Alderline takes care of obtaining it.",
    },
    {
      question: "Is Norridge part of Chicago?",
      answer:
        "No. Norridge is its own village, incorporated in 1948. Together with Harwood Heights, it forms an enclave surrounded by Chicago. Permits come from the Village of Norridge, not the City of Chicago.",
    },
  ],
  nearby: ["chicago-il", "park-ridge-il", "des-plaines-il"],
}

export const townsDefaults: TownPage[] = [
  chicago,
  parkRidge,
  desPlaines,
  skokie,
  norridge,
  // Brief v2 (Dec 2026): five more markets, written in towns-new.ts
  ...newTowns,
]

export const towns: TownPage[] =
  (cms_towns as unknown as TownPage[] | null) ?? townsDefaults

export function getTown(slug: string): TownPage | undefined {
  return towns.find((town) => town.slug === (slug as TownSlug))
}
