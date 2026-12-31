"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const STAGGER = 0.12 // photos beside each other follow at this distance

// Photos marked data-img-effect (on SkeletonImage) fade in each time they scroll into view, one after another
// along their row. Opacity only: nothing moves. A photo still on its way keeps its skeleton and fades in on arrival.
const GlobalImgReveal = () => {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const rows = []

      // Seconds until it is this photo's turn. Rows go by position, so any grid or slider works.
      const waitInRow = (box) => {
        const { left, right, top } = box.getBoundingClientRect()
        if (left >= window.innerWidth || right <= 0) return 0 // further along a slider, out of sight

        const y = top + window.scrollY
        let row = rows.find((other) => Math.abs(other.y - y) < 8)
        if (!row) rows.push((row = { y, free: 0 }))

        const now = gsap.ticker.time
        const start = Math.max(now, row.free)
        row.free = start + STAGGER
        return start - now
      }

      // Photos that turn up at about the same moment go together, so they can start in order from left to right
      const ready = new Map()
      let batch = null
      const startBatch = () => {
        const left = (box) => box.getBoundingClientRect().left
        const queue = [...ready].sort(([a], [b]) => left(a) - left(b))
        ready.clear()
        batch = null
        queue.forEach(([box, start]) => start(waitInRow(box)))
      }

      const stops = gsap.utils.toArray("img[data-img-effect]").map((img) => {
        const box = img.parentElement
        const skeleton = box.querySelector(":scope > .skeleton")
        let inView = false
        let turn = null

        // From here the skeleton leaves with the fade, not the moment the file has arrived
        if (skeleton) skeleton.dataset.managed = ""

        const fade = gsap.timeline({ paused: true, onComplete: () => { if (skeleton) skeleton.dataset.done = "" } })
        fade.fromTo(img, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power1.out", immediateRender: true })
        if (skeleton) fade.to(skeleton, { opacity: 0, duration: 0.4 }, 0.4)

        const play = () => {
          if (!inView || !img.complete) return
          ready.set(box, (wait) => {
            turn?.kill()
            turn = gsap.delayedCall(wait, () => fade.play())
          })
          batch ??= gsap.delayedCall(0.08, startBatch)
        }
        img.addEventListener("load", play)
        img.addEventListener("error", play)

        ScrollTrigger.create({
          trigger: box,
          start: "top 90%",
          onEnter: () => {
            inView = true
            play()
          },
          onLeaveBack: () => {
            inView = false
            ready.delete(box)
            turn?.kill()
            if (skeleton) delete skeleton.dataset.done
            fade.reverse()
          },
        })

        return () => {
          turn?.kill()
          img.removeEventListener("load", play)
          img.removeEventListener("error", play)
          if (skeleton) {
            delete skeleton.dataset.managed
            delete skeleton.dataset.done
          }
        }
      })

      return () => {
        batch?.kill()
        stops.forEach((stop) => stop())
      }
    })
    return () => mm.revert()
  })

  return null
}

export default GlobalImgReveal
