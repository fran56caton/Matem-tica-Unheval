import { Pause, Play } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';

export function OpeningVideo() {
  const host = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useLayoutEffect(() => {
    if (!host.current) return;
    const template = document.querySelector<HTMLTemplateElement>('#cover-video-template');
    const templateVideo = template?.content.querySelector('video');
    // The homepage starts loading the video from HTML before React runs.
    const video = videoRef.current
      ?? document.querySelector<HTMLVideoElement>('#cover-video-start video')
      ?? (templateVideo?.cloneNode(true) as HTMLVideoElement | undefined);
    if (!video) return;

    videoRef.current = video;
    if (video.parentElement !== host.current) host.current.append(video);
    const events = new AbortController();
    const { signal } = events;
    const syncState = () => setPlaying(!video.paused);
    const play = () => video.play().catch(syncState);

    video.addEventListener('play', syncState, { signal });
    video.addEventListener('pause', syncState, { signal });
    video.addEventListener('error', () => setUnavailable(true), { signal });
    video.addEventListener('timeupdate', () => {
      if (!video.seeking && !video.paused && video.duration - video.currentTime <= 0.3) {
        video.currentTime = 0;
      }
    }, { signal });
    syncState();

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !pausedByUser.current) play();
      else video.pause();
    });
    observer.observe(video);
    return () => {
      events.abort();
      observer.disconnect();
      queueMicrotask(() => { if (!video.isConnected) video.pause(); });
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return (
    <>
      <div ref={host} aria-hidden="true" />
      {!unavailable && <button type="button" className="school-hero__playback" aria-controls="portada-video"
        aria-label={playing ? 'Pausar video de portada' : 'Reproducir video de portada'} onClick={togglePlayback}>
        {playing ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
      </button>}
    </>
  );
}
