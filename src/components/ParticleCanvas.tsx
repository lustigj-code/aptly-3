import { useRef, useEffect, useCallback } from "react"

interface Particle {
    x: number
    y: number
    homeX: number          // Origin position for spring return
    homeY: number
    vx: number
    vy: number
    radius: number
    baseOpacity: number
    depth: number           // 0.3–1.0 — affects size, speed, mouse sensitivity
    magnetism: number       // 0.5–3.0 — varied mouse response per particle
    phase: number           // Random phase offset for breathing animation
}

// ─── Configuration ────────────────────────────────────────────
const PARTICLE_COUNT = 85
const DAMPING = 0.985              // Softer friction for longer, graceful glide
const MAX_SPEED = 2.5

// Ambient drift
const DRIFT_SPEED = 0.15           // Very gentle ambient motion
const HOME_SPRING = 0.0003         // Gentle pull back toward origin

// Particle-to-particle connections
const CONNECT_DISTANCE = 150
const LINE_OPACITY_MAX = 0.3
const LINE_WIDTH = 0.6

// Mouse grab lines (mouse as node)
const GRAB_DISTANCE = 200
const GRAB_LINE_OPACITY = 0.5
const GRAB_LINE_WIDTH = 0.9

// Mouse repulsion — cubic falloff for natural feel
const REPEL_RADIUS = 160
const REPEL_STRENGTH = 0.45        // Gentler than before, cubic easing compensates

// Click shockwave
const SHOCK_RADIUS = 250
const SHOCK_STRENGTH = 4.0         // Toned down for elegance

// Smoothed mouse tracking — eliminates jitter
const MOUSE_LERP = 0.12            // How fast internal mouse follows real mouse

// Organic breathing
const BREATH_SPEED = 0.008         // Slow oscillation
const BREATH_AMOUNT = 0.15         // Subtle opacity variation

// Color
const R = 0, G = 191, B = 201

