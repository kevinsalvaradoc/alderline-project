"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import type Lenis from "lenis"

type Gsap = typeof import("gsap").default
type ScrollTriggerT = typeof import("gsap/ScrollTrigger").ScrollTrigger
type SplitTextT = typeof import("gsap/SplitText").SplitText

/** Loaded after hydration so GSAP and Lenis never sit on the critical path */
let gsap: Gsap
let ScrollTrigger: ScrollTriggerT
let SplitText: SplitTextT

declare global {
  interface Window {
    __alderlineMotion?: boolean
    __lenis?: Lenis
  }
}

const EASE = "expo.out"

/**
 * One motion runtime for the whole site. Pages only declare intent with data
 * attributes; this component turns them into GSAP timelines:
 *
 * - data-reveal            fade and rise once when scrolled into view
 * - data-reveal-stagger    same for each direct child, in sequence
 * - data-split             heading lines rise out of masks (SplitText)
 * - data-image-reveal      clip-path wipe up, inner image settles from scale
 * - data-parallax="12"     scrubbed vertical drift, in percent
 * - data-dim               overlay darkens as its section scrolls away
 * - data-draw="x|y"        a rule draws itself across its section
 * - data-stack             sticky panels: earlier panels recede as the next arrives
 * - data-magnetic          pulls slightly toward a fine pointer
 * - data-scrub-text        words light up with scroll progress
 * - data-eyebrow           label hairline draws, letters close in
 * - data-chars-rise        letters rise in sequence (footer wordmark)
 * - data-step              toggles .is-active while in the reading line
 * - data-pointer           drifts against the pointer (hero photo)
 * - data-spotlight         sets --mx/--my for a pointer spotlight
 * - .marquee-track         playback speed follows scroll velocity
 *
 * Under prefers-reduced-motion nothing starts, smooth scroll stays off, and
 * every element keeps its natural, fully visible state.
 */
export function MotionRoot() {
  const pathname = usePathname()
  const [ready, setReady] = useState(false)

  // Runtime: plugins, Lenis, ticker. Once per session.
  useEffect(() => {
    const root = document.documentElement
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("motion-ready")
      return
    }
    let cleanup: (() => void) | undefined
    let cancelled = false
    // Load the motion libraries only after the page has loaded and the main
    // thread is idle, so they never compete with the first paint (LCP)
    const whenIdle = () =>
      new Promise<void>((resolve) => {
        const idle = () =>
          "requestIdleCallback" in window
            ? window.requestIdleCallback(() => resolve(), { timeout: 1200 })
            : setTimeout(resolve, 200)
        if (document.readyState === "complete") idle()
        else window.addEventListener("load", idle, { once: true })
      })
    whenIdle()
      .then(() =>
        Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("gsap/SplitText"),
          import("lenis"),
        ])
      )
      .then(([g, st, sp, l]) => {
        if (cancelled) return
        gsap = g.default
        ScrollTrigger = st.ScrollTrigger
        SplitText = sp.SplitText
        cleanup = start(l.default)
        setReady(true)
      })
      .catch(() => root.classList.remove("motion-ready"))
    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  // Scene: rebuilt for every page
  useEffect(() => {
    if (!ready) return
    if (!window.location.hash) window.__lenis?.scrollTo(0, { immediate: true })

    let ctx: gsap.Context | undefined
    const frame = requestAnimationFrame(() => {
      ctx = gsap.context(() => buildScene(document))
      ScrollTrigger.refresh()
      // The browser jumped to #hash before the scene settled the layout;
      // land on the target again (e.g. /contact#estimate from another page)
      const target = window.location.hash
        ? document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
        : null
      if (target) window.__lenis?.scrollTo(target, { immediate: true, force: true })
    })
    return () => {
      cancelAnimationFrame(frame)
      ctx?.revert()
    }
  }, [pathname, ready])

  return null
}

