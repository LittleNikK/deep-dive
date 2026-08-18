import { motion, useScroll, useTransform } from "motion/react";

/**
 * Site-wide light attenuation: a fixed overlay that blue-shifts and darkens
 * continuously with scroll progress, so the whole viewport dims as you descend.
 */
export function DepthGrade() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.6, 1], [0, 0.18, 0.45, 0.72]);
  const hue = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const filter = useTransform(hue, (h) => `hue-rotate(${h}deg)`);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ opacity }}
        className="pointer-events-none fixed inset-0 z-20 bg-abyss mix-blend-multiply"
      />
      <motion.div
        aria-hidden="true"
        style={{ opacity: useTransform(scrollYProgress, [0, 1], [0.05, 0.3]), filter }}
        className="pointer-events-none fixed inset-0 z-20 bg-electric mix-blend-color"
      />
    </>
  );
}