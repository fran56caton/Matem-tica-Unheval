import { Pause, Play } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// The aerial shot begins after the animated faculty insignia.
const coverStart = 7;
const coverVideo = `/portada-matematica-y-fisica.mp4?v=2#t=${coverStart}`;

function playCover(video: HTMLVideoElement) {
  if (video.ended || video.currentTime < coverStart) video.currentTime = coverStart;
  return video.play();
}

export function OpeningVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useLayoutEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !pausedByUser.current) {
        playCover(video).catch(() => { /* The manual play button remains available. */ });
      } else {
        video.pause();
      }
    });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) {
      playCover(video).catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }

  return (
    <>
      <video ref={videoRef} id="portada-video" className="school-hero__video" src={coverVideo}
        poster="/portada-matematica-y-fisica.webp" aria-hidden="true" autoPlay muted playsInline preload="auto"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onSeeking={event => {
          if (event.currentTarget.currentTime < coverStart + 0.15) setHasFrame(false);
        }}
        onTimeUpdate={event => {
          const video = event.currentTarget;
          if (video.seeking) return;
          if (!video.paused && video.duration - video.currentTime <= 0.3) {
            video.currentTime = coverStart;
          } else if (!hasFrame && video.currentTime > coverStart + 0.15) {
            setHasFrame(true);
          }
        }}
        onEnded={event => playCover(event.currentTarget).catch(() => setPlaying(false))}
        onError={() => setUnavailable(true)} />
      {!hasFrame && <div className="school-hero__poster" aria-hidden="true" />}
      {!unavailable && <button type="button" className="school-hero__playback" aria-controls="portada-video"
        aria-label={playing ? 'Pausar video de portada' : 'Reproducir video de portada'} onClick={togglePlayback}>
        {playing ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
      </button>}
    </>
  );
}
