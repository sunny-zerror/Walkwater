"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const GlobalImgReveal = () => {
  useGSAP(() => {

    const ctx = gsap.context(() => {

      const elements = gsap.utils.toArray("[data-img-effect]")

      elements.forEach((el) => {

        if (el.dataset.imgInitialized) return

        el.dataset.imgInitialized = "true"

        gsap.set(el, {
          opacity: 0,
          scale: 1.2,
          willChange: "transform, opacity",
        })

        gsap.to(el, {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",

          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
      })

    })

    const timeout = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 300)

    return () => {
      clearTimeout(timeout)

      document
        .querySelectorAll("[data-img-effect]")
        .forEach((el) => {
          delete el.dataset.imgInitialized
        })

      ctx.revert()
    }

  })

  return null
}

export default GlobalImgReveal