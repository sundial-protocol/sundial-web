"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./page.module.css";

// Fractions of the scene's size. page.module.css has the same resting values,
// so the scene looks right before this script runs.
const HORIZON = 0.52;
const GNOMON_X = 0.62;
const RESTING_SUN = { x: 0.8, y: 0.3 };
const EASING = 0.04;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** A sundial at the water's edge. The sun follows the pointer (or a finger), and
 * setting it brings on dusk, then night. With reduced motion it stays still. */
export default function SunsetScene({
  children,
}: {
  children: React.ReactNode;
}) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const sun = { ...RESTING_SUN };
    const target = { ...RESTING_SUN };
    let frame = 0;

    const draw = () => {
      const { width, height } = scene.getBoundingClientRect();
      const set = (name: string, value: string) =>
        scene.style.setProperty(name, value);
      set("--sun-x", `${sun.x * width}px`);
      set("--sun-y", `${sun.y * height}px`);
      set("--dusk", `${clamp01((sun.y - 0.2) / 0.28)}`);
      set("--night", `${clamp01((sun.y - HORIZON) / 0.2)}`);

      // The shadow points away from the sun and grows as the sun sinks.
      const size = Math.min(180, Math.max(96, width * 0.14));
      const base = GNOMON_X * width;
      const tipX = base - (sun.x * width - base) * 0.9 - size / 2;
      const tipY = (0.12 + clamp01(sun.y / HORIZON) * 0.3) * height;
      set(
        "--shadow",
        `polygon(${base - size}px 0, ${base}px 0, ${tipX}px ${tipY}px)`,
      );
    };

    const step = () => {
      frame = 0;
      sun.x += (target.x - sun.x) * EASING;
      sun.y += (target.y - sun.y) * EASING;
      draw();
      const settled =
        Math.abs(target.x - sun.x) + Math.abs(target.y - sun.y) < 0.0005;
      if (!settled) frame = requestAnimationFrame(step);
    };

    const follow = (event: PointerEvent) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const box = scene.getBoundingClientRect();
      target.x = clamp01((event.clientX - box.left) / box.width);
      target.y = Math.min(
        0.8,
        Math.max(0.16, (event.clientY - box.top) / box.height),
      );
      if (!frame) frame = requestAnimationFrame(step);
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(scene);
    scene.addEventListener("pointermove", follow);
    scene.addEventListener("pointerdown", follow);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.removeEventListener("pointermove", follow);
      scene.removeEventListener("pointerdown", follow);
    };
  }, []);

  return (
    <div ref={sceneRef} className={styles.scene}>
      <div aria-hidden="true">
        <div className={styles.sky}>
          <div className={styles.dusk} />
          <div className={styles.glow} />
          <div className={styles.night}>
            <div className={styles.moon} />
          </div>
          <Image
            src="/bitcoin-btc-logo.svg"
            alt=""
            className={styles.sun}
            width={96}
            height={96}
          />
          <div className={styles.gnomon} />
        </div>
        <div className={styles.water}>
          <div className={styles.reflection} />
          <div className={styles.ripples} />
          <div className={styles.shadow} />
        </div>
      </div>
      <div className={styles.text}>{children}</div>
    </div>
  );
}
