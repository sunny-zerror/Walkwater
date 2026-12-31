"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { whenNear } from "@/utils/whenNear"

gsap.registerPlugin(ScrollTrigger, SplitText)

const LINE_DELAY = 0.12 // each line starts this long after the one above it
const REVEAL = { step: 0.05, longest: 0.8 }
const HOVER = { step: 0.03, longest: 0.5 }

// Time between two letters of a line. A long line gets less, so its last letter never starts later than `longest`
const letterGap = (line, { step, longest }) => Math.min(step, longest / line.length)

// The letters of each line, going by where the words have wrapped right now
const linesOf = (split) => {
  const lines = []
  let top = null
  split.words.forEach((word) => {
    if (top === null || Math.abs(word.offsetTop - top) > word.offsetHeight / 2) {
      top = word.offsetTop
      lines.push([])
    }
    lines.at(-1).push(...split.chars.filter((char) => word.contains(char)))
  })
  return lines.filter((line) => line.length)
}

// Headings marked data-heading-effect fade in letter by letter each time they scroll into view, and ripple on hover.
// The lines of a heading run together, each a moment after the one above it.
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

      let ripple = null

      gsap.set(split.chars, { opacity: 0.1 })
      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          // data-heading-start lets a section reveal its heading earlier
          start: el.dataset.headingStart || "top 85%",
          toggleActions: "play none none reverse",
          // The reveal runs backwards from here, so a ripple still going must not get in its way
          onLeaveBack: () => ripple?.kill(),
        },
      })
      linesOf(split).forEach((line, i) => {
        reveal.to(line, { opacity: 1, duration: 0.7, stagger: letterGap(line, REVEAL), ease: "power2.out" }, i * LINE_DELAY)
      })

      const onMouseEnter = () => {
        if (window.innerWidth < 1020 || reveal.progress() < 1) return
        ctx.add(() => {
          ripple?.kill()
          ripple = gsap.timeline()
          linesOf(split).forEach((line, i) => {
            const stagger = letterGap(line, HOVER)
            ripple
              .to(line, { opacity: 0.2, stagger, duration: 0.15, ease: "power2.inOut" }, i * LINE_DELAY)
              .to(line, { opacity: 1, stagger, duration: 0.25, ease: "power2.inOut" }, i * LINE_DELAY + 0.15)
          })
        })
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
