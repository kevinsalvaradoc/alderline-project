import Link from "next/link"

const shortcuts = [
  { href: "/admin/collections/leads", title: "Leads", text: "New estimate requests from the website." },
  { href: "/admin/globals/home", title: "Home page", text: "Headline, sections and calls to action." },
  { href: "/admin/collections/projects/create", title: "Add a project", text: "Photos, scope and before/after pairs." },
  { href: "/admin/collections/reviews/create", title: "Add a review", text: "Verified reviews only, word for word." },
  { href: "/admin/globals/site-settings", title: "Site settings", text: "Phone, hours, license number, warranty." },
  { href: "/admin/globals/photo-library", title: "Photo library", text: "Swap stock placeholders for real photos." },
]

/** Dashboard welcome: the few things staff do most, and how publishing works */
export function Welcome() {
  return (
    <section className="alderline-welcome">
      <h2>Alderline website</h2>
      <p>
        Saved changes go live on the website in about two minutes. Need help? See the
        handover guide (docs/handover-guide.md).
      </p>
      <ul>
        {shortcuts.map((s) => (
          <li key={s.href}>
            <Link href={s.href}>
              <strong>{s.title}</strong>
              <span>{s.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
