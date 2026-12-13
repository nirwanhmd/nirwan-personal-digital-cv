import { useEffect, useId, useRef } from 'react'
import { Antenna, CircuitBoard, Network } from 'lucide-react'

// Stable coordinates keep each ridge aligned with its shaded rock faces.
function elevation(x, layer) {
  const t = x / 800
  const peak = (center, width, height) => height * Math.max(0, 1 - Math.abs(t-center)/width)
  return 100 + 22*layer - peak(.27+layer*.027,.23,64-layer*5) - peak(.69-layer*.025,.22,52-layer*3)
    + 10*Math.sin(t*17+layer*2.8) + 5*Math.sin(t*61+layer) + 2.4*Math.sin(t*143+layer)
}
const landscape = Array.from({length:5}, (_,i) => {
  const ridge = Array.from({length:161}, (_,n) => [n*5,elevation(n*5,i)])
  const faces = ridge.filter((_,n) => n%5 === 0 && n < 159).map(([x,y]) => {
    const length = 22+9*Math.cos(x+i)
    return 'M'+x+' '+y+'l'+length+' '+(length*.52)+' -12 -3 20 21Z'
  })
  return { outline: 'M'+ridge.map(([x,y]) => x+' '+y.toFixed(1)).join('L'), faces }
})

export function Terrain() {
  const id = useId()
  return <svg className="terrain" viewBox="0 0 800 230" preserveAspectRatio="none" aria-hidden="true">
    <defs><radialGradient id={id+'-sky'} cx=".26" cy=".56" r=".67">
      <stop stopColor="var(--horizon)" stopOpacity=".78"/><stop offset=".52" stopColor="var(--air)" stopOpacity=".46"/><stop offset="1" stopColor="var(--deep)" stopOpacity=".1"/>
    </radialGradient></defs>
    <rect width="800" height="230" fill={'url(#'+id+'-sky)'} />
    <g className="sky-contours" fill="none" stroke="var(--highlight)" strokeWidth=".6">
      {[0,1,2,3,4].map(i => <path key={i} d={'M-30 '+(72+i*5)+' Q100 '+(134+i*2)+' 225 '+(78+i*2)+' T445 '+(77+i*3)+' T840 '+(72+i*3)} />)}
    </g>
    {landscape.map(({outline,faces},i) => <g key={i} className="ridge-layer" style={{'--layer':i,'--drift':(3+i*2)+'px'}}>
      <path d={outline+'V250H0Z'} className="ridge-fill" />
      <path d={faces.join(' ')} className="ridge-facets" />
      <path d={outline} className="ridge-crest" />
    </g>)}
  </svg>
}

