"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { Activity, Cpu, Gauge, ShieldCheck, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

const orbitStyles = `
@keyframes workshop-spotlight-orbit {
  0% { transform: rotate(var(--angle, 0deg)) translateY(var(--radius, 120px)) rotate(calc(var(--angle, 0deg) * -1)); }
  100% { transform: rotate(calc(var(--angle, 0deg) + 360deg)) translateY(var(--radius, 120px)) rotate(calc(var(--angle, 0deg) * -1 - 360deg)); }
}
.workshop-orbit { --orbit-accent:#e51d2a; position:relative; display:flex; width:100%; min-height:340px; align-items:center; justify-content:center; overflow:hidden; color:#f5f5f5; }
.workshop-orbit__ring { position:absolute; width:240px; height:240px; border:1px solid rgba(255,255,255,.16); border-radius:50%; }
.workshop-orbit__center { position:relative; z-index:2; display:flex; width:150px; flex-direction:column; align-items:center; gap:8px; text-align:center; }
.workshop-orbit__feature { position:absolute; display:flex; width:176px; flex-direction:column; align-items:center; gap:8px; transition:opacity .55s ease,transform .55s ease; }
.workshop-orbit__badge { display:flex; width:44px; height:44px; align-items:center; justify-content:center; border-radius:50%; background:var(--orbit-accent); color:#fff; }
.workshop-orbit__feature-title { margin:0; color:inherit; font-size:14px; font-weight:700; }
.workshop-orbit__feature-copy { margin:0; color:rgba(255,255,255,.68); font-size:11px; line-height:1.45; }
.workshop-orbit__node { position:absolute; top:calc(50% - 20px); left:calc(50% - 20px); width:40px; height:40px; }
.workshop-orbit__node-icon { display:flex; width:40px; height:40px; align-items:center; justify-content:center; border:1px solid rgba(255,255,255,.22); border-radius:50%; background:#161719; color:#a8a8a8; transition:all .3s ease; }
.workshop-orbit__node-icon.is-active { transform:scale(1.12); border-color:var(--orbit-accent); color:#ff5862; box-shadow:0 0 0 4px rgba(229,29,42,.15); }
.workshop-orbit__invisible { visibility:hidden; }
@media(max-width:600px) { .workshop-orbit { min-height:300px; } .workshop-orbit__ring { width:208px; height:208px; } .workshop-orbit__center { width:138px; } .workshop-orbit__feature { width:156px; } }
@media(prefers-reduced-motion:reduce) { .workshop-orbit__feature,.workshop-orbit__node-icon { transition:none; } .workshop-orbit__node { animation:none!important; } }
`;

type Feature = { IconComponent: LucideIcon; title: string; description: string };
const FEATURES: Feature[] = [
  { IconComponent: Cpu, title: "Computer diagnostics", description: "Scan-based checks to help investigate reported vehicle concerns." },
  { IconComponent: Gauge, title: "EFI services", description: "Electronic fuel-injection checks and service options." },
  { IconComponent: Activity, title: "Engine performance", description: "Tuning and troubleshooting, based on the vehicle's needs." },
  { IconComponent: Wrench, title: "Workshop repairs", description: "Discuss findings and available repair steps with the team." },
  { IconComponent: ShieldCheck, title: "Clear next steps", description: "Ask the workshop to explain checks and quote before work begins." },
];
const RADIUS = 120;
const DURATION = 26;
const CYCLE_MS = 2600;

export default function OrbitingCirclesSpotlight({ className }: { className?: string }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive(prev => (prev + 1) % FEATURES.length), CYCLE_MS);
    return () => window.clearInterval(timer);
  }, []);
  const activeFeature = FEATURES[active];
  return <div className={cn("workshop-orbit", className)} aria-label="Workshop services and customer care">
    <style>{orbitStyles}</style>
    <div className="workshop-orbit__ring" aria-hidden="true" />
    <div className="workshop-orbit__center" aria-live="polite">
      {FEATURES.map((feature, index) => <div key={feature.title} className="workshop-orbit__feature" style={{ opacity: index === active ? 1 : 0, transform: `scale(${index === active ? 1 : .95})`, pointerEvents: index === active ? "auto" : "none" }}>
        <span className="workshop-orbit__badge"><feature.IconComponent size={20} aria-hidden="true" /></span>
        <p className="workshop-orbit__feature-title">{feature.title}</p>
        <p className="workshop-orbit__feature-copy">{feature.description}</p>
      </div>)}
      <div className="workshop-orbit__invisible" aria-hidden="true"><activeFeature.IconComponent size={20}/><p>{activeFeature.title}</p><p>{activeFeature.description}</p></div>
    </div>
    {FEATURES.map((feature,index) => {
      const angle = 360 / FEATURES.length * index;
      return <div key={feature.title} className="workshop-orbit__node" aria-hidden="true" style={{ "--angle":`${angle}deg`, "--radius":`${RADIUS}px`, animation:`workshop-spotlight-orbit ${DURATION}s linear infinite` } as CSSProperties}>
        <div className={cn("workshop-orbit__node-icon", index === active && "is-active")}><feature.IconComponent size={19}/></div>
      </div>;
    })}
  </div>;
}
