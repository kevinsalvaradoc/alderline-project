import type { TownPage } from "./types"

/**
 * Five additional town pages (brief v2, section 10). Same shape and tone as
 * towns.ts. Each page is built on general, widely documented facts about the
 * town. No permit rules, fees or ordinances are quoted: every permits section
 * tells the owner to confirm with the municipality, and says Alderline confirms
 * what applies to the job before work is scheduled.
 *
 * Note: the slugs below are not yet members of TownSlug in ./types.ts, so the
 * type union (and the Payload fields) must be extended before these entries
 * are wired into towns.ts.
 *
 * Facts relied on (client to spot-check before publishing):
 * - Niles: village bordering Chicago's northwest side; Leaning Tower of Niles
 *   replica on Touhy Avenue; Golf Mill Shopping Center; commercial corridors
 *   on Milwaukee Avenue, Touhy Avenue and Golf Road; North Branch of the
 *   Chicago River and Cook County forest preserves on its east side; much of
 *   the housing built after World War II.
 * - Glenview: former Naval Air Station Glenview, closed in the 1990s and
 *   redeveloped as The Glen; Metra stop in downtown Glenview; mix of older
 *   homes, postwar ranches and split-levels, and newer large homes.
 * - Mount Prospect: northwest Cook County village; Metra Union Pacific
 *   Northwest line through downtown; Randhurst, an early enclosed mall opened
 *   in the early 1960s and later redeveloped; large postwar growth.
 * - Arlington Heights: one of the largest villages in Illinois; downtown on
 *   the Metra Union Pacific Northwest line with mid-rise residential
 *   buildings; older homes near downtown and large postwar subdivisions.
 * - Elmhurst: a city (not a village) in DuPage County, on Chicago's near west
 *   side; Metra Union Pacific West line; Salt Creek runs through it and parts
 *   of the city have a history of flooding in heavy rain; older homes near
 *   downtown and Elmhurst University, many replaced by new construction.
 * Left out as not confirmed: incorporation years, populations, specific
 * flood years, the Elmhurst quarry flood storage details, the future of the
 * Arlington Park site, roofing material shares in Glenview, any permit or
 * licensing rule for any of these municipalities.
 */

