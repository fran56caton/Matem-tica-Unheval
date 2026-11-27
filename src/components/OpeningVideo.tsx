import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// The aerial shot begins after the animated faculty insignia.
const coverStart = 7;

function playCover(video: HTMLVideoElement) {
  if (video.ended || video.currentTime < coverStart) video.currentTime = coverStart;
  return video.play();
}

export function OpeningVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playbackPreference = useRef<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    function syncPlayback() {
      const wantsPlayback = playbackPreference.current ?? !reducedMotion.matches;
      if (visible && wantsPlayback) {
        playCover(video).catch(() => { /* The manual play button remains available. */ });
      } else {
        video.pause();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.35;
      syncPlayback();
    }, { threshold: 0.35 });
    observer.observe(video);
    reducedMotion.addEventListener('change', syncPlayback);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', syncPlayback);
      video.pause();
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    playbackPreference.current = video.paused;
    if (video.paused) {
      playCover(video).catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }

  return (
    <>
      <video ref={videoRef} id="portada-video" className="school-hero__video" data-ready={hasFrame} src="/portada-matematica-y-fisica.mp4"
        poster="/portada-matematica-y-fisica.webp" aria-hidden="true" muted playsInline preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onSeeking={event => {
          if (event.currentTarget.currentTime < coverStart + 0.15) setHasFrame(false);
        }}
        onTimeUpdate={event => {
          if (!hasFrame && !event.currentTarget.seeking && event.currentTarget.currentTime > coverStart + 0.15) setHasFrame(true);
        }}
        onEnded={event => playCover(event.currentTarget).catch(() => setPlaying(false))}
        onError={() => setUnavailable(true)} />
      {!unavailable && <button type="button" className="school-hero__playback" aria-controls="portada-video"
        aria-label={playing ? 'Pausar video de portada' : 'Reproducir video de portada'} onClick={togglePlayback}>
        {playing ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
      </button>}
    </>
  );
}
