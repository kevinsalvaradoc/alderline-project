# SEO keyword map

One primary search intent per page, so pages do not compete with each other. Titles and meta descriptions live in `lib/content/` next to each page's copy.

Volumes are not included yet: no keyword tool account is connected. Before launch, check volumes and difficulty in Google Keyword Planner or Semrush, and confirm the primary term for each page against them.

## Service pages

| Page | Primary intent | Secondary terms | Links to |
|---|---|---|---|
| `/` | roofing contractor Chicago | roofing siding gutters Chicago, exterior contractor Chicago | all services, service areas, resources |
| `/roofing` | roofing company Chicago | roofer Chicago, residential roofing Chicago | 3 roofing sub-pages, towns |
| `/roofing/roof-replacement` | roof replacement Chicago | new roof Chicago, asphalt shingle roof replacement, reroof Chicago | cost guide, repair, towns |
| `/roofing/roof-repair` | roof repair Chicago | roof leak repair Chicago, flashing repair, emergency roof repair | storm page, replacement |
| `/roofing/flat-roofing` | flat roof repair Chicago | flat roof replacement, two-flat roof, TPO / EPDM / modified bitumen Chicago, roof coating Chicago | shingle vs flat guide, Chicago town page |
| `/siding` | siding replacement Chicago | siding installation, vinyl, fiber cement, wood and metal siding, stone veneer Chicago | gutters, roofing |
| `/gutters` | seamless gutters Chicago | gutter replacement, gutter installation, gutter guards Chicago | roofing, siding |
| `/storm-damage-restoration` | storm damage roof repair Chicago | hail damage roof inspection, wind damage repair | storm guide, roof repair |

## Town pages (local intent)

Each town page targets "[service] [town] IL" queries, for example "roofing Park Ridge IL", "roof replacement Des Plaines", "gutters Skokie". Every page carries local housing stock, weather notes and verified permit rules, so none of them is a city-name swap.

| Page | Primary intent |
|---|---|
| `/service-areas/chicago-il` | roofing northwest side Chicago (Portage Park, Jefferson Park, Irving Park and nearby) |
| `/service-areas/park-ridge-il` | roofing Park Ridge IL |
| `/service-areas/des-plaines-il` | roofing Des Plaines IL |
| `/service-areas/skokie-il` | roofing Skokie IL |
| `/service-areas/norridge-il` | roofing Norridge IL |

**Next towns.** These are list B from the brief, waiting on client confirmation: Glenview, Northbrook, Arlington Heights, Wilmette, Mount Prospect. Each needs its own permit research before it goes live.

## Resources (informational intent)

These pages support the service pages above.

| Article | Intent | Supports |
|---|---|---|
| Roof replacement cost factors | roof replacement cost Chicago | `/roofing/roof-replacement` |
| Shingle vs flat roofs | flat roof vs shingle roof | `/roofing/flat-roofing` |
| After hail or wind damage | what to do after hail damage | `/storm-damage-restoration` |

**Next articles** (write when there is real experience to draw on):
- Ice dams on Chicago roofs
- Vinyl vs fiber cement siding
- Gutter guards: when they are worth it
- How to read a roofing estimate
- Signs your roof needs replacing

## Technical

- Canonical URL on every page.
- `sitemap.xml` covers every indexable page. Projects join it when the first real project exists.
- `robots.txt` blocks `/api/` and `/thank-you`.
- Structured data:
  - JSON-LD for RoofingContractor, Service, FAQPage, BreadcrumbList and Article on every relevant page.
  - Projects use CreativeWork.
  - Ratings markup appears only from real reviews.
- Indexing is off everywhere except the real domain (see `lib/seo.ts`).
