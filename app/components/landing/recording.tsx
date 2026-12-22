import { type ReactNode, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

/**
 * A recording of the extension in public/media/: `<name>.webm`, `<name>.mp4`
 * and its first frame, `<name>.webp`, used as the poster.
 */
export interface Clip {
  name: string;
  alt: string;
  width: number;
  height: number;
}

/** False on the server and with reduced motion: then only the poster is shown. */
function useMotion() {
  const [motion, setMotion] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMotion(!query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return motion;
}

/** True once the element comes near the viewport: videos below the fold are not downloaded before. */
function useNearViewport<T extends Element>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || near) return;
    if (!('IntersectionObserver' in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setNear(true);
      },
      { rootMargin: '300px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [near]);
  return [ref, near] as const;
}

/**
 * A muted loop of a recording, or its poster when motion is reduced. If the
 * video cannot play, `fallback` is shown instead when there is one.
 */
export function Recording({
  clip,
  className,
  fallback,
}: {
  clip: Clip;
  className?: string;
  fallback?: ReactNode;
}) {
  const motion = useMotion();
  const [ref, near] = useNearViewport<HTMLImageElement>();
  const [failed, setFailed] = useState(false);
  const poster = `/media/${clip.name}.webp`;
  const classes = cn('block h-auto w-full rounded-xl border border-white/10 bg-[#1f1f1f]', className);

  if (failed && fallback) {
    return <>{fallback}</>;
  }
  if (!motion || !near) {
    return (
      <img
        ref={ref}
        src={poster}
        alt={clip.alt}
        width={clip.width}
        height={clip.height}
        decoding="async"
        className={classes}
      />
    );
  }
  return (
    <video
      key={clip.name}
      aria-label={clip.alt}
      width={clip.width}
      height={clip.height}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      className={classes}
    >
      {/* The MP4 comes first: it is the smaller file. The WebM is for browsers without H.264. */}
      <source src={`/media/${clip.name}.mp4`} type="video/mp4" />
      <source src={`/media/${clip.name}.webm`} type="video/webm" onError={() => setFailed(true)} />
    </video>
  );
}
