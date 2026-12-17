"use client";

/** Pull Cord — accessible animated theme switch, adapted from the supplied MIT component. */
import { useCallback, useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

const W = 288, H = 360, AX = W / 2 + 36, AY = 116, LINKS = 12, LINK = 8.5;
const STEP = 1 / 120, GRAVITY = 1400, DAMPING = .992, MAX_SPEED = 4;
const CLICK_PULL = 22, MAX_STRETCH = 34, ITERATIONS = 10;
const REST_X = Float64Array.from({ length: LINKS + 1 }, () => AX);
const REST_Y = Float64Array.from({ length: LINKS + 1 }, (_, i) => AY + i * LINK);

function damp(distance: number, max: number) { return max * (1 - Math.exp(-distance / max)); }
function pathFor(xs: Float64Array, ys: Float64Array) {
  let d = `M${xs[0]} ${ys[0]}`;
  for (let i = 1; i < xs.length - 1; i++) d += ` Q${xs[i]} ${ys[i]} ${(xs[i] + xs[i + 1]) / 2} ${(ys[i] + ys[i + 1]) / 2}`;
  return d + ` L${xs[xs.length - 1]} ${ys[ys.length - 1]}`;
}

export interface PullCordProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  className?: string;
}

export default function PullCord({ checked: checkedProp, defaultChecked = false, onCheckedChange, label = "Light theme", className }: PullCordProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const checked = checkedProp ?? internal;
  const [grabbing, setGrabbing] = useState(false);
  const [focused, setFocused] = useState(false);
  const glowId = `pull-glow-${useId().replace(/:/g, "")}`;
  const cordRef = useRef<SVGPathElement>(null);
  const hitRef = useRef<SVGPathElement>(null);
  const beadRef = useRef<SVGGElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const sim = useRef({ xs: Float64Array.from(REST_X), ys: Float64Array.from(REST_Y), pxs: Float64Array.from(REST_X), pys: Float64Array.from(REST_Y), held: -1, tx: 0, ty: 0, raf: 0, last: 0, carry: 0, still: 0, armed: true, reduced: false });
  const latest = useRef({ checked, toggle: (next: boolean) => { if (checkedProp === undefined) setInternal(next); onCheckedChange?.(next); } });
  latest.current = { checked, toggle: (next) => { if (checkedProp === undefined) setInternal(next); onCheckedChange?.(next); } };

  const draw = useCallback(() => {
    const s = sim.current, d = pathFor(s.xs, s.ys), n = LINKS;
    cordRef.current?.setAttribute("d", d); hitRef.current?.setAttribute("d", d);
    const angle = Math.atan2(s.xs[n] - s.xs[n - 1], s.ys[n] - s.ys[n - 1]) * 180 / Math.PI;
    beadRef.current?.setAttribute("transform", `translate(${s.xs[n]} ${s.ys[n]}) rotate(${-angle})`);
  }, []);
  const frame = useCallback((now: number) => {
    const s = sim.current; s.raf = 0;
    const elapsed = s.last ? Math.min((now - s.last) / 1000, .05) : STEP; s.last = now; s.carry += elapsed;
    let moved = 0;
    while (s.carry >= STEP) {
      for (let i = 1; i <= LINKS; i++) {
        if (i === s.held) continue;
        let vx = (s.xs[i] - s.pxs[i]) * DAMPING, vy = (s.ys[i] - s.pys[i]) * DAMPING;
        const speed = Math.hypot(vx, vy); if (speed > MAX_SPEED) { vx *= MAX_SPEED / speed; vy *= MAX_SPEED / speed; }
        s.pxs[i] = s.xs[i]; s.pys[i] = s.ys[i]; s.xs[i] += vx; s.ys[i] += vy + GRAVITY * STEP * STEP; moved = Math.max(moved, Math.abs(vx) + Math.abs(vy));
      }
      if (s.held > 0) { const i = s.held; moved = Math.max(moved, Math.abs(s.tx-s.xs[i])+Math.abs(s.ty-s.ys[i])); s.pxs[i]=s.xs[i];s.pys[i]=s.ys[i];s.xs[i]=s.tx;s.ys[i]=s.ty; }
      for (let pass=0;pass<ITERATIONS;pass++) for (let i=0;i<LINKS;i++) {
        const dx=s.xs[i+1]-s.xs[i],dy=s.ys[i+1]-s.ys[i],dist=Math.hypot(dx,dy)||.001,diff=(dist-LINK)/dist;
        const aFixed=i===0||i===s.held,bFixed=i+1===s.held;if(aFixed&&bFixed)continue;
        const wa=aFixed?0:bFixed?1:.5;s.xs[i]+=dx*diff*wa;s.ys[i]+=dy*diff*wa;s.xs[i+1]-=dx*diff*(1-wa);s.ys[i+1]-=dy*diff*(1-wa);
      }
      s.carry -= STEP;
    }
    draw(); s.still=moved<.015?s.still+1:0;
    if(s.held>0||s.still<24)s.raf=requestAnimationFrame(frame);else s.last=0;
  }, [draw]);
  const wake = useCallback(() => { const s=sim.current;s.still=0;if(!s.raf)s.raf=requestAnimationFrame(frame); },[frame]);
  useEffect(() => { sim.current.reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return()=>cancelAnimationFrame(sim.current.raf); },[]);
  const point = (event: PointerEvent<SVGSVGElement>) => { const r=svgRef.current?.getBoundingClientRect();return r?{x:(event.clientX-r.left)/r.width*W,y:(event.clientY-r.top)/r.height*H}:{x:AX,y:AY}; };
  const down = (event: PointerEvent<SVGElement>) => { const s=sim.current;if(s.held>0||(event.pointerType==="mouse"&&event.button!==0))return;event.preventDefault();const p=point(event as PointerEvent<SVGSVGElement>);let nearest=LINKS,best=Infinity;for(let i=1;i<=LINKS;i++){const dist=Math.hypot(s.xs[i]-p.x,s.ys[i]-p.y);if(dist<best){best=dist;nearest=i;}}svgRef.current?.setPointerCapture(event.pointerId);s.held=nearest;s.tx=s.xs[nearest];s.ty=s.ys[nearest];s.armed=true;setGrabbing(true);wake(); };
  const move = (event: PointerEvent<SVGSVGElement>) => { const s=sim.current;if(s.held<0)return;const p=point(event),dx=p.x-AX,dy=p.y-AY,dist=Math.hypot(dx,dy)||.001,len=s.held*LINK,allowed=dist<=len?dist:len+damp(dist-len,MAX_STRETCH);s.tx=AX+dx/dist*allowed;s.ty=AY+dy/dist*allowed;const pull=dy>0?Math.max(0,allowed-len)*dy/dist:0;if(s.armed&&pull>CLICK_PULL){s.armed=false;if("vibrate" in navigator)navigator.vibrate?.(8);latest.current.toggle(!latest.current.checked);}else if(!s.armed&&pull<CLICK_PULL*.4)s.armed=true;wake(); };
  const up = () => { const s=sim.current;if(s.held<0)return;s.held=-1;setGrabbing(false);if(s.reduced){s.xs.set(REST_X);s.ys.set(REST_Y);s.pxs.set(REST_X);s.pys.set(REST_Y);draw();return;}wake(); };
  const keyToggle = () => { latest.current.toggle(!latest.current.checked);const s=sim.current;if(!s.reduced){s.pys[LINKS]=s.ys[LINKS]-5;wake();} };
  const d=pathFor(REST_X,REST_Y);
  return <div className={cn("pull-cord",checked?"is-light":"is-dark",className)}>
    <svg ref={svgRef} className={cn("pull-cord-svg",grabbing&&"is-grabbing")} viewBox={`0 0 ${W} ${H}`} role="presentation" onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up}>
      <defs><radialGradient id={glowId}><stop stopColor="#ffd36a" stopOpacity=".65"/><stop offset="1" stopColor="#ffd36a" stopOpacity="0"/></radialGradient></defs>
      <ellipse cx={W/2} cy="116" rx="68" ry="52" fill={checked?`url(#${glowId})`:"transparent"} className="pull-glow"/>
      <line x1={W/2} x2={W/2} y1="0" y2="62" className="pull-wire"/>
      <path d={`M${W/2-14} 62h28l38 50q2 4-3 4h-98q-5 0-3-4z`} className="pull-shade"/>
      <path d={`M${W/2-15} 116a15 13 0 0 0 30 0z`} className="pull-bulb"/>
      <path ref={cordRef} d={d} fill="none" className="pull-string" strokeLinecap="round"/>
      <path ref={hitRef} d={d} fill="none" stroke="transparent" strokeWidth="25" pointerEvents="stroke" onPointerDown={down} />
      <g ref={beadRef} transform={`translate(${AX} ${AY+LINKS*LINK})`} className="pull-bead" onPointerDown={down}><circle r="21" fill="transparent"/><rect x="-5" y="1" width="10" height="20" rx="5" className="pull-handle"/>{focused&&<rect x="-12" y="-4" width="24" height="31" rx="9" className="pull-focus"/>}</g>
    </svg>
    <div className="pull-caption"><b>{label}</b><span>{checked?"Light":"Dark"} · pull the cord</span></div>
    <button type="button" role="switch" aria-checked={checked} aria-label={label} className="pull-key-switch" onClick={keyToggle} onFocus={e=>setFocused(e.currentTarget.matches(":focus-visible"))} onBlur={()=>setFocused(false)} />
  </div>;
}
