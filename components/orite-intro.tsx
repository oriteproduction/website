"use client"

import { useEffect, useRef, useState } from "react"
import {
  ART_ANCHOR,
  ART_TO_VIDEO,
  EMBLEM_BOX,
  PLAY_BOX,
  PLAY_PATH,
  VIDEO_ANCHOR,
  VIDEO_SIZE,
  WORDMARK_GRADIENT,
  WORDMARK_LETTERS,
  WORDMARK_X,
} from "./orite-intro-geometry"

// ASSUMPTION: the files are in /public/intro. If v0 hosts them elsewhere, change only these.
const ASSETS = {
  video: "/intro/orite-intro.mp4",
  poster: "/intro/orite-intro-poster.jpg",
  emblem: "/intro/orite-emblem.webp",
  play: "/intro/orite-play.webp",
}
// ASSUMPTION: the homepage lives at "/".
const HOME_PATH = "/"

// Video limits, in milliseconds. Past any of them the live site is shown straight away.
const PAGE_LIMIT = 4500 // counted from the start of the page load, video must be playing by now
const START_LIMIT = 2500 // counted from play(), video must be playing by now
const STALL_LIMIT = 1000 // playing video has stopped moving
const TOTAL_LIMIT = 9000 // nothing may keep the overlay up longer than this

// Finishing timeline, in milliseconds after the video's last frame (0 = 4.00 s).
const T = { match: 120, letters: 300, open: 1000, opened: 1220, zoom: 1080, end: 1920 }

// Lives for one page load. A refresh resets it; re-renders and in-site navigation do not.
let claimed = false

function shouldPlay() {
  if (typeof window === "undefined") return true // server: overlay is in the first HTML
  if (claimed) return false
  // Only when the browser loaded the homepage itself, not when it arrived from an internal page.
  const nav = performance.getEntriesByType("navigation")[0]
  const landed = nav?.name ? new URL(nav.name).pathname : window.location.pathname
  return (landed.replace(/\/+$/, "") || "/") === HOME_PATH
}

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (a: number, b: number, v: number) => {
  const x = clamp((v - a) / (b - a))
  return x * x * (3 - 2 * x)
}

// The stage is the 16:9 video box. It covers the screen, except where that would make the
// emblem wider than 56% of the screen or push the wordmark off it (phones, very wide screens).
// There it is contained on black and its open edges are feathered so no rectangle shows.
const CSS = `
.orite-intro{position:fixed;inset:0;z-index:2147483000;overflow:hidden;background:#000;touch-action:none;animation:orite-intro-failsafe 0s linear 5s forwards}
.orite-intro[data-live]{animation:none}
.orite-intro-stage{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);aspect-ratio:16/9;width:min(max(100vw,177.78vh),224vw,266.67vh)}
.orite-intro-stage video{display:block;width:100%;height:100%;object-fit:fill;background:#000}
.orite-intro-stage::after{content:"";position:absolute;inset:-1px;pointer-events:none}
@media (max-aspect-ratio:79/100){.orite-intro-stage::after{background:linear-gradient(#000 1%,transparent 18%,transparent 82%,#000 99%)}}
@media (min-aspect-ratio:267/100){.orite-intro-stage::after{background:linear-gradient(90deg,#000 1%,transparent 18%,transparent 82%,#000 99%)}}
.orite-intro canvas{position:absolute;left:0;top:0;opacity:0}
@keyframes orite-intro-failsafe{to{visibility:hidden}}
@media (prefers-reduced-motion:reduce){.orite-intro{display:none}}
`

