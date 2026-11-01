/**
 * Sends a clearly labelled test estimate request to a running site, to check
 * that leads reach the business inbox (and Roofr, when configured).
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
  }),
})
const body = await res.json().catch(() => ({}))
console.log(res.status, body)
process.exit(res.ok && body.ok ? 0 : 1)

export {}
