"use client"

import { usePathname } from "next/navigation"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const STAGGER = 0.12
const MAX_STAGGER_STEPS = 3

// Cards marked data-card fade and rise in on scroll. Cards sharing a row (a grid row, a slider)
// follow each other; stacked cards on mobile reveal one by one.
// An optional data-card-media wrapper inside a card settles from a slight zoom at the same time.
const GlobalCardReveal = () => {
  const pathname = usePathname()

  useGSAP(() => {
    const mm = gsap.matchMedia()

    const reveal = () => {
      const cards = gsap.utils.toArray("[data-card]").filter((card) => card.offsetParent)

      // Position within the row decides how long a card waits for the ones before it
      const tops = cards.map((card) => Math.round(card.getBoundingClientRect().top))
      let step = 0

      cards.forEach((card, i) => {
        step = i > 0 && tops[i] === tops[i - 1] ? step + 1 : 0
        const at = Math.min(step, MAX_STAGGER_STEPS) * STAGGER
        const media = card.querySelectorAll("[data-card-media]")

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        })

        tl.fromTo(card, { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, at)
        if (media.length) {
          tl.fromTo(media, { scale: 1.18 }, { scale: 1, duration: 1.6, ease: "power3.out" }, at)
        }
      })
    }

    // Rows change at the md breakpoint, so each side gets its own set of reveals
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", reveal)
    mm.add("(prefers-reduced-motion: no-preference) and (max-width: 767.98px)", reveal)

    return () => mm.revert()
  }, { dependencies: [pathname], revertOnUpdate: true })

  return null
}

export default GlobalCardReveal