const niles: TownPage = {
  slug: "niles-il",
  image: "gutterHome",
  name: "Niles",
  seo: {
    title: "Roofing, Siding & Gutters in Niles, IL | Alderline Exteriors",
    description:
      "Roof repairs, siding, trim and gutter work for Niles homes and commercial buildings. Contact Alderline Exteriors for a written estimate.",
  },
  heading: "Roofing, Siding & Gutters in Niles, IL.",
  intro: [
    "Alderline Exteriors repairs and replaces roofs, siding, trim and gutters on homes and commercial buildings in Niles, Illinois.",
    "Niles sits right against Chicago's northwest side. It is widely known for the half-size Leaning Tower on Touhy Avenue, but most of the village is blocks of postwar brick homes, with busy commercial strips along Milwaukee Avenue, Touhy Avenue and Golf Road.",
    "Many Niles roofs do not need replacing yet. They need a leak found, a flashing joint redone, worn trim replaced or gutters that actually drain. We start by finding out which of those you are dealing with.",
  ],
  housing: {
    heading: "Postwar brick homes and commercial strips",
    body: [
      "A large share of Niles homes went up in the years after World War II: brick ranches, raised ranches, split-levels and two-story Georgians on regular lots. The brick holds up well. The parts that wear are the roof, the wood or aluminum trim at the eaves, the siding on gables and additions, and the gutters.",
      "Along the commercial corridors, many buildings are one or two stories with flat or low-slope roofs: shopping plazas, restaurants, offices and light industrial buildings. Those roofs fail at seams, drains and rooftop equipment, not at shingles.",
    ],
    issues: [
      {
        title: "Small leaks on older roofs",
        text: "On a roof that is still mostly sound, leaks usually start at a chimney, a plumbing vent, a valley or the joint where an addition meets the main roof. A targeted repair can be the right call when the rest of the roof has life left.",
      },
      {
        title: "Tired exterior finishes",
        text: "Aluminum wrap on fascia, soffit panels and siding on gables and dormers often date from the same decades. Dents, loose panels and faded finishes let water and pests reach the wood behind them.",
      },
      {
        title: "Drainage at the foundation",
        text: "Short downspouts that empty next to the foundation send roof water toward basement walls. Extending and redirecting them is one of the simplest exterior fixes on a postwar home.",
      },
    ],
  },
  weather: {
    heading: "Summer storms and river-side trees",
    body: [
      "The National Weather Service's Chicago office reports that damaging hail is most common in May and June and damaging winds in June and July. In Niles, the mature trees on residential streets and in the forest preserves along the North Branch of the Chicago River add a second risk: limbs and heavy leaf fall that land on roofs and fill gutters.",
      "In winter, low ranch eaves and clogged gutters are where ice builds up. Meltwater that cannot drain refreezes at the edge and can back up under shingles, which is why fall gutter cleaning and a sound roof edge matter here.",
    ],
  },
  permits: {
    heading: "Permits in the Village of Niles",
    body: [
      "Permit rules for roofing, siding and gutter work are set by the Village of Niles, and they can differ between a small repair, a full replacement and a commercial building. Rules and requirements vary, so the property owner should confirm what applies with the Village.",
      "Alderline confirms what applies to the job before work is scheduled, so the scope and timing of the project account for it.",
    ],
  },
  serviceNotes: {
    roofing:
      "We repair leaks and replace roofs on Niles brick ranches, split-levels and Georgians, and maintain or replace flat roofs on commercial buildings in TPO, EPDM or torch-down modified bitumen.",
    siding:
      "On Niles brick homes, we replace worn siding on gables, dormers and additions along with the soffit, fascia and trim around it.",
    gutters:
      "We replace older gutters with seamless gutters and lay out downspouts so roof water drains away from the foundation.",
  },
  faqs: [
    {
      question: "Can you repair my roof instead of replacing it?",
      answer:
        "Often, yes. If the leak comes from one flashing joint or a damaged area and the rest of the roof is in fair shape, a repair can make sense. We inspect the roof and tell you plainly whether a repair or a replacement is the better value.",
    },
    {
      question: "Do you work on commercial buildings in Niles?",
      answer:
        "Yes. We repair and replace roofs, siding and gutters on commercial buildings, including flat and low-slope roofs on retail, office and light industrial buildings.",
    },
    {
      question: "Do you work in Niles?",
      answer:
        "We work across Chicago and the surrounding suburbs, and Niles borders the city's northwest side. Call or send a request with your address to confirm availability for your project.",
    },
  ],
  nearby: ["park-ridge-il", "skokie-il", "glenview-il"],
}

