import { useEffect, useRef } from 'react'
import { Move, RotateCcw } from 'lucide-react'
import { useLanguage } from '../i18n/language.js'

const turn = 2 * Math.PI
const rings = 96
const sides = 28
const vertices = []
for (let ring = 0; ring < rings; ring++) {
  const u = turn * ring / rings
  for (let side = 0; side < sides; side++) {
    const v = turn * side / sides
    const radius = 0.71 + 0.235 * Math.cos(v)
    vertices.push([radius * Math.cos(u), radius * Math.sin(u), 0.235 * Math.sin(v),
      Math.cos(u)*Math.cos(v), Math.sin(u)*Math.cos(v), Math.sin(v)])
  }
}

// A single clock per visible canvas. A paused canvas still repaints for resizing,
// theme changes and deliberate keyboard or pointer input.
function useScene(ref, paused, paint) {
  const paintRef = useRef(paint)
  useEffect(() => { paintRef.current = paint }, [paint])
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    if (!ctx) { canvas.dataset.unavailable = 'true'; return }
    let frame = 0
    let resizeFrame = 0
    let last = 0
    let visible = true
    let width = 0
    let height = 0
    let light = false
    function draw(time, forced = false) {
      cancelAnimationFrame(frame)
      if (!width || !height) return
      if (!visible || document.hidden) { last = 0; return }
      if (forced || !last || time - last >= 1000 / 32) {
        const delta = !last || paused ? 0 : Math.min((time - last) / 1000, 0.08)
        paintRef.current(ctx, width, height, delta, light)
        last = time
      }
      if (!paused) frame = requestAnimationFrame(draw)
    }
    const refresh = () => draw(performance.now(), true)
    function resize() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75)
      const pixelWidth = Math.round(width * ratio), pixelHeight = Math.round(height * ratio)
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      refresh()
    }
    const theme = () => { light = document.documentElement.dataset.theme === 'light'; refresh() }
    const size = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(resize)
    })
    const colors = new MutationObserver(theme)
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh() })
    size.observe(canvas)
    colors.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    observer.observe(canvas)
    document.addEventListener('visibilitychange', refresh)
    canvas.addEventListener('repaint', refresh)
    theme()
    resize()
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(resizeFrame)
      size.disconnect()
      colors.disconnect()
      observer.disconnect()
      document.removeEventListener('visibilitychange', refresh)
      canvas.removeEventListener('repaint', refresh)
    }
  }, [paused, ref])
}

const channel = value => Math.max(0, Math.min(255, Math.round(value)))
function litColor(red, green, blue, strength) {
  return 'rgb('+channel(red*strength)+' '+channel(green*strength)+' '+channel(blue*strength)+')'
}

const initialPose = () => ({ pitch: 0.97, yaw: 0.16, roll: -0.79, drift: 0, vx: 0, vy: 0, aimX: 0, aimY: 0, hoverX: 0, hoverY: 0 })

