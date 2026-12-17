import { Maximize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DEMO_CHAPTERS, type DemoChapter } from '../data/openAssemblerData';
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from './liquid-glass';

interface VhsVideoPlayerProps {
  compact?: boolean;
  showChapters?: boolean;
}

export function VhsVideoPlayer({ compact = false, showChapters = false }: VhsVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(21.2);
  const [activeChapterId, setActiveChapterId] = useState<string>(DEMO_CHAPTERS[0].id);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onTimeUpdate = () => {
      const t = video.currentTime;
      setCurrentTime(t);
      let current: DemoChapter = DEMO_CHAPTERS[0];
      for (const ch of DEMO_CHAPTERS) {
        if (t + 0.15 >= ch.timeSec) current = ch;
      }
      setActiveChapterId(current.id);
    };

    const onLoadedMetadata = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        setDuration(video.duration);
      }
    };

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);

    return () => {
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const restart = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play();
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const requestFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) {
      void video.requestFullscreen();
    }
  };

  const jumpToChapter = (chapter: DemoChapter) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = chapter.timeSec;
    setActiveChapterId(chapter.id);
    void video.play();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    const next = Number(e.target.value);
    setCurrentTime(next);
    if (video) {
      video.currentTime = next;
    }
  };

  const formatSec = (s: number) => {
    const whole = Math.max(0, Math.floor(s));
    const mins = Math.floor(whole / 60);
    const secs = whole % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-5">
      <div className="obsidian-panel rounded-[26px] p-3 sm:p-4">
        <div className="relative overflow-hidden rounded-[18px] bg-[#1e1e2e] border border-white/[0.08]">
          <video
            ref={videoRef}
            data-testid="vhs-demo-video"
            src="/demo.mp4"
            poster="/demo-poster.png"
            muted={muted}
            playsInline
            loop
            preload="metadata"
            onClick={togglePlay}
            className={`block w-full cursor-pointer object-contain bg-[#1e1e2e] ${
              compact ? 'max-h-[480px]' : 'max-h-[620px]'
            }`}
          >
            Your browser does not support HTML5 video playback.
          </video>

          {!playing && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Play OpenAssembler CLI demo video"
              className="group absolute inset-0 flex items-center justify-center bg-black/28 transition-colors hover:bg-black/18 focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/55 backdrop-blur-xl text-white shadow-2xl transition-transform duration-150 group-hover:scale-105">
                <Play className="h-6 w-6 translate-x-0.5 fill-white" />
              </span>
            </button>
          )}
        </div>

        {/* Liquid Glass transport bar — icon-only controls with aria-labels, single 40px row */}
        <div className="mt-3.5 flex flex-wrap items-center gap-3 px-1">
          <GlassButtonGroup aria-label="Demo playback controls" size="sm">
            <GlassButtonGroupItem
              aria-label={playing ? 'Pause demo video' : 'Play demo video'}
              onClick={togglePlay}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </GlassButtonGroupItem>
            <GlassButtonGroupItem aria-label="Restart demo video" onClick={restart}>
              <RotateCcw className="h-4 w-4" />
            </GlassButtonGroupItem>
            <GlassButtonGroupSeparator />
            <GlassButtonGroupItem
              aria-label={muted ? 'Unmute demo video' : 'Mute demo video'}
              onClick={toggleMute}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </GlassButtonGroupItem>
            <GlassButtonGroupItem aria-label="Enter fullscreen" onClick={requestFullscreen}>
              <Maximize2 className="h-4 w-4" />
            </GlassButtonGroupItem>
          </GlassButtonGroup>

          <div className="flex flex-1 items-center gap-3 min-w-[180px]">
            <input
              type="range"
              aria-label="Seek demo timeline"
              min={0}
              max={duration}
              step={0.1}
              value={Math.min(currentTime, duration)}
              onChange={handleSeek}
              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/15 accent-sky-400"
            />
            <span className="font-mono text-xs text-neutral-400 tabular-nums whitespace-nowrap shrink-0">
              {formatSec(currentTime)} / {formatSec(duration)}
            </span>
          </div>

          <span className="hidden lg:inline text-xs text-neutral-500 whitespace-nowrap shrink-0">
            Charm VHS · Catppuccin Mocha · 1200×650 · 636 KB
          </span>
        </div>
      </div>

      {showChapters && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {DEMO_CHAPTERS.map((chapter) => {
            const active = activeChapterId === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => jumpToChapter(chapter)}
                className={`text-left rounded-2xl p-4 transition-colors duration-150 border focus-visible:outline-2 focus-visible:outline-sky-400 ${
                  active
                    ? 'border-white/25 bg-white/[0.09] text-white'
                    : 'border-white/[0.07] bg-white/[0.025] text-neutral-300 hover:bg-white/[0.06] hover:border-white/15'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-neutral-400 tabular-nums">
                  <span>{chapter.timeLabel}</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-white leading-snug">{chapter.title}</p>
                <p className="mt-1 text-xs text-neutral-400 line-clamp-2 leading-relaxed">{chapter.detail}</p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
