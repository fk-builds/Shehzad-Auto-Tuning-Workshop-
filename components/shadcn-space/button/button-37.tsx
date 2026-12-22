"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { CheckIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Phase = "idle" | "flying" | "sent";
type Puff = { id: number; x: number; y: number; size: number };
const LOOP_RADIUS = 30;
const LOOP_STEPS = 24;
const EXIT_ANGLE = -14;
const EXIT_DISTANCE = 360;
const loop = Array.from({ length: LOOP_STEPS + 1 }, (_, step) => {
  const t = (step / LOOP_STEPS) * Math.PI * 2;
  return { x: LOOP_RADIUS * Math.sin(t), y: -LOOP_RADIUS * (1 - Math.cos(t)), rotate: (-t * 180) / Math.PI };
});

function PaperPlane() {
  return <svg viewBox="0 0 24 24" className="paper-plane-icon" aria-hidden="true"><path d="M2 11.5 22 3l-5.5 18-5-6.5L2 11.5Z" className="fill-current"/><path d="m11.5 14.5 5-6.5-8 5.2" className="fill-current opacity-60"/></svg>;
}

export default function Button37({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [puffs, setPuffs] = useState<Puff[]>([]);
  const x = useMotionValue(0); const y = useMotionValue(0); const rotate = useMotionValue(0);
  const lastPuff = useRef(0); const puffId = useRef(0);
  useEffect(() => {
    if (phase !== "sent") return;
    const timer = setTimeout(() => { x.set(0); y.set(0); rotate.set(0); setPuffs([]); setPhase("idle"); }, 1600);
    return () => clearTimeout(timer);
  }, [phase, x, y, rotate]);
  useEffect(() => {
    if (phase !== "flying") return;
    return x.on("change", () => {
      const now = performance.now(); if (now - lastPuff.current < 35) return; lastPuff.current = now;
      const angle = (rotate.get() * Math.PI) / 180; const id = puffId.current++;
      setPuffs(current => [...current.slice(-28), { id, x: x.get() - Math.cos(angle) * 11, y: y.get() - Math.sin(angle) * 11, size: 6 + Math.random() * 6 }]);
    });
  }, [phase, x, y, rotate]);
  const send = async () => {
    if (phase !== "idle") return;
    if (reduce) { setPhase("sent"); return; }
    setPhase("flying");
    const options = { duration: 1.2, ease: "linear", delay: 0.25 } as const;
    await Promise.all([animate(x, loop.map(p => p.x), options), animate(y, loop.map(p => p.y), options), animate(rotate, loop.map(p => p.rotate), options)]);
    await animate(rotate, -360 + EXIT_ANGLE, { duration: 0.12, ease: "easeOut" });
    const radians = EXIT_ANGLE * Math.PI / 180; const shot = { duration: 0.55, ease: [0.5, 0, 0.9, 0.3] } as const;
    await Promise.all([animate(x, Math.cos(radians) * EXIT_DISTANCE, shot), animate(y, Math.sin(radians) * EXIT_DISTANCE, shot)]);
    setPhase("sent");
  };
  return <div className={cn("paper-plane-demo", className)}>
    <div className="paper-plane-stage">
      <div aria-hidden="true" className="paper-plane-smoke"><AnimatePresence>{puffs.map(p => <motion.span key={p.id} className="paper-plane-puff" style={{ left: p.x-p.size/2, top: p.y-p.size/2, width: p.size, height: p.size }} initial={{ opacity: .45, scale: .4 }} animate={{ opacity: 0, scale: 2.2 }} transition={{ duration: .9, ease: "easeOut" }} onAnimationComplete={() => setPuffs(current => current.filter(item => item.id !== p.id))}/>)}</AnimatePresence></div>
      <AnimatePresence mode="wait" initial={false}>{phase === "sent" ? <motion.p key="sent" className="paper-plane-sent" role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .9 }}><CheckIcon size={16}/> Sent</motion.p> : <motion.button key="send" type="button" onClick={send} disabled={phase !== "idle"} className="paper-plane-button" initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}><motion.span aria-hidden="true" className="paper-plane-button-bg" animate={phase === "flying" ? { opacity: 0, scale: .6 } : { opacity: 1, scale: 1 }} transition={{ duration: .3, delay: phase === "flying" ? .1 : 0 }}/><motion.span style={{ x, y, rotate }} className={cn("paper-plane-glyph", phase === "flying" && "is-flying")}><PaperPlane/></motion.span><motion.span className="paper-plane-label" animate={phase === "flying" ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }} transition={{ duration: .18 }}>Send</motion.span></motion.button>}</AnimatePresence>
    </div>
    <p className="paper-plane-caption">A little paper-plane animation. Press Send to watch it fly.</p>
  </div>;
}
