/**
 * Sends a clearly labelled test estimate request to a running site, to check
 * every destination: the lead list in /admin, Roofr (when configured), the
 * business inbox alert and the customer confirmation (sent to `email`).
 * Check the lead's Delivery tab in /admin for the result of each.
 *
 *   bun run test:lead https://alderlineexteriors.com
 *   bun run test:lead http://localhost:3000
 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "")

const res = await fetch(`${base}/api/estimate`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "TEST LEAD (please ignore)",
    phone: "(773) 453-4770",
    email: "support@alderlineexteriors.com",
    address: "Test only, 60634",
    propertyType: "Residential",
    services: ["Roofing", "Gutters"],
    roofType: "Roof Repair",
    contactBy: "Email",
    message: `Automated delivery test sent ${new Date().toISOString()}`,
    landingPage: "/test",
    gclid: "TEST-GCLID",
    // Past the form's too-fast spam check
    elapsedMs: 10_000,
  }),
})
const body = await res.json().catch(() => ({}))
console.log(res.status, body)
process.exit(res.ok && body.ok ? 0 : 1)

export {}
