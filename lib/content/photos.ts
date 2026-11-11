import type { ImageAsset } from "./types"

/**
 * Alderline's own project photos (sent by the client, Nov 2026). Processed to
 * at most 2400px on the long edge with all EXIF/GPS metadata removed; files
 * live in public/images/work/. next/image serves them as AVIF/WebP.
 *
 * Alt text describes only what is visible. Towns and dates are not known for
 * these photos, so none are stated here or on the site.
 */
const w = (
  file: string,
  alt: string,
  width: number,
  height: number
): ImageAsset => ({ src: `/images/work/${file}.jpg`, alt, width, height })

export const photos = {
  ridgeSunset: w(
    "shingle-roof-ridge-sunset",
    "New charcoal asphalt shingle roof seen along the ridge at sunset, with neighboring homes and yards below",
    1600,
    1200
  ),
  ridgeAerial: w(
    "shingle-roof-ridge-aerial",
    "Gray asphalt shingle roof and ridge seen from above, with a tree-lined residential street beyond",
    1600,
    1200
  ),
  graySunset: w(
    "light-gray-shingle-roof-sunset",
    "Light gray asphalt shingle roof with a white gutter along the edge, at sunset",
    1600,
    1080
  ),
  tearOff: w(
    "roof-tear-off-to-deck",
    "Roof stripped down to the wood deck during a tear-off, ready for new underlayment and shingles",
    1600,
    1200
  ),
  newRoof: w(
    "roof-replacement-finished-shingles",
    "The same roof finished with new gray asphalt shingles, ridge cap and roof vents",
    1600,
    1200
  ),
  underlayment: w(
    "synthetic-underlayment-roof-replacement",
    "Synthetic underlayment rolled over the roof deck during a roof replacement, before the shingles go on",
    2400,
    1800
  ),
  garageRoof: w(
    "garage-shingle-roof-aerial",
    "Detached garage with a new light gray shingle roof, seen from above",
    811,
    794
  ),
  flatRoof: w(
    "flat-roof-rooftop-units",
    "Light gray flat roof on a brick building with rooftop air conditioning units, under a clear sky",
    1600,
    1200
  ),
  flatRoofDusk: w(
    "flat-roof-rooftop-units-dusk",
    "The same flat roof at dusk, with rooftop units and the parapet edge",
    1800,
    2400
  ),
  flatRoofReflective: w(
    "commercial-flat-roof-reflective-surface",
    "Commercial flat roof with a silver reflective surface, rooftop exhaust fan and satellite dishes",
    2400,
    1800
  ),
  sageHome: w(
    "sage-vinyl-siding-two-story-home",
    "Two-story home finished in sage green vinyl siding with white window trim, gutters and downspouts",
    1600,
    1200
  ),
  sageSide: w(
    "sage-vinyl-siding-side-wall",
    "Side wall of the same home in sage green vinyl siding with white-trimmed windows",
    1600,
    1200
  ),
  sageProgress: w(
    "sage-vinyl-siding-in-progress",
    "The sage green siding project in progress, with ladders and materials staged beside the house",
    1600,
    1200
  ),
  blueProgress: w(
    "blue-gray-siding-in-progress",
    "Two-story home mid-project: new blue-gray vinyl siding below, house wrap on the upper gable",
    1600,
    1200
  ),
  blueFinished: w(
    "blue-gray-vinyl-siding-finished",
    "The same two-story home finished in blue-gray vinyl siding with white window trim",
    939,
    601
  ),
  shedBefore: w(
    "shed-before-siding",
    "Backyard garage before the work: worn, damaged siding and an old door",
    1800,
    2400
  ),
  shedAfter: w(
    "shed-after-vinyl-siding",
    "The same garage after: new gray-green vinyl siding, white trim and a new white door",
    1800,
    2400
  ),
  garageSiding: w(
    "garage-tan-vinyl-siding",
    "Detached garage finished in tan vinyl siding with white trim and a white garage door",
    1600,
    1200
  ),
  wrapBrick: w(
    "siding-install-house-wrap-brick-building",
    "Installer fitting siding over house wrap on the rear wall of a brick building",
    1200,
    1600
  ),
  sidingDetail: w(
    "siding-install-detail",
    "Close view of new siding going up over house wrap beside a window, with staging along the wall",
    1200,
    1600
  ),
} satisfies Record<string, ImageAsset>