export function ParticleCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const particles = useRef<Particle[]>([])
    const rawMouse = useRef<{ x: number | null; y: number | null }>({ x: null, y: null })
    const smoothMouse = useRef<{ x: number; y: number }>({ x: -1000, y: -1000 })
    const animationId = useRef<number>(0)
    const dpr = useRef(1)
    const prefersReducedMotion = useRef(false)
    const frameCount = useRef(0)

    const initParticles = useCallback((width: number, height: number) => {
        particles.current = Array.from({ length: PARTICLE_COUNT }, () => {
            const x = Math.random() * width
            const y = Math.random() * height
            const angle = Math.random() * Math.PI * 2
            const depth = 0.3 + Math.random() * 0.7
            return {
                x, y,
                homeX: x,
                homeY: y,
                vx: Math.cos(angle) * DRIFT_SPEED * depth,
                vy: Math.sin(angle) * DRIFT_SPEED * depth,
                radius: (Math.random() * 1.8 + 0.8) * depth + 0.5,
                baseOpacity: (Math.random() * 0.3 + 0.4) * depth + 0.2,
                depth,
                magnetism: 0.5 + Math.random() * 2.5,
                phase: Math.random() * Math.PI * 2,
            }
        })
    }, [])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext("2d")
        if (!ctx) return

        dpr.current = window.devicePixelRatio || 1
        prefersReducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches

        const resize = () => {
            const rect = canvas.getBoundingClientRect()
            canvas.width = rect.width * dpr.current
            canvas.height = rect.height * dpr.current
            ctx.setTransform(dpr.current, 0, 0, dpr.current, 0, 0)
            if (particles.current.length === 0) {
                initParticles(rect.width, rect.height)
            }
        }

        resize()
        window.addEventListener("resize", resize)

        const handleMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect()
            rawMouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
        }
        const handleMouseLeave = () => {
            rawMouse.current = { x: null, y: null }
        }

        const handleClick = (e: MouseEvent) => {
            if (prefersReducedMotion.current) return
            const rect = canvas.getBoundingClientRect()
            const cx = e.clientX - rect.left
            const cy = e.clientY - rect.top

            for (const p of particles.current) {
                const dx = p.x - cx
                const dy = p.y - cy
                const dist = Math.sqrt(dx * dx + dy * dy)
                if (dist < SHOCK_RADIUS && dist > 0) {
                    const t = 1 - dist / SHOCK_RADIUS
                    const force = t * t * t   // Cubic — strong near center, gentle at edges
                    const angle = Math.atan2(dy, dx)
                    p.vx += Math.cos(angle) * force * SHOCK_STRENGTH * p.depth
                    p.vy += Math.sin(angle) * force * SHOCK_STRENGTH * p.depth
                }
            }
        }

        canvas.addEventListener("mousemove", handleMouseMove)
        canvas.addEventListener("mouseleave", handleMouseLeave)
        canvas.addEventListener("click", handleClick)

        const animate = () => {
            const rect = canvas.getBoundingClientRect()
            const w = rect.width
            const h = rect.height
            frameCount.current++

            ctx.clearRect(0, 0, w, h)

            // ─── Smooth mouse tracking ───
            const rm = rawMouse.current
            const sm = smoothMouse.current
            if (rm.x !== null && rm.y !== null) {
                sm.x += (rm.x - sm.x) * MOUSE_LERP
                sm.y += (rm.y - sm.y) * MOUSE_LERP
            } else {
                // Lerp smoothMouse off-screen when mouse leaves
                sm.x += (-1000 - sm.x) * 0.05
                sm.y += (-1000 - sm.y) * 0.05
            }

            const mx = sm.x
            const my = sm.y
            const mouseActive = rm.x !== null && rm.y !== null
            const pts = particles.current
            const time = frameCount.current

            // ─── Update particles ───
            for (let i = 0; i < pts.length; i++) {
                const p = pts[i]

                if (!prefersReducedMotion.current) {
                    // Mouse repulsion with cubic falloff
                    const dx = p.x - mx
                    const dy = p.y - my
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    const repelR = REPEL_RADIUS * p.magnetism * 0.6

                    if (dist < repelR && dist > 0) {
                        const t = 1 - dist / repelR
                        const force = t * t * t  // Cubic easing — smooth near edges
                        const angle = Math.atan2(dy, dx)
                        p.vx += Math.cos(angle) * force * REPEL_STRENGTH * p.depth
                        p.vy += Math.sin(angle) * force * REPEL_STRENGTH * p.depth
                    }

                    // Gentle spring back toward home position
                    const hx = p.homeX - p.x
                    const hy = p.homeY - p.y
                    p.vx += hx * HOME_SPRING
                    p.vy += hy * HOME_SPRING

                    // Damping
                    p.vx *= DAMPING
                    p.vy *= DAMPING

                    // Speed cap
                    const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
                    if (speed > MAX_SPEED) {
                        p.vx = (p.vx / speed) * MAX_SPEED
                        p.vy = (p.vy / speed) * MAX_SPEED
                    }

                    p.x += p.vx
                    p.y += p.vy
                }

                // Soft boundary wrapping
                if (p.x < -20) { p.x = w + 20; p.homeX = p.x }
                if (p.x > w + 20) { p.x = -20; p.homeX = p.x }
                if (p.y < -20) { p.y = h + 20; p.homeY = p.y }
                if (p.y > h + 20) { p.y = -20; p.homeY = p.y }
            }

            // ─── Draw connections (batch for performance) ───
            ctx.lineCap = "round"
            for (let i = 0; i < pts.length; i++) {
                for (let j = i + 1; j < pts.length; j++) {
                    const dx = pts[i].x - pts[j].x
                    const dy = pts[i].y - pts[j].y
                    const distSq = dx * dx + dy * dy
                    const maxDistSq = CONNECT_DISTANCE * CONNECT_DISTANCE

                    if (distSq < maxDistSq) {
                        const dist = Math.sqrt(distSq)
                        const t = 1 - dist / CONNECT_DISTANCE
                        const alpha = LINE_OPACITY_MAX * t * t  // Quadratic fade — softer edges
                        ctx.beginPath()
                        ctx.moveTo(pts[i].x, pts[i].y)
                        ctx.lineTo(pts[j].x, pts[j].y)
                        ctx.strokeStyle = `rgba(${R}, ${G}, ${B}, ${alpha})`
                        ctx.lineWidth = LINE_WIDTH * (0.5 + t * 0.5)
                        ctx.stroke()
                    }
                }
            }

            // ─── Draw mouse grab lines ───
            if (mouseActive) {
                for (let i = 0; i < pts.length; i++) {
                    const dx = mx - pts[i].x
                    const dy = my - pts[i].y
                    const distSq = dx * dx + dy * dy
                    const maxDistSq = GRAB_DISTANCE * GRAB_DISTANCE

                    if (distSq < maxDistSq) {
                        const dist = Math.sqrt(distSq)
                        const t = 1 - dist / GRAB_DISTANCE
                        const alpha = GRAB_LINE_OPACITY * t * t  // Quadratic
                        ctx.beginPath()
                        ctx.moveTo(mx, my)
                        ctx.lineTo(pts[i].x, pts[i].y)
                        ctx.strokeStyle = `rgba(${R}, ${G}, ${B}, ${alpha})`
                        ctx.lineWidth = GRAB_LINE_WIDTH * (0.5 + t * 0.5)
                        ctx.stroke()
                    }
                }
            }

            // ─── Draw particles ───
            for (let i = 0; i < pts.length; i++) {
                const p = pts[i]

                // Organic breathing — slow sin wave per particle
                const breath = Math.sin(time * BREATH_SPEED + p.phase) * BREATH_AMOUNT

                // Mouse proximity glow
                let glowFactor = 0
                if (mouseActive) {
                    const dx = p.x - mx
                    const dy = p.y - my
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    if (dist < GRAB_DISTANCE) {
                        const t = 1 - dist / GRAB_DISTANCE
                        glowFactor = t * t  // Quadratic for smooth falloff
                    }
                }

                const alpha = Math.min(p.baseOpacity + breath + glowFactor * 0.4, 1)
                const r = p.radius + glowFactor * 2

                // Main dot
                ctx.beginPath()
                ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(${R}, ${G}, ${B}, ${alpha})`
                ctx.fill()

                // Soft glow halo near mouse
                if (glowFactor > 0.25) {
                    ctx.beginPath()
                    ctx.arc(p.x, p.y, r + glowFactor * 6, 0, Math.PI * 2)
                    ctx.fillStyle = `rgba(${R}, ${G}, ${B}, ${glowFactor * 0.08})`
                    ctx.fill()
                }
            }

            // ─── Mouse cursor dot ───
            if (mouseActive) {
                ctx.beginPath()
                ctx.arc(mx, my, 2.5, 0, Math.PI * 2)
                ctx.fillStyle = `rgba(${R}, ${G}, ${B}, 0.6)`
                ctx.fill()
            }

            animationId.current = requestAnimationFrame(animate)
        }

        animationId.current = requestAnimationFrame(animate)

        return () => {
            cancelAnimationFrame(animationId.current)
            window.removeEventListener("resize", resize)
            canvas.removeEventListener("mousemove", handleMouseMove)
            canvas.removeEventListener("mouseleave", handleMouseLeave)
            canvas.removeEventListener("click", handleClick)
        }
    }, [initParticles])

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-auto"
        />
    )
}
