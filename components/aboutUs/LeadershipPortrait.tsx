"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useState } from "react";

interface LeadershipPortraitProps {
  src: string;
  alt: string;
  roleTitle: string;
  badge: string;
}

export function LeadershipPortrait({
  src,
  alt,
  roleTitle,
  badge,
}: LeadershipPortraitProps) {
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [7, -7]);
  const rotateY = useTransform(smoothX, [0, 1], [-7, 7]);

  return (
    <div className="mx-auto max-w-md [perspective:1100px]">
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          mouseX.set(0.5);
          mouseY.set(0.5);
        }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          mouseX.set((e.clientX - rect.left) / rect.width);
          mouseY.set((e.clientY - rect.top) / rect.height);
          e.currentTarget.style.setProperty(
            "--sheen-x",
            `${e.clientX - rect.left}px`,
          );
          e.currentTarget.style.setProperty(
            "--sheen-y",
            `${e.clientY - rect.top}px`,
          );
        }}
        className="group relative aspect-[4/4.3] overflow-hidden rounded-[22px] border border-line bg-card-2 shadow-[0_16px_38px_-16px_rgba(11,25,44,0.2)] transition-shadow duration-300 will-change-transform hover:shadow-[0_28px_60px_-18px_rgba(8,111,179,0.32)]"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover object-top transition-transform duration-700 ease-brand group-hover:scale-[1.05]"
        />

        {/* Specular glass sheen following cursor */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(280px circle at var(--sheen-x, 50%) var(--sheen-y, 50%), rgba(255,255,255,0.28), transparent 65%)",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b192c]/80 via-[#0b192c]/15 to-transparent"
        />

        <motion.div
          animate={{ y: isHovered ? -3 : 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="absolute right-5 bottom-5 left-5 z-20 flex items-end justify-between gap-3"
        >
          <div>
            <span className="block text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#7dd3fc]">
              GM IT Solution
            </span>
            <span className="font-heading text-lg font-bold leading-tight text-white">
              {roleTitle}
            </span>
          </div>
          <span className="rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[0.7rem] font-semibold text-white/90 backdrop-blur-md">
            {badge}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
