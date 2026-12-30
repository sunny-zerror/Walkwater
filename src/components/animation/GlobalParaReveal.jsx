"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { whenNear } from "@/utils/whenNear"

gsap.registerPlugin(ScrollTrigger, SplitText)

// Paragraphs marked data-para-effect rise into place line by line on scroll
const GlobalParaReveal = () => {
  useGSAP(() => {
    const splits = []
    const ctx = gsap.context(() => {})
    let active = true
    let stopWatching = () => {}

    const setUp = (el) => {
      if (el.dataset.splitInitialized) return
      el.dataset.splitInitialized = "true"

      splits.push(new SplitText(el, {
        type: "lines",
        linesClass: "split-line",
        // The lines keep the whole text, so screen readers need no separate label
        aria: "none",
        // Lines are measured again whenever the text changes width (resize, rotation)
        autoSplit: true,
        onSplit: (self) => {
          self.lines.forEach((line) => {
            const wrapper = document.createElement("div")
            wrapper.style.overflow = "hidden"
            line.parentNode.insertBefore(wrapper, line)
            wrapper.appendChild(line)
          })

          gsap.set(self.lines, { yPercent: 110, willChange: "transform" })

          return gsap.to(self.lines, {
            yPercent: -8,
            duration: 1,
            stagger: 0.08,
            ease: "expo.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          })
        },
      }))
    }

    // Lines are measured, so wait for the font. If the page has changed by then, do nothing.
    document.fonts.ready.then(() => {
      if (active) stopWatching = whenNear(document.querySelectorAll("[data-para-effect]"), (el) => ctx.add(() => setUp(el)))
    })

    const timeout = setTimeout(() => ScrollTrigger.refresh(), 500)

    return () => {
      active = false
      stopWatching()
      clearTimeout(timeout)
      splits.forEach((split) => split.revert())
      ctx.revert()
      document.querySelectorAll("[data-para-effect]").forEach((el) => delete el.dataset.splitInitialized)
    }
  })

  return null
}

export default GlobalParaReveal
