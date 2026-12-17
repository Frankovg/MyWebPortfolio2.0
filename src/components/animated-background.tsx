/**
 * Site-wide decorative background, built with Tailwind utilities only.
 *
 * Fixed and viewport-sized, so it never repaints with document height. Every
 * moving layer animates `transform` only (GPU-composited). Keyframes live in the
 * `@theme` block of `src/styles/globals.css` (`--animate-aurora-*`, `--animate-grid-drift`).
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background contain-strict"
    >
      {/* Aurora blobs: soft radial glows in the brand colors */}
      <div className="absolute top-[-30vmax] left-[-20vmax] size-[70vmax] bg-radial from-primary/15 to-transparent to-70% mix-blend-screen will-change-transform animate-aurora-a motion-reduce:animate-none" />
      <div className="absolute right-[-25vmax] bottom-[-35vmax] size-[65vmax] bg-radial from-secondary/10 to-transparent to-70% mix-blend-screen will-change-transform animate-aurora-b motion-reduce:animate-none" />
      <div className="absolute top-[15vmax] left-[20vmax] size-[55vmax] bg-radial from-[#1fa37f]/20 to-transparent to-70% mix-blend-screen will-change-transform animate-aurora-c motion-reduce:animate-none" />

      {/* Blueprint grid, slowly drifting down and faded out from the top */}
      <div className="absolute inset-0 mask-radial-at-top mask-radial-from-10% mask-radial-to-75%">
        <div className="absolute -inset-16 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-size-[64px_64px] will-change-transform animate-grid-drift motion-reduce:animate-none" />
      </div>

      {/* Static film grain, avoids banding in dark gradients */}
      <div className="absolute inset-0 bg-[url(/noise.svg)] opacity-[0.06] mix-blend-overlay" />

      {/* Vignette to focus the content */}
      <div className="absolute inset-0 bg-radial from-transparent from-45% to-black/55" />
    </div>
  );
}