export function OriteIntro() {
  const [show, setShow] = useState(shouldPlay)
  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!show) return
    claimed = true
    const root = rootRef.current
    const stage = stageRef.current
    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!root || !stage || !video || !canvas || !ctx) {
      setShow(false)
      return
    }
    if (!document.hidden && performance.now() > PAGE_LIMIT) {
      setShow(false) // the CSS failsafe is already showing the page; leave it that way
      return
    }
    root.dataset.live = "" // scripts are running, so the CSS failsafe is not needed

    const off = new AbortController()
    const on = { signal: off.signal }
    const html = document.documentElement
    const oldOverflow = html.style.overflow
    const oldPadding = html.style.paddingRight
    let locked = false
    let done = false
    let raf = 0
    let watchdog = 0
    let fade = 0

    const lock = () => {
      const bar = window.innerWidth - html.clientWidth
      html.style.overflow = "hidden"
      if (bar > 0) html.style.paddingRight = `${bar}px`
      locked = true
    }
    const unlock = () => {
      if (!locked) return
      html.style.overflow = oldOverflow
      html.style.paddingRight = oldPadding
      locked = false
    }
    const cleanup = () => {
      off.abort()
      cancelAnimationFrame(raf)
      clearInterval(watchdog)
      clearTimeout(fade)
      unlock()
    }
    // now = true removes the overlay at once; otherwise it fades quickly to the live page.
    const finish = (now = false) => {
      if (done) return
      done = true
      cleanup()
      video.pause()
      if (now) return setShow(false)
      root.style.pointerEvents = "none"
      root.style.transition = "opacity 200ms linear"
      root.style.opacity = "0"
      fade = window.setTimeout(() => setShow(false), 220)
    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (motion.matches) {
      finish(true)
      return cleanup
    }

    // ---- artwork -------------------------------------------------------------
    const load = (src: string) => {
      const img = new Image()
      img.src = src
      return img
    }
    const emblem = load(ASSETS.emblem)
    const play = load(ASSETS.play)
    const ready = (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
    const hole = new Path2D(PLAY_PATH)
    const letters = WORDMARK_LETTERS.map((d) => new Path2D(d))
    const gold = ctx.createLinearGradient(WORDMARK_X[0], 0, WORDMARK_X[1], 0)
    WORDMARK_GRADIENT.forEach(([at, colour]) => gold.addColorStop(at, colour))

    // ---- layout: everything is measured from the real video box ----------------
    let dpr = 1
    let scale = 1 // screen pixels per video pixel
    let ax = 0 // triangle's optical centre on screen
    let ay = 0
    let maxZoom = 26
    let w = 0
    let h = 0
    let seen = ""
    const measure = () => {
      const size = `${window.innerWidth}x${window.innerHeight}`
      if (size === seen) return // the scrollbar returning is not a resize
      seen = size
      const box = stage.getBoundingClientRect()
      w = root.clientWidth
      h = root.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      scale = box.width / VIDEO_SIZE.w
      ax = box.left + VIDEO_ANCHOR.x * scale
      ay = box.top + VIDEO_ANCHOR.y * scale
      // Smallest zoom at which all four corners are inside the play path, plus a margin.
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      const corners = [[0, 0], [w, 0], [0, h], [w, h]]
      const clear = (z: number) =>
        corners.every(([x, y]) => {
          const k = scale * ART_TO_VIDEO * z
          return ctx.isPointInPath(hole, ART_ANCHOR.x + (x - ax) / k, ART_ANCHOR.y + (y - ay) / k)
        })
      maxZoom = 1
      while (maxZoom < 400 && !clear(maxZoom)) maxZoom *= 1.03
      maxZoom *= 1.1
    }

    // ---- the finishing layer: black, emblem, wordmark, and the opening ----------
    const draw = (ms: number) => {
      const open = smooth(T.open, T.opened, ms)
      const x = clamp((ms - T.zoom) / (T.end - T.zoom))
      const zoom = Math.exp(Math.log(maxZoom) * Math.pow(x, 1.9))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalCompositeOperation = "source-over"
      ctx.globalAlpha = 1
      ctx.fillStyle = "#000"
      ctx.fillRect(0, 0, w, h)

      const k = scale * ART_TO_VIDEO * zoom
      ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * (ax - ART_ANCHOR.x * k), dpr * (ay - ART_ANCHOR.y * k))
      ctx.imageSmoothingQuality = "high"
      ctx.drawImage(emblem, ...EMBLEM_BOX)
      if (open < 1) ctx.drawImage(play, ...PLAY_BOX)
      if (open > 0) {
        // The gold fill leaves exactly as the live page appears through the same path.
        ctx.globalCompositeOperation = "destination-out"
        ctx.globalAlpha = open
        ctx.fill(hole)
        ctx.globalCompositeOperation = "source-over"
        // A thin gold edge keeps the triangle readable over a dark hero, then goes.
        const rim = open * (1 - smooth(1350, 1620, ms))
        if (rim > 0) {
          ctx.save()
          ctx.clip(hole)
          ctx.globalAlpha = rim
          ctx.strokeStyle = "#dc9e40"
          ctx.lineWidth = 5
          ctx.stroke(hole)
          ctx.restore()
        }
      }

      const letterFade = 1 - open
      if (letterFade > 0) {
        ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * (ax - VIDEO_ANCHOR.x * scale), dpr * (ay - VIDEO_ANCHOR.y * scale))
        ctx.fillStyle = gold
        letters.forEach((path, i) => {
          const from = (i / letters.length) * 0.35 * T.letters
          ctx.globalAlpha = smooth(from, from + 0.65 * T.letters, ms) * letterFade
          ctx.fill(path)
        })
      }
      ctx.globalAlpha = 1
    }

    let clock = -1
    const finale = (now: number) => {
      if (done) return
      try {
        if (clock < 0) clock = now
        const ms = now - clock
        draw(ms)
        canvas.style.opacity = String(clamp(ms / T.match))
        if (ms >= T.match) {
          // The canvas now matches the held frame exactly, so the video can go.
          stage.style.visibility = "hidden"
          root.style.background = "transparent"
        }
        // Scrolling comes back while the page is still covered, so nothing is seen to shift.
        if (ms >= T.open) unlock()
        if (ms >= T.end) return finish(true)
        raf = requestAnimationFrame(finale)
      } catch {
        finish()
      }
    }

    // ---- playback --------------------------------------------------------------
    let handedOver = false
    let startedAt = 0
    let startBy = 0
    const openedInBackground = document.hidden
    let lastTime = -1
    let lastMove = 0
    let endedAt = 0
    const handOver = () => {
      if (handedOver || done) return
      endedAt ||= performance.now()
      if (!ready(emblem) || !ready(play)) return // watchdog retries briefly
      handedOver = true
      raf = requestAnimationFrame(finale)
    }
    const begin = () => {
      if (startedAt || done) return
      startedAt = lastMove = performance.now()
      startBy = openedInBackground ? startedAt + START_LIMIT : Math.min(startedAt + START_LIMIT, PAGE_LIMIT)
      if (video.error || startedAt >= startBy) return finish()
      video.muted = true // React can omit the attribute; browsers need it to allow autoplay
      video.defaultMuted = true
      if (video.ended) return handOver()
      video.play().catch((error: DOMException) => {
        if (error?.name !== "AbortError") finish() // autoplay blocked, or file unusable
      })
      watchdog = window.setInterval(() => {
        const now = performance.now()
        if (video.currentTime !== lastTime) {
          lastTime = video.currentTime
          lastMove = now
        }
        if (now - startedAt > TOTAL_LIMIT) return finish()
        if (handedOver) return
        if (endedAt) {
          handOver()
          if (!handedOver && now - endedAt > 600) finish()
          return
        }
        if (now > (video.currentTime > 0 ? lastMove + STALL_LIMIT : startBy)) finish()
      }, 100)
    }

    video.addEventListener("ended", handOver, on)
    video.addEventListener("error", () => finish(), on)
    emblem.addEventListener("error", () => finish(), on)
    play.addEventListener("error", () => finish(), on)
    motion.addEventListener("change", () => finish(), on)
    window.addEventListener("resize", measure, on)
    window.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape" || e.key === "Tab") finish() // Tab: keyboard users go to the page
        else if ([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) e.preventDefault()
      },
      on,
    )
    const still = (e: Event) => e.preventDefault()
    root.addEventListener("wheel", still, { ...on, passive: false })
    root.addEventListener("touchmove", still, { ...on, passive: false })
    document.addEventListener(
      "visibilitychange",
      () => {
        if (!document.hidden) begin() // opened in a background tab: start when first seen
        else if (startedAt) finish(true) // left mid-intro: do not resume later
      },
      on,
    )

    lock()
    measure()
    if (!document.hidden) begin()
    return () => {
      done = true
      cleanup()
    }
  }, [show])

  if (!show) return null
  return (
    <div ref={rootRef} className="orite-intro" aria-hidden="true">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: ".orite-intro{display:none}" }} />
      </noscript>
      <div ref={stageRef} className="orite-intro-stage">
        <video
          ref={videoRef}
          src={ASSETS.video}
          poster={ASSETS.poster}
          width={VIDEO_SIZE.w}
          height={VIDEO_SIZE.h}
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
        />
      </div>
      <canvas ref={canvasRef} />
    </div>
  )
}