export function Torus({ paused }) {
  const { t } = useLanguage()
  const canvas = useRef(null)
  const pose = useRef(null)
  const drag = useRef(null)
  useScene(canvas, paused, (ctx, width, height, dt, light) => {
    const p = pose.current ??= initialPose()
    p.drift += dt * 0.19
    p.pitch += p.vy * dt
    p.yaw += p.vx * dt
    p.vx *= Math.exp(-5 * dt)
    p.vy *= Math.exp(-5 * dt)
    const ease = 1 - Math.exp(-8 * dt)
    p.hoverX += (p.aimX - p.hoverX) * ease
    p.hoverY += (p.aimY - p.hoverY) * ease
    const pitch = p.pitch + Math.sin(p.drift) * 0.17 + p.hoverY
    const yaw = p.yaw + Math.sin(p.drift * 0.7) * 0.22 + p.hoverX
    const cosA = Math.cos(pitch), sinA = Math.sin(pitch)
    const cosB = Math.cos(yaw), sinB = Math.sin(yaw)
    const cosR = Math.cos(p.roll), sinR = Math.sin(p.roll)
    const size = Math.min(width, height) * 0.475
    const cosSpin = Math.cos(p.drift), sinSpin = Math.sin(p.drift)
    const points = vertices.map(([u,v,z,nx,ny,nz]) => {
      const x = u*cosSpin - v*sinSpin, y = u*sinSpin + v*cosSpin
      const b = y * cosA - z * sinA
      const depth = y * sinA + z * cosA
      const a = x * cosB + depth * sinB
      const c = depth * cosB - x * sinB
      const scale = size * 3.4 / (3.4 - c)
      const normalX = nx*cosSpin - ny*sinSpin
      const normalY = nx*sinSpin + ny*cosSpin
      const normalB = normalY*cosA - nz*sinA
      const normalDepth = normalY*sinA + nz*cosA
      const normalA = normalX*cosB + normalDepth*sinB
      const viewX = normalA*cosR - normalB*sinR
      const viewY = normalA*sinR + normalB*cosR
      const viewZ = normalDepth*cosB - normalX*sinB
      const key = Math.max(0, -.48*viewX - .70*viewY + .53*viewZ)
      const warm = Math.max(0, .86*viewX + .43*viewY + .25*viewZ)
      const glint = Math.pow(Math.max(0, -.30*viewX - .49*viewY + .81*viewZ), 24)
      return [width * 0.5 + (a * cosR - b * sinR) * scale, height * 0.5 + (a * sinR + b * cosR) * scale, c, key, warm, glint]
    })
    ctx.clearRect(0, 0, width, height)
    // Only the camera-facing quads are filled. Their winding changes with the
    // actual 3D orientation, giving the mesh a closed surface and an open hole.
    const faces = []
    const ringStep = width < 420 ? 2 : 1
    for (let i = 0; i < rings; i += ringStep) for (let j = 0; j < sides; j++) {
      const a = points[i*sides+j], b = points[((i+ringStep)%rings)*sides+j]
      const c = points[((i+ringStep)%rings)*sides+(j+1)%sides], d = points[i*sides+(j+1)%sides]
      const facing = (b[0]-a[0])*(d[1]-a[1]) - (b[1]-a[1])*(d[0]-a[0])
      if (facing < 0) continue
      faces.push({ a,b,c,d, depth: (a[2]+c[2])*0.5, j })
    }
    faces.sort((a,b) => a.depth - b.depth)
    ctx.lineWidth = Math.max(0.45, size / 370)
    ctx.lineJoin = 'round'
    for (const { a,b,c,d,depth,j } of faces) {
      const sweep = a[0] / width * 0.84 + a[1] / height * 0.73
      const coral = Math.min(1, 0.74*Math.exp(-Math.pow((sweep - 0.92)*9, 2)) + 0.42*a[4]*a[4])
      const sheen = (1+Math.cos(turn*j/sides - 0.28))*0.5
      const rim = Math.pow(sheen, 6)
      const keyLight = 0.34 + 0.46*a[3] + 0.26*rim + 0.18*a[4]
      const intensity = Math.min(1, keyLight + 0.13*depth)
      const red = 17 + 231*coral + rim*30 + 100*a[5]
      const green = 197 - 123*coral + rim*36 + 54*a[5]
      const blue = 246 - 135*coral
      const body = 0.038 + 0.13*sheen + 0.14*a[3] + 0.25*a[5]
      ctx.fillStyle = litColor(red,green,blue,body)
      const ink = intensity*(light ? 0.96 : 1.12) + 0.22*rim
      ctx.strokeStyle = litColor(red,green,blue,ink)
      ctx.beginPath()
      ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.lineTo(c[0],c[1]); ctx.lineTo(d[0],d[1])
      ctx.closePath(); ctx.fill(); ctx.stroke()
    }
  })
  function rotate(dx, dy) {
    const p = pose.current ??= initialPose()
    p.yaw += dx
    p.pitch += dy
    canvas.current.dispatchEvent(new Event('repaint'))
  }
  function move(event) {
    const p = pose.current ??= initialPose()
    if (drag.current?.id === event.pointerId) {
      const dx = event.clientX - drag.current.x, dy = event.clientY - drag.current.y
      const elapsed = Math.max(12, event.timeStamp - drag.current.time)
      p.vx = paused ? 0 : Math.max(-3,Math.min(3,dx * 5 / elapsed))
      p.vy = paused ? 0 : Math.max(-3,Math.min(3,dy * 5 / elapsed))
      rotate(dx * 0.012, -dy * 0.012)
      p.vy = -p.vy
      drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp }
    } else if (!paused && event.pointerType === 'mouse') {
      const rect = event.currentTarget.getBoundingClientRect()
      p.aimX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.8
      p.aimY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.55
    }
  }
  function reset() { pose.current = initialPose(); canvas.current.dispatchEvent(new Event('repaint')) }
  return <div className="torus-field">
    <svg className="torus-fallback" viewBox="0 0 220 180" role="img" aria-label={t('Wireframe torus illustration')}>
      <g transform="rotate(-42 110 90)" fill="none" stroke="currentColor">
        {[0,1,2,3,4,5,6,7].map(i => <ellipse key={i} cx="110" cy="90" rx={57+i*5} ry={17+i*5} />)}
      </g>
    </svg>
    <canvas ref={canvas} className="torus-canvas" tabIndex={0} role="group" aria-label={t('Interactive 3D torus')} aria-describedby="torus-help"
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp }
      }} onPointerMove={move} onLostPointerCapture={() => { drag.current = null }}
      onPointerLeave={() => { if (pose.current) { pose.current.aimX = 0; pose.current.aimY = 0 } }}
      onKeyDown={event => {
        const steps = { ArrowLeft: [-0.23,0], ArrowRight: [0.23,0], ArrowUp: [0,-0.23], ArrowDown: [0,0.23] }
        if (Object.hasOwn(steps,event.key)) { event.preventDefault(); rotate(...steps[event.key]) }
      }}>{t('Wireframe torus')}</canvas>
    <div className="torus-caption"><span id="torus-help"><Move size={13} /> {t('Drag or use arrow keys')}</span>
      <button type="button" aria-label={t('Reset torus orientation')} onClick={reset}><RotateCcw size={14} /></button></div>
  </div>
}