const glenview: TownPage = {
  slug: "glenview-il",
  image: "sidingVinyl",
  name: "Glenview",
  seo: {
    title: "Roofing, Siding & Gutters in Glenview, IL | Alderline Exteriors",
    description:
      "Roofing and siding materials explained for Glenview homes, from postwar ranches to newer builds. Request a written estimate from Alderline Exteriors.",
  },
  heading: "Roofing, Siding & Gutters in Glenview, IL.",
  intro: [
    "Alderline Exteriors provides roofing, siding and gutter work for residential and commercial properties in Glenview, Illinois.",
    "Glenview's houses cover a wide span of years. Older homes sit near the downtown train station, postwar ranches and split-levels fill many neighborhoods, and the former Naval Air Station has been rebuilt as The Glen, with newer homes, townhomes and shopping.",
    "With that range comes a real choice of materials. On many Glenview projects, the first conversation is which roofing and siding products suit the house, the budget and how long the owner plans to stay.",
  ],
  housing: {
    heading: "From postwar ranches to The Glen",
    body: [
      "Many Glenview neighborhoods were built out in the decades after World War II, with ranches, split-levels and two-story colonials on generous lots. Over time, a good number of these have been expanded or replaced with larger homes that have taller walls and more complex rooflines.",
      "The Glen, built on the former Naval Air Station after it closed in the 1990s, is newer still. Homes there and in other recent developments are reaching the age where original roofs, siding and gutters need their first major attention.",
    ],
    issues: [
      {
        title: "Matching materials to the house",
        text: "A low ranch, a large new home and a townhome each call for different shingle profiles, siding products and trim. Architectural asphalt shingles cover most needs, and fiber cement, vinyl, wood and metal siding each have trade-offs in cost, upkeep and look.",
      },
      {
        title: "Complex rooflines on newer homes",
        text: "Larger homes often have many valleys, dormers and walls that meet the roof. Each of those joints needs proper flashing, and they are where leaks start on otherwise healthy roofs.",
      },
      {
        title: "Siding on tall walls",
        text: "Two-story walls and gables take more wind and sun than a ranch wall. Siding that is loose, cracked or faded on the weather side usually shows it first.",
      },
    ],
  },
  weather: {
    heading: "Wind, sun and winter on larger homes",
    body: [
      "Glenview gets the same spring and summer thunderstorms as the rest of the Chicago area. Tall walls and steep, broad roof planes catch more wind, so after a storm we check ridges, rakes and the siding on the most exposed sides of the house.",
      "Sun and freeze-thaw cycles age materials differently. Dark siding and trim on south and west walls fade and move more over time, which is one reason material and color choice matter on a Glenview home.",
    ],
  },
  permits: {
    heading: "Permits in the Village of Glenview",
    body: [
      "The Village of Glenview sets its own permit rules for roofing, siding and gutter work, and requirements can depend on the scope of the project and the property. The property owner should confirm with the Village what applies, and homes in an association may also have their own rules on materials and colors.",
      "Alderline confirms what applies to the job before work is scheduled, so material choices and timing fit the requirements.",
    ],
  },
  serviceNotes: {
    roofing:
      "We help Glenview owners compare shingle options for their roof's pitch and layout, and install flat roofs on additions and commercial buildings in TPO, EPDM or torch-down modified bitumen.",
    siding:
      "We walk through vinyl, fiber cement, wood, metal and stone veneer with you and recommend what suits the house and how you plan to use it.",
    gutters:
      "We size seamless gutters and downspouts for the larger roof areas and taller eaves common on newer Glenview homes.",
  },
  faqs: [
    {
      question: "Which siding material makes sense for my Glenview home?",
      answer:
        "It depends on the house and your priorities. Vinyl costs less and needs little upkeep, fiber cement has a heavier, more traditional look, and wood or metal suit certain styles. We explain the trade-offs and give you a written estimate for the options you want to compare.",
    },
    {
      question: "My home in The Glen has an association. Does that change anything?",
      answer:
        "It can. Many associations set rules on roofing and siding colors and products. Check your association's requirements before choosing materials, and share them with us so the estimate matches.",
    },
    {
      question: "Do you work in Glenview?",
      answer:
        "We work across Chicago and the surrounding suburbs, including Glenview. Contact us with your address to confirm availability for your project.",
    },
  ],
  nearby: ["niles-il", "skokie-il", "park-ridge-il"],
}