// Orthographic projection of a radio station. Every mast brace, dish panel
// and board trace shares this plane so their endpoints remain connected.
function project(x,y,z=0) { return [235+(x-y)*1.21,155+(x+y)*.49-z*1.16] }
function points(vertices) { return vertices.map(v=>project(...v).map(n=>n.toFixed(1)).join(',')).join(' ') }
function Path({ v, ...attrs }) { return <polyline points={points(v)} fill="none" {...attrs} /> }
function Plate({ x,y,w,h,z=0,depth=5 }) {
  return <g className="art-plate">
    <polygon className="plate-front" points={points([[x,y+h,z],[x+w,y+h,z],[x+w,y+h,z-depth],[x,y+h,z-depth]])} />
    <polygon className="plate-side" points={points([[x+w,y,z],[x+w,y+h,z],[x+w,y+h,z-depth],[x+w,y,z-depth]])} />
    <polygon className="plate-top" points={points([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]])} />
  </g>
}
const mastLevels = [[0,14],[20,11],[42,8],[65,5],[89,2]]
const mastPoint = (side,width,z) => [-50+[-1,1,1,-1][side]*width,7+[-1,-1,1,1][side]*width,z]
function Mast() {
  return <g className="mast">
    <Plate x={-69} y={-14} w={39} h={40} z={2} />
    {mastLevels.slice(1).map(([z,w],i) => {
      const [prevZ,prevW]=mastLevels[i]
      return [0,1,2,3].map(side => <g key={z+'-'+side} opacity={side===0?.45:1}>
        <Path v={[mastPoint(side,prevW,prevZ),mastPoint(side,w,z),mastPoint((side+1)%4,w,z),mastPoint(side,prevW,prevZ)]} />
      </g>)
    })}
    <Path v={[[-50,7,89],[-50,7,111]]} /><circle cx={project(-50,7,111)[0]} cy={project(-50,7,111)[1]} r="2.9" className="beacon" />
  </g>
}
// A parabolic reflector tilted above the board, with a rim and radial ribs.
function dishPoint(radius, angle) {
  const u=radius*Math.cos(angle), v=radius*Math.sin(angle), depth=radius*radius/115
  return [24+u*.81+v*.28-depth*.49, 14+u*.58-v*.39+depth*.7, 41+v*.87+depth*.52]
}
function Dish() {
  const gradient = useId()
  const angles=Array.from({length:29},(_,i)=>i*Math.PI/14)
  return <g className="dish">
    <defs><linearGradient id={gradient} x1="0" x2="1" y1=".15" y2="1">
      <stop stopColor="var(--sea)" /><stop offset=".32" stopColor="var(--dish-surface)" />
      <stop offset=".53" stopColor="var(--mesa)" /><stop offset=".76" stopColor="var(--dish-surface)" /><stop offset="1" stopColor="var(--deep)" />
    </linearGradient></defs>
    <Plate x={8} y={0} w={33} h={32} z={3} />
    <Path v={[[9,4,3],[24,14,41],[38,25,3],[10,25,3],[24,14,41]]} className="dish-support" />
    <polygon points={points(angles.map(a=>dishPoint(35,a)))} fill={'url(#'+gradient+')'} />
    {[8,16,24,30,35].map(r=><Path key={r} v={angles.map(a=>dishPoint(r,a))} />)}
    {angles.slice(0,-1).map(a=><Path key={a} v={[0,8,16,24,30,35].map(r=>dishPoint(r,a))} />)}
    <Path className="dish-rim" v={angles.map(a=>dishPoint(35,a))} />
    <Path className="feed-arm" v={[dishPoint(34,.2),[9,36,63],dishPoint(34,3.8)]} />
  </g>
}
const gridLines=Array.from({length:11},(_,i)=>i*17-85)
const routes=[
  [[-49,28,1],[-49,46,1],[-27,46,1],[-27,63,1],[20,63,1]],
  [[-24,7,1],[-6,7,1],[-6,32,1],[40,32,1],[40,17,1],[66,17,1]],
  [[-50,-16,1],[-50,-44,1],[24,-44,1],[24,-25,1],[62,-25,1]],
]
export function EngineeringArt() {
  const ref=useRef(null)
  useEffect(() => {
    const art=ref.current
    const observer=new IntersectionObserver(([entry])=>{art.dataset.visible=String(entry.isIntersecting)})
    observer.observe(art)
    return ()=>observer.disconnect()
  },[])
  return <div className="engineering-art" ref={ref} aria-hidden="true">
    <svg viewBox="30 -15 410 263" fill="none" preserveAspectRatio="xMidYMid meet">
      <g className="ground-grid">{gridLines.map(x=><g key={x}><Path v={[[x,-85,0],[x,85,0]]}/><Path v={[[-85,x,0],[85,x,0]]}/></g>)}</g>
      <g className="platform"><Plate x={-81} y={-57} w={163} h={125} z={0} depth={6}/></g>
      <g className="board-traces">{routes.map((route,i)=><g key={i}><Path v={route}/><Path v={route} className="board-pulse" pathLength="100" style={{animationDelay:-i*1.7+'s'}} /></g>)}</g>
      <g className="board-components">{[-28,-14,0,14].map(x=><Plate key={x} x={x} y={-40} w={8} h={12} z={3} depth={3}/>)}</g>
      <Mast /><Dish />
      <g className="switch-bank"><Plate x={42} y={38} w={30} h={17} z={10} depth={10} />
        {[46,52,58,64].map(x=><Path key={x} v={[[x,55,6],[x+3,55,6]]}/>)}</g>
      <g className="radio-arcs" transform="translate(166 5) rotate(-10)">
        {[11,17,23].map((r,i)=><g key={r} style={{animationDelay:-i*.45+'s'}}><path d={'M'+(-r*.76)+' '+r*.7+'Q'+(-r*1.45)+' 0 '+(-r*.76)+' '+(-r*.7)}/><path d={'M'+r*.76+' '+r*.7+'Q'+r*1.45+' 0 '+r*.76+' '+(-r*.7)}/></g>)}
      </g>
      <g className="callouts"><path d="M170 58h-34l-14-14H85 M270 114h52l18-18h38 M275 202h44l16 16h21" /></g>
      <g className="engineering-nodes"><Antenna x="64" y="33" size={20}/><Network x="378" y="87" size={18}/><CircuitBoard x="357" y="209" size={18}/></g>
    </svg>
  </div>
}