function start(LenisCtor: typeof Lenis) {
  const root = document.documentElement
  gsap.registerPlugin(ScrollTrigger, SplitText)
  ScrollTrigger.config({ ignoreMobileResize: true })
  window.__alderlineMotion = true
  root.classList.add("motion-ready")

  // Light smoothing: responsive enough that a trackpad never feels like it
  // is dragging behind the fingers, smooth enough to even out mouse wheels.
  // Touch keeps native scrolling.
  const lenis = new LenisCtor({
    lerp: 0.16,
    wheelMultiplier: 1,
    smoothWheel: true,
    syncTouch: false,
    // In-page #links scroll smoothly; html scroll-padding-top clears the header
    anchors: true,
  })
  window.__lenis = lenis
  lenis.on("scroll", ScrollTrigger.update)
  const tick = (time: number) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  // Late layout shifts (fonts, images) move trigger positions
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  const onLoad = () => ScrollTrigger.refresh()
  window.addEventListener("load", onLoad)

  return () => {
    window.removeEventListener("load", onLoad)
    gsap.ticker.remove(tick)
    lenis.destroy()
    window.__lenis = undefined
  }
}

function buildScene(doc: Document) {
  const once = (trigger: Element, start = "top 88%") => ({
    trigger,
    start,
    once: true,
  })

  doc.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: EASE,
      delay: Number(el.dataset.revealDelay ?? 0),
      scrollTrigger: once(el),
    })
  })

  doc.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((el) => {
    const items = Array.from(el.children)
    gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 1.1,
      ease: EASE,
      // Cap the whole cascade at about 0.6s however long the list is
      stagger: Math.min(0.09, 0.6 / Math.max(items.length, 1)),
      scrollTrigger: once(el),
    })
  })

  doc.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
    // Words rise inside masked lines, with a slight tilt that settles
    SplitText.create(el, {
      type: "lines,words",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: "visible" })
        return gsap.from(self.words, {
          yPercent: 115,
          rotate: 4,
          transformOrigin: "0% 100%",
          duration: 1.3,
          ease: EASE,
          stagger: { each: 0.035, from: "start" },
          scrollTrigger: once(el, "top 90%"),
        })
      },
    })
  })

  // Long quotes light up word by word as they scroll through the viewport
  doc.querySelectorAll<HTMLElement>("[data-scrub-text]").forEach((el) => {
    // Each word tweens a 0-1 "--lit" value; CSS mixes the theme's muted and
    // full text colors from it, so the effect follows light/dark switches
    SplitText.create(el, {
      type: "words",
      wordsClass: "scrub-word",
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: "visible" })
        return gsap.fromTo(
          self.words,
          { "--lit": 0 },
          {
            "--lit": 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              end: "bottom 50%",
              scrub: true,
            },
          }
        )
      },
    })
  })

  // Eyebrow labels: the hairline draws, then the letters close in
  doc.querySelectorAll<HTMLElement>("[data-eyebrow]").forEach((el) => {
    // Hero eyebrows animate in CSS at first paint; restarting them here would
    // hide them again and push back the largest paint
    if (el.closest(".hero-fade")) return
    const line = el.querySelector("[data-eyebrow-line]")
    const tl = gsap.timeline({ scrollTrigger: once(el, "top 92%") })
    if (line)
      tl.fromTo(
        line,
        { scaleX: 0 },
        { scaleX: 1, transformOrigin: "0% 50%", duration: 1, ease: EASE }
      )
    const text = el.querySelector("[data-eyebrow-text]")
    if (text)
      tl.fromTo(
        text,
        { opacity: 0, letterSpacing: "0.5em" },
        { opacity: 1, letterSpacing: "0.22em", duration: 1.2, ease: EASE },
        0.15
      )
  })

  // Footer wordmark: letters rise in sequence as the page ends
  doc.querySelectorAll<HTMLElement>("[data-chars-rise]").forEach((el) => {
    SplitText.create(el, {
      type: "chars",
      mask: "chars",
      onSplit(self) {
        return gsap.from(self.chars, {
          yPercent: 100,
          ease: "none",
          stagger: 0.06,
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        })
      },
    })
  })

  // Process steps light up as the drawn rule reaches them
  doc.querySelectorAll<HTMLElement>("[data-step]").forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: "top 62%",
      end: "bottom 62%",
      toggleClass: { targets: el, className: "is-active" },
    })
  })

  // Kinetic marquee: scroll speed pushes it faster, scrolling up reverses it
  doc.querySelectorAll<HTMLElement>(".marquee-track").forEach((track) => {
    const anim = track.getAnimations()[0]
    if (!anim) return
    const state = { rate: 1 }
    const apply = () => (anim.playbackRate = state.rate)
    ScrollTrigger.create({
      trigger: track,
      start: "top bottom",
      end: "bottom top",
      onUpdate(self) {
        const v = self.getVelocity()
        state.rate = gsap.utils.clamp(-6, 6, (v < 0 ? -1 : 1) * (1 + Math.abs(v) / 250))
        apply()
        gsap.to(state, {
          rate: v < 0 ? -1 : 1,
          duration: 0.9,
          ease: "power2.out",
          overwrite: true,
          onUpdate: apply,
        })
      },
    })
  })

  doc.querySelectorAll<HTMLElement>("[data-image-reveal]").forEach((el) => {
    const img = el.querySelector("img")
    const tl = gsap.timeline({ scrollTrigger: once(el, "top 92%") })
    tl.to(el, { clipPath: "inset(0% 0 0 0)", duration: 1.5, ease: EASE })
    if (img) tl.from(img, { scale: 1.22, duration: 2, ease: EASE }, 0)
  })

  doc.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const amount = Number(el.dataset.parallax || 10)
    gsap.fromTo(
      el,
      { yPercent: -amount },
      {
        yPercent: amount,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    )
  })

  doc.querySelectorAll<HTMLElement>("[data-dim]").forEach((el) => {
    gsap.to(el, {
      opacity: 0.85,
      ease: "none",
      scrollTrigger: {
        trigger: el.parentElement ?? el,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })
  })

  doc.querySelectorAll<HTMLElement>("[data-draw]").forEach((el) => {
    const axis = el.dataset.draw === "x" ? "scaleX" : "scaleY"
    gsap.fromTo(
      el,
      { [axis]: 0 },
      {
        [axis]: 1,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top 70%",
          end: "bottom 65%",
          scrub: true,
        },
      }
    )
  })

  doc.querySelectorAll<SVGPathElement>("[data-map-path]").forEach((el, i) => {
    const dashed = el.getAttribute("stroke-dasharray")
    if (dashed) {
      gsap.from(el, {
        opacity: 0,
        duration: 1.2,
        delay: 0.6,
        scrollTrigger: once(el.ownerSVGElement ?? el),
      })
      return
    }
    gsap.fromTo(
      el,
      { strokeDasharray: 1, strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        duration: 2,
        delay: i * 0.3,
        ease: "power2.inOut",
        scrollTrigger: once(el.ownerSVGElement ?? el),
      }
    )
  })

  const mm = gsap.matchMedia()
  mm.add("(min-width: 1024px)", () => {
    doc.querySelectorAll<HTMLElement>("[data-stack]").forEach((stack) => {
      const panels = Array.from(stack.children) as HTMLElement[]
      panels.forEach((panel, i) => {
        const next = panels[i + 1]
        if (!next) return
        gsap.to(panel.firstElementChild ?? panel, {
          // Scale only: fading the receding card made its text hard to read
          scale: 0.94,
          ease: "none",
          scrollTrigger: {
            trigger: next,
            start: "top bottom",
            end: "top 15%",
            scrub: true,
          },
        })
      })
    })
  })
  mm.add("(pointer: fine)", () => {
    const off: (() => void)[] = []
    doc.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
      const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" })
      const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" })
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        x((e.clientX - (r.left + r.width / 2)) * 0.22)
        y((e.clientY - (r.top + r.height / 2)) * 0.3)
      }
      const leave = () => {
        x(0)
        y(0)
      }
      el.addEventListener("pointermove", move)
      el.addEventListener("pointerleave", leave)
      off.push(() => {
        el.removeEventListener("pointermove", move)
        el.removeEventListener("pointerleave", leave)
      })
    })
    // Hero photo drifts gently against the pointer for depth
    doc.querySelectorAll<HTMLElement>("[data-pointer]").forEach((el) => {
      const x = gsap.quickTo(el, "x", { duration: 1.4, ease: "power3.out" })
      const y = gsap.quickTo(el, "y", { duration: 1.4, ease: "power3.out" })
      const host = el.closest("section") ?? el
      const move = (e: Event) => {
        const p = e as PointerEvent
        x((p.clientX / window.innerWidth - 0.5) * -24)
        y((p.clientY / window.innerHeight - 0.5) * -16)
      }
      host.addEventListener("pointermove", move)
      off.push(() => host.removeEventListener("pointermove", move))
    })

    // Spotlight that follows the pointer across cards
    doc.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        el.style.setProperty("--mx", `${e.clientX - r.left}px`)
        el.style.setProperty("--my", `${e.clientY - r.top}px`)
      }
      el.addEventListener("pointermove", move)
      off.push(() => el.removeEventListener("pointermove", move))
    })
    return () => off.forEach((f) => f())
  })
}