const mountProspect: TownPage = {
  slug: "mount-prospect-il",
  image: "roofReplacement",
  name: "Mount Prospect",
  seo: {
    title:
      "Roofing, Siding & Gutters in Mount Prospect, IL | Alderline Exteriors",
    description:
      "Roof replacement, siding and gutter upgrades for Mount Prospect ranches, Cape Cods and split-levels. Request a written estimate from Alderline.",
  },
  heading: "Roofing, Siding & Gutters in Mount Prospect, IL.",
  intro: [
    "Alderline Exteriors replaces roofs and improves siding, trim and gutters on homes and commercial buildings in Mount Prospect, Illinois.",
    "Mount Prospect grew around its downtown on the Metra Union Pacific Northwest line and expanded quickly after World War II. Randhurst, which opened in the early 1960s as one of the area's first enclosed malls, is a reminder of how fast the village grew in those years.",
    "Many homes from that era are now on their second or third roof. When a roof comes off, it is a good time to deal with the ventilation, trim and gutters around it in the same project.",
  ],
  housing: {
    heading: "Postwar ranches, Cape Cods and split-levels",
    body: [
      "Much of Mount Prospect is made up of postwar ranches, Cape Cods, split-levels and bi-levels, with some older homes closer to downtown. These houses have fairly simple rooflines, but many have been reroofed more than once, and some earlier reroofs were laid over the existing shingles.",
      "The village also has apartment and condominium buildings and commercial properties along its main roads, many with flat or low-slope roofs that need a different kind of replacement.",
    ],
    issues: [
      {
        title: "Roofs past their service life",
        text: "Curling shingles, bare spots where granules have worn off and repeated small leaks are signs a roof is near the end. At that point, repeated repairs often cost more over time than a planned replacement.",
      },
      {
        title: "What is under the old roof",
        text: "On homes with more than one layer of shingles, the deck is hidden until tear-off. A full tear-off lets us check the decking and replace damaged boards before the new roof goes on.",
      },
      {
        title: "Ventilation in Cape Cods and bi-levels",
        text: "Finished upper rooms and shallow attics often lack enough intake and exhaust vents. A replacement is the right time to correct airflow, which helps shingles last and reduces ice at the eaves.",
      },
    ],
  },
  weather: {
    heading: "Hail, wind and long winters",
    body: [
      "The National Weather Service's Chicago office reports damaging hail most often in May and June and damaging winds most often in June and July. An older roof with brittle shingles is more likely to lose tabs or crack in those storms than a newer one.",
      "Long winters with repeated freeze and thaw are hard on roofs near the end of their life. Water that gets under worn shingles freezes, opens gaps and leads to leaks by spring.",
    ],
  },
  permits: {
    heading: "Permits in the Village of Mount Prospect",
    body: [
      "Roof replacement, siding and gutter work in Mount Prospect falls under the Village's permit rules, which can differ for residential and commercial properties and for different kinds of work. Rules and requirements vary, so the property owner should confirm with the Village of Mount Prospect what applies.",
      "Alderline confirms what applies to the job before work is scheduled, so the replacement plan accounts for it.",
    ],
  },
  serviceNotes: {
    roofing:
      "We replace roofs on Mount Prospect ranches, Cape Cods and split-levels with a full tear-off and deck inspection, and replace flat roofs on multifamily and commercial buildings in TPO, EPDM or torch-down modified bitumen.",
    siding:
      "We replace dated siding and the trim, soffit and fascia around it, often in the same project as a new roof.",
    gutters:
      "When a roof is replaced, we can replace the gutters at the same time so the new roof edge, drip edge and gutters work together.",
  },
  faqs: [
    {
      question: "How do I know my roof needs replacing and not just repair?",
      answer:
        "Widespread curling, granule loss, many missing shingles or leaks in more than one place usually point to replacement. A single leak at a chimney or vent on an otherwise sound roof usually does not. We inspect the roof and explain which one fits your situation.",
    },
    {
      question: "Should I replace the gutters with the roof?",
      answer:
        "If the gutters are old, sagging or pulling away from the fascia, doing them with the roof is often practical, since the roof edge is already open. If they are in good shape, we can leave them in place.",
    },
    {
      question: "Do you cover Mount Prospect?",
      answer:
        "We work across Chicago and the surrounding suburbs. Contact us with your address to confirm availability for your project in Mount Prospect.",
    },
  ],
  nearby: ["arlington-heights-il", "des-plaines-il", "park-ridge-il"],
}

