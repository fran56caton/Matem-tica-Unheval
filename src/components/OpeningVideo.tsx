import { Play, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { museumMedia } from './MuseumEntrance';

const videoId = 'jFfFZlb3lz4';

export function OpeningVideo() {
  const player = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (!player.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.55 });
    observer.observe(player.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="school-opening">
      <div className="school-opening__player" id="portada-video" ref={player}>
        {visible && !stopped ? <iframe
          title="Matemática y Física · Video de presentación"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&controls=0&loop=1&playlist=${videoId}&rel=0`}
          allow="autoplay; encrypted-media; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        /> : <img src={`${museumMedia}congreso.webp`} alt="" />}
      </div>
      <button type="button" className="school-opening__toggle" aria-controls="portada-video"
        onClick={() => { setVisible(true); setStopped(visible && !stopped); }}>
        {visible && !stopped
          ? <><Square size={13} aria-hidden="true" /> Detener video</>
          : <><Play size={14} aria-hidden="true" /> Reproducir video</>}
      </button>
    </div>
  );
}
