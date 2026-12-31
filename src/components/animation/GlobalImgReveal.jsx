"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

// Photos marked data-img-effect fade in once as they scroll into view. Opacity only: nothing moves.
const GlobalImgReveal = () => {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray("[data-img-effect]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          duration: 0.8,
          ease: "power1.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        })
      })
    })
    return () => mm.revert()
  })

  return null
}

export default GlobalImgReveal