export function ParticleWave({ paused, pointer }) {
  const canvas = useRef(null)
  const clock = useRef(0)
  useScene(canvas, paused, (ctx, w, h, dt, light) => {
    clock.current += dt
    const t = clock.current * 0.46
    const columns = Math.min(208, Math.ceil(w / 5.5))
    const rows = w < 700 ? 19 : 29
    const cold = light ? '0,92,118' : '57,209,247'
    const warm = light ? '156,48,70' : '255,112,126'
    ctx.clearRect(0, 0, w, h)
    for (let row = 0; row < rows; row++) {
      const z = row / (rows - 1)
      const opacity = .19 + .49*z
      const coolInk = 'rgba('+cold+','+opacity+')', warmInk = 'rgba('+warm+','+opacity+')'
      let lastInk
      const filament = new Path2D()
      for (let col = 0; col <= columns; col++) {
        const x = col / columns
        const arc = Math.sin(x*9.2 + z*4.6 + t) * 0.12 + Math.sin(x*16 - z*2.4 - t*0.4)*0.042
        const edge = 0.44 + 2.1*Math.abs(x-0.50)
        const y = h * (0.37 + z*0.37 + arc*edge + Math.sin(x*6-z*6+t)*0.07 + (paused ? 0 : (pointer.current-0.5)*Math.sin(x*5)*0.065))
        const isWarm = Math.cos(x*10.5 + z*2.3 + t*0.37) > 0.55
        const px = x*w + Math.sin(row*.13+x*7+t)*z*w*.028
        const radius = .49 + z*z * (col%9===0 ? 1.45 : .92)
        const ink = isWarm ? warmInk : coolInk
        if (ink !== lastInk) { ctx.fillStyle = ink; lastInk = ink }
        ctx.fillRect(px,y,radius,radius)
        if (row%7===0) { if (col===0) filament.moveTo(px,y); else filament.lineTo(px,y) }
      }
      if (row%7===0) {
        ctx.lineWidth=.62
        ctx.strokeStyle='rgba('+cold+','+(.13+.16*z)+')'
        ctx.stroke(filament)
      }
    }
  })
  return <canvas className="particle-wave" ref={canvas} aria-hidden="true" />
}
