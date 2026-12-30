"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { whenNear } from "@/utils/whenNear"

gsap.registerPlugin(ScrollTrigger, SplitText)

// Headings marked data-heading-effect fade in letter by letter on scroll, and ripple on hover.
// data-heading-effect="words" reveals word by word (for long headings).
const HeadingAnimation = () => {
  useGSAP(() => {
    const splits = []
    const listeners = []
    const ctx = gsap.context(() => {})
    let active = true
    let stopWatching = () => {}

    const setUp = (el) => {
      if (el.dataset.splitInitialized) return
      el.dataset.splitInitialized = "true"

      // Split into words first so chars stay grouped and lines only break between words
      const split = new SplitText(el, { type: "words,chars", wordsClass: "split-word" })
      splits.push(split)

      const byWords = el.dataset.headingEffect === "words"
      const revealTargets = byWords ? split.words : split.chars

      gsap.set(revealTargets, { opacity: 0.1 })
      gsap.to(revealTargets, {
        opacity: 1,
        duration: 1,
        stagger: byWords ? 0.15 : 0.08,
        ease: "expo.out",
        scrollTrigger: {
          trigger: el,
          // data-heading-start lets a section reveal its heading earlier
          start: el.dataset.headingStart || "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      const onMouseEnter = () => {
        if (window.innerWidth < 1020) return
        gsap.killTweensOf(split.chars)
        gsap.timeline()
          .to(split.chars, { opacity: 0.2, stagger: 0.03, duration: 0.15, ease: "power2.inOut" })
          .to(split.chars, { opacity: 1, stagger: 0.03, duration: 0.25, ease: "power2.inOut" }, 0.08)
      }
      el.addEventListener("mouseenter", onMouseEnter)
      listeners.push({ el, handler: onMouseEnter })
    }

    // Letters are measured, so wait for the font. If the page has changed by then, do nothing.
    document.fonts.ready.then(() => {
      if (active) stopWatching = whenNear(document.querySelectorAll("[data-heading-effect]"), (el) => ctx.add(() => setUp(el)))
    })

    const timeout = setTimeout(() => ScrollTrigger.refresh(), 500)

    return () => {
      active = false
      stopWatching()
      clearTimeout(timeout)
      listeners.forEach(({ el, handler }) => el.removeEventListener("mouseenter", handler))
      ctx.revert()
      splits.forEach((split) => split.revert())
      document.querySelectorAll("[data-heading-effect]").forEach((el) => delete el.dataset.splitInitialized)
    }
  })

  return null
}

export default HeadingAnimation
