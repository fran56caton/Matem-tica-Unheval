import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const videoId = 'jFfFZlb3lz4';
const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

export function OpeningVideo() {
  const player = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!player.current) return;
    // Keep the introduction silent and unloaded when opening a link to a lower section.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(player.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="school-opening" aria-label="Video de presentación">
      <div className="school-opening__player" ref={player}>
        {visible && <iframe
          title="Matemática y Física · Video de presentación"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&rel=0`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />}
      </div>
      <div className="school-opening__links">
        <a href="#portada">Continuar a la portada <ArrowDown size={17} aria-hidden="true" /></a>
        <a href={watchUrl} target="_blank" rel="noopener noreferrer">Ver en YouTube <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
