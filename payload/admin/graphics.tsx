/* Alderline branding for the Payload admin (login screen and nav) */

/** Full logo: standard on light, reverse on the dark admin theme */
export function Logo() {
  return (
    <span className="alderline-logo">
      {/* eslint-disable-next-line @next/next/no-img-element -- admin chrome, static brand asset */}
      <img src="/brand/alderline-logo.png" alt="Alderline Exteriors" className="alderline-logo__light" />
      {/* eslint-disable-next-line @next/next/no-img-element -- admin chrome, static brand asset */}
      <img src="/brand/alderline-logo-reverse.png" alt="Alderline Exteriors" className="alderline-logo__dark" />
    </span>
  )
}

/** Small mark for the nav and browser tab */
export function Icon() {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- admin chrome, static brand asset
    <img src="/brand/alderline-mark.png" alt="" className="alderline-icon" />
  )
}