const arlingtonHeights: TownPage = {
  slug: "arlington-heights-il",
  image: "evening",
  name: "Arlington Heights",
  seo: {
    title:
      "Roofing, Siding & Gutters in Arlington Heights, IL | Alderline Exteriors",
    description:
      "Roofing, siding and gutters for Arlington Heights homes, townhomes and commercial buildings. Request a written estimate from Alderline Exteriors.",
  },
  heading: "Roofing, Siding & Gutters in Arlington Heights, IL.",
  intro: [
    "Alderline Exteriors provides roofing, siding and gutter work for houses, townhomes and commercial buildings in Arlington Heights, Illinois.",
    "Arlington Heights is one of the largest villages in Illinois. Its downtown on the Metra Union Pacific Northwest line has older homes on the streets around it and mid-rise buildings near the station, and large postwar subdivisions spread out in every direction.",
    "A village that size has every kind of exterior project: a single roof on a ranch, siding on a two-story colonial, and roofs and gutters across a townhome association. We plan the work around the property and who is responsible for it.",
  ],
  housing: {
    heading: "Older homes downtown, postwar subdivisions beyond",
    body: [
      "The streets near downtown include some of the village's older houses, many with steeper roofs, porches and wood trim. Moving outward, most neighborhoods were built from the 1950s on, with ranches, split-levels and two-story colonials.",
      "Arlington Heights also has many townhome and condominium communities and a large commercial base. On those properties, roofing, siding and gutter work is often planned building by building and coordinated with a board or property manager.",
    ],
    issues: [
      {
        title: "Wood trim on older homes",
        text: "Porches, gables and eaves on older houses near downtown often have original wood trim under many coats of paint. Soft spots need to be found and fixed before new gutters or siding go on.",
      },
      {
        title: "Two-story siding",
        text: "Colonials and other two-story homes have tall walls where siding takes the most weather. Loose or cracked panels, failed caulk at windows and worn trim tend to show on the most exposed side first.",
      },
      {
        title: "Shared roofs on townhomes",
        text: "Attached homes share roof planes, gutters and downspouts. Work on one unit affects the next, so replacements are usually planned across a whole building.",
      },
    ],
  },
  weather: {
    heading: "Open suburbs and summer wind",
    body: [
      "Spring and summer thunderstorms move across the northwest suburbs with hail and strong winds. After a storm, we check for lifted or missing shingles, dents in gutters and loose siding, which are the most common signs of wind and hail damage.",
      "In winter, ice tends to build where snow melts on a warm roof and refreezes at a cold eave. Good attic ventilation and gutters that are clear and well pitched reduce how much ice forms.",
    ],
  },
  permits: {
    heading: "Permits in the Village of Arlington Heights",
    body: [
      "The Village of Arlington Heights sets permit requirements for roofing, siding and gutter work, and they can vary with the property type and the scope of work. The property owner should confirm with the Village what applies. Townhome and condominium owners should also check their association's rules.",
      "Alderline confirms what applies to the job before work is scheduled, so the project plan reflects it.",
    ],
  },
  serviceNotes: {
    roofing:
      "We repair and replace shingle roofs on Arlington Heights houses and townhome buildings, and flat roofs on commercial and multifamily buildings in TPO, EPDM or torch-down modified bitumen.",
    siding:
      "We replace siding on ranches, colonials and townhome buildings, including the trim, soffit and fascia that tie it together.",
    gutters:
      "We install seamless gutters and downspouts sized to each roof, including long runs and shared downspouts on attached buildings.",
  },
  faqs: [
    {
      question: "Can you work with our townhome association?",
      answer:
        "Yes. We can inspect, provide written estimates and plan work building by building with your board or property manager. Each owner or the association should confirm who is responsible for which parts of the exterior before work is scheduled.",
    },
    {
      question: "Can I do roofing, siding and gutters in one project?",
      answer:
        "Yes. Coordinating all three in one project means the roof edge, gutters, trim and siding are planned together instead of by separate crews at different times.",
    },
    {
      question: "Do you work in Arlington Heights?",
      answer:
        "We work across Chicago and the surrounding suburbs. Contact us with your address to confirm availability for your project in Arlington Heights.",
    },
  ],
  nearby: ["mount-prospect-il", "des-plaines-il", "glenview-il"],
}

