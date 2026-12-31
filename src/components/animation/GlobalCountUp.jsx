"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

// Numbers marked data-count-up count from 0 to their own text each time they scroll into view. Anything around the digits
// ("+", "%", "₹") stays as written. The final figure is in the markup, so it reads right without the animation.
const GlobalCountUp = () => {
  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const restore = gsap.utils.toArray("[data-count-up]").map((el) => {
        const text = el.textContent
        const digits = text.match(/\d[\d,]*/)?.[0]
        if (!digits) return () => {}

        const counter = { value: 0 }
        const render = () => {
          const value = Math.round(counter.value)
          el.textContent = text.replace(digits, digits.includes(",") ? value.toLocaleString("en-IN") : value)
        }
        render()

        gsap.to(counter, {
          value: Number(digits.replaceAll(",", "")),
          duration: 1.8,
          ease: "power2.out",
          onUpdate: render,
          onComplete: () => { el.textContent = text },
          scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse" },
        })
        return () => { el.textContent = text }
      })

      return () => restore.forEach((reset) => reset())
    })

    return () => mm.revert()
  })

  return null
}

export default GlobalCountUp