const elmhurst: TownPage = {
  slug: "elmhurst-il",
  image: "gutters",
  name: "Elmhurst",
  seo: {
    title: "Roofing, Siding & Gutters in Elmhurst, IL | Alderline Exteriors",
    description:
      "Roofing, siding and gutters for Elmhurst homes, with a focus on moving roof water away from the house. Request a written estimate from Alderline.",
  },
  heading: "Roofing, Siding & Gutters in Elmhurst, IL.",
  intro: [
    "Alderline Exteriors provides roofing, siding and gutter work for homes and commercial buildings in Elmhurst, Illinois.",
    "Elmhurst is a city in DuPage County, west of Chicago, with a downtown on the Metra Union Pacific West line and Elmhurst University nearby. Its blocks mix older homes from the early twentieth century, postwar houses and a large number of newer homes built on lots where older houses once stood.",
    "Salt Creek runs through the city, and parts of Elmhurst have a history of flooding in heavy rain. That makes water management a big part of any exterior project here, starting with how the roof sheds water and where the downspouts send it.",
  ],
  housing: {
    heading: "Older homes, postwar houses and new construction",
    body: [
      "Neighborhoods near downtown include older frame and brick homes, such as foursquares, bungalows and period revival styles, many with porches, wood trim and steeper roofs. Farther out, postwar ranches and two-story homes are common.",
      "Many older Elmhurst homes have been replaced with larger new houses. On those blocks, a modest older home may sit next to a much bigger one, and roof water from both ends up in the same side yards.",
    ],
    issues: [
      {
        title: "Downspouts that drain toward the house",
        text: "Downspouts that end at the foundation or in a low spot send water back toward basement walls. Extensions, added downspouts and better placement move it to where the yard can carry it away.",
      },
      {
        title: "Undersized gutters on bigger roofs",
        text: "Additions and larger new homes collect more water per gutter run. Gutters and downspouts that are too small overflow in heavy rain and dump water right at the foundation.",
      },
      {
        title: "Older exteriors on frame homes",
        text: "Wood siding, trim and porch roofs on older homes need regular attention. Failed paint, soft boards and worn flashing at porch roofs let water into the walls.",
      },
    ],
  },
  weather: {
    heading: "Heavy rain, storms and winter melt",
    body: [
      "Heavy summer downpours are the main concern for many Elmhurst owners. Gutters and downspouts cannot prevent creek or sewer flooding, but sizing them for the roof and discharging water away from the house helps with the everyday heavy rain that leads to wet basements.",
      "Spring and summer storms also bring wind and hail, and winter snowmelt can refreeze at clogged gutters. Keeping gutters clear and the roof edge sound helps on both counts.",
    ],
  },
  permits: {
    heading: "Permits in the City of Elmhurst",
    body: [
      "Elmhurst is a city, so permit rules for roofing, siding and gutter work come from the City of Elmhurst. Requirements vary with the type and scope of work, and drainage changes can raise questions of their own, so the property owner should confirm with the City what applies.",
      "Alderline confirms what applies to the job before work is scheduled, so the plan for the roof, gutters and downspouts fits the requirements.",
    ],
  },
  serviceNotes: {
    roofing:
      "We repair and replace roofs on Elmhurst homes, including porch and addition roofs, and flat roofs on commercial buildings in TPO, EPDM or torch-down modified bitumen.",
    siding:
      "We replace worn siding and trim on older frame homes and postwar houses, and seal the joints where water tends to get in.",
    gutters:
      "We size seamless gutters and plan downspout locations so roof water discharges away from the foundation and neighboring homes.",
  },
  faqs: [
    {
      question: "Will new gutters keep my basement dry?",
      answer:
        "Gutters cannot stop flooding from Salt Creek or the sewer system. They can collect roof water and carry it away from the foundation, which helps with seepage during heavy rain. We will tell you plainly what gutters can and cannot fix.",
    },
    {
      question: "Where should my downspouts drain?",
      answer:
        "Away from the foundation and toward an area where water can soak in or flow off, without sending it onto a neighbor's property. We look at the yard and the roof together before recommending locations.",
    },
    {
      question: "Do you work in Elmhurst?",
      answer:
        "We work across Chicago and the surrounding suburbs, including the near west suburbs. Contact us with your address to confirm availability for your project in Elmhurst.",
    },
  ],
  nearby: ["chicago-il", "norridge-il", "park-ridge-il"],
}

export const newTowns: TownPage[] = [
  niles,
  glenview,
  mountProspect,
  arlingtonHeights,
  elmhurst,
]
