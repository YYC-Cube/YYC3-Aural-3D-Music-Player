import {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { tracks, type Track, type TrackSourceKey } from "@/data/tracks";
import { extractPalette } from "@/utils/palette";
import { formatTime } from "@/utils/format";
import { pickPreferredSource } from "@/utils/audio";

type IconName =
  | "previous"
  | "next"
  | "play"
  | "pause"
  | "volume"
  | "muted"
  | "device"
  | "sliders"
  | "more";

const STORAGE_KEY = "yyc3-aural-player-state";

type PersistedState = {
  trackIndex: number;
  volume: number;
  previousVolume: number;
  boosted: boolean;
};

function readPersistedState(): Partial<PersistedState> | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return {
      trackIndex:
        typeof parsed.trackIndex === "number" &&
        Number.isInteger(parsed.trackIndex) &&
        parsed.trackIndex >= 0 &&
        parsed.trackIndex < tracks.length
          ? parsed.trackIndex
          : undefined,
      volume:
        typeof parsed.volume === "number" && parsed.volume >= 0 && parsed.volume <= 1
          ? parsed.volume
          : undefined,
      previousVolume:
        typeof parsed.previousVolume === "number" &&
        parsed.previousVolume > 0 &&
        parsed.previousVolume <= 1
          ? parsed.previousVolume
          : undefined,
      boosted: typeof parsed.boosted === "boolean" ? parsed.boosted : undefined,
    };
  } catch {
    return null;
  }
}

function writePersistedState(state: PersistedState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // 隐私模式等场景 localStorage 不可用时静默降级
  }
}

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "play")
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <path d="M7.4 5.3a1.2 1.2 0 0 1 1.85-1l9.1 6.2a1.8 1.8 0 0 1 0 3l-9.1 6.2a1.2 1.2 0 0 1-1.85-1V5.3Z" />
      </svg>
    );
  if (name === "pause")
    return (
      <svg {...common} fill="currentColor" stroke="none">
        <rect x="6.5" y="4.5" width="4" height="15" rx="1" />
        <rect x="13.5" y="4.5" width="4" height="15" rx="1" />
      </svg>
    );
  if (name === "previous" || name === "next") {
    const transform = name === "previous" ? "rotate(180 12 12)" : undefined;
    return (
      <svg {...common} fill="currentColor" stroke="none" style={{ transform }}>
        <path d="M5.4 5.7a1 1 0 0 1 1.55-.84l8.28 5.46a2 2 0 0 1 0 3.36l-8.28 5.46a1 1 0 0 1-1.55-.84V5.7Z" />
        <rect x="17.1" y="5" width="1.8" height="14" rx=".9" />
      </svg>
    );
  }
  if (name === "volume" || name === "muted")
    return (
      <svg {...common}>
        <path d="M4 10v4h3l4 3.5v-11L7 10H4Z" fill="currentColor" stroke="none" />
        {name === "volume" ? (
          <>
            <path d="M14.5 9a4.5 4.5 0 0 1 0 6" />
            <path d="M17 6.5a8 8 0 0 1 0 11" />
          </>
        ) : (
          <>
            <path d="m15 10 5 5" />
            <path d="m20 10-5 5" />
          </>
        )}
      </svg>
    );
  if (name === "device")
    return (
      <svg {...common}>
        <rect x="7" y="8" width="10" height="10" rx="2" />
        <path d="M9 5.5a5 5 0 0 1 6 0M11 3a8 8 0 0 1 2 0M10 15h4" />
      </svg>
    );
  if (name === "sliders")
    return (
      <svg {...common}>
        <path d="M4 7h4M13 7h7M4 17h7M16 17h4" />
        <circle cx="10.5" cy="7" r="2.3" />
        <circle cx="13.5" cy="17" r="2.3" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="5" cy="12" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

type VisualizerProps = {
  playing: boolean;
  boosted: boolean;
  spectrum: boolean;
  analyserRef: React.RefObject<AnalyserNode | null>;
};

const BAR_COUNT = 12;

function Visualizer({ playing, boosted, spectrum, analyserRef }: VisualizerProps) {
  const bars = useMemo(() => [35, 70, 48, 88, 58, 100, 66, 44, 82, 54, 76, 38], []);
  const barRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    if (!playing || !spectrum) return;
    let raf = 0;
    let samples = new Uint8Array(0);
    const tick = () => {
      const analyser = analyserRef.current;
      if (analyser) {
        if (samples.length !== analyser.frequencyBinCount) {
          samples = new Uint8Array(analyser.frequencyBinCount);
        }
        analyser.getByteFrequencyData(samples);
        const gain = boosted ? 1.25 : 1;
        for (let i = 0; i < BAR_COUNT; i++) {
          const start = Math.floor((i * samples.length) / BAR_COUNT);
          const end = Math.floor(((i + 1) * samples.length) / BAR_COUNT);
          let sum = 0;
          for (let j = start; j < end; j++) sum += samples[j];
          const level = (sum / Math.max(1, end - start) / 255) * gain;
          const clamped = Math.min(1, Math.max(0.22, level));
          barRefs.current[i]?.style.setProperty("--bar-level", clamped.toFixed(3));
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const currentBars = barRefs.current;
    return () => {
      cancelAnimationFrame(raf);
      for (let i = 0; i < BAR_COUNT; i++) {
        currentBars[i]?.style.removeProperty("--bar-level");
      }
    };
  }, [playing, boosted, spectrum, analyserRef]);

  return (
    <div
      className={`visualizer ${playing ? "is-playing" : ""} ${boosted ? "is-boosted" : ""} ${playing && !spectrum ? "is-animated" : ""}`}
      aria-hidden="true"
    >
      {bars.map((height, index) => (
        <i
          key={index}
          ref={(node) => {
            barRefs.current[index] = node;
          }}
          style={{ "--bar-height": `${height}%`, "--delay": `${-index * 0.09}s` } as CSSProperties}
        />
      ))}
    </div>
  );
}

function App() {
  const [persisted] = useState(() => readPersistedState() ?? {});
  const [sourceKey] = useState<TrackSourceKey>(() =>
    pickPreferredSource(document.createElement("audio")),
  );
  const audioRef = useRef<HTMLAudioElement>(null);
  const shouldPlayRef = useRef(false);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const [activeIndex, setActiveIndex] = useState(persisted.trackIndex ?? 2);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(persisted.volume ?? 0.72);
  const [previousVolume, setPreviousVolume] = useState(persisted.previousVolume ?? 0.72);
  const [dragOffset, setDragOffset] = useState(0);
  const [error, setError] = useState("");
  const [boosted, setBoosted] = useState(persisted.boosted ?? false);
  const [spectrum, setSpectrum] = useState(false);
  const [notice, setNotice] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [backgrounds, setBackgrounds] = useState([
    { id: 0, colors: tracks[persisted.trackIndex ?? 2].colors as string[] },
  ]);

  const activeTrack: Track = tracks[activeIndex];

  const changeTrack = useCallback((index: number, autoPlay = true) => {
    shouldPlayRef.current = autoPlay;
    setError("");
    setActiveIndex((index + tracks.length) % tracks.length);
  }, []);

  const next = useCallback(() => {
    setActiveIndex((current) => {
      shouldPlayRef.current = true;
      return (current + 1) % tracks.length;
    });
  }, []);

  const previous = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    setActiveIndex((current) => {
      shouldPlayRef.current = true;
      return (current - 1 + tracks.length) % tracks.length;
    });
  }, []);

  useEffect(() => {
    extractPalette(activeTrack.cover, activeTrack.colors).then((colors) => {
      setBackgrounds((current) => [...current, { id: Date.now(), colors }].slice(-2));
    });
  }, [activeTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = activeTrack.sources[sourceKey];
    audio.load();
    setProgress(0);
    setDuration(0);
    if (shouldPlayRef.current) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {
          setPlaying(false);
          setError("Playback could not start. Tap play to try again.");
        });
    } else {
      setPlaying(false);
    }
  }, [activeTrack, sourceKey]);

  useEffect(() => {
    const timer = notice ? window.setTimeout(() => setNotice(""), 1800) : 0;
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    writePersistedState({ trackIndex: activeIndex, volume, previousVolume, boosted });
  }, [activeIndex, volume, previousVolume, boosted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = volume === 0;
  }, [volume]);

  /** 首次播放时建立 Web Audio 频谱链路：source → analyser → destination */
  const ensureAudioGraph = useCallback(() => {
    if (audioContextRef.current) {
      void audioContextRef.current.resume().catch(() => {});
      return;
    }
    try {
      const audio = audioRef.current;
      if (!audio) return;
      const AudioContextCtor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextCtor) return;
      const context = new AudioContextCtor();
      const source = context.createMediaElementSource(audio);
      const analyser = context.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.72;
      source.connect(analyser);
      analyser.connect(context.destination);
      audioContextRef.current = context;
      analyserRef.current = analyser;
      setSpectrum(true);
    } catch {
      // 频谱链路建立失败时保持 CSS 动画降级
    }
  }, []);

  const togglePlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      shouldPlayRef.current = true;
      ensureAudioGraph();
      audio.play().catch(() => setError("This audio could not be played."));
    } else {
      shouldPlayRef.current = false;
      audio.pause();
    }
  }, [ensureAudioGraph]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.tagName === "INPUT") return;
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
      if (event.key === " ") {
        event.preventDefault();
        togglePlayback();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, previous, togglePlayback]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragStart.current = event.clientX;
    dragged.current = false;
    setDragActive(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    if (Math.abs(distance) > 5) dragged.current = true;
    setDragOffset(Math.max(-120, Math.min(120, distance)));
  };

  const endDrag = () => {
    dragStart.current = null;
    setDragActive(false);
    setDragOffset(0);
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    if (distance < -48) next();
    if (distance > 48) previous();
    endDrag();
  };

  const resetDrag = () => endDrag();

  const getPosition = (index: number) => {
    let offset = index - activeIndex;
    if (offset > 2) offset -= tracks.length;
    if (offset < -2) offset += tracks.length;
    return offset;
  };

  const seek = (value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setProgress(value);
  };

  const setAudioVolume = (value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = value;
    audio.muted = value === 0;
    setVolume(value);
    if (value > 0) setPreviousVolume(value);
  };

  const toggleMute = () => setAudioVolume(volume > 0 ? 0 : previousVolume || 0.7);

  return (
    <main className="app-shell">
      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={() => {
          setPlaying(true);
          setError("");
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setProgress(event.currentTarget.currentTime)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration || 0)}
        onEnded={next}
        onError={() => {
          setPlaying(false);
          setError("Audio unavailable. Choose another track.");
        }}
      />

      <div className="backgrounds" aria-hidden="true">
        {backgrounds.map((background, index) => (
          <div
            key={background.id}
            className="ambient-background"
            style={
              {
                "--color-a": background.colors[0],
                "--color-b": background.colors[1],
                "--color-c": background.colors[2],
                opacity: index === backgrounds.length - 1 ? 1 : 0,
              } as CSSProperties
            }
          />
        ))}
        <div className="ambient-grain" />
      </div>

      <header className="brand" aria-label="Aural music player">
        <span className="brand-mark">
          <i />
          <i />
          <i />
        </span>
        <span>AURAL</span>
      </header>

      <section className="experience">
        <div
          className={`carousel ${dragActive ? "is-dragging" : ""}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={resetDrag}
          aria-label="Album carousel"
        >
          {tracks.map((track, index) => {
            const position = getPosition(index);
            const absolute = Math.abs(position);
            const x = position * (absolute === 2 ? 154 : 170) + dragOffset;
            const transform = `translate3d(calc(-50% + ${x}px), -50%, ${-absolute * 80}px) rotateY(${position * -13}deg) scale(${position === 0 ? 1 : absolute === 1 ? 0.84 : 0.7})`;
            return (
              <button
                key={track.title}
                className={`album-card position-${position} ${position === 0 ? "is-active" : ""}`}
                style={{
                  transform,
                  zIndex: 10 - absolute,
                  opacity: absolute === 2 ? 0.52 : position === 0 ? 1 : 0.76,
                }}
                onClick={() => {
                  if (!dragged.current && index !== activeIndex) changeTrack(index);
                }}
                aria-label={`${index === activeIndex ? "Playing" : "Play"} ${track.title} by ${track.artist}`}
                aria-current={index === activeIndex ? "true" : undefined}
              >
                <span className="artwork-wrap">
                  <img src={track.cover} alt="" draggable="false" />
                  <span className="artwork-gloss" />
                </span>
                <span className="album-meta">
                  <strong>{track.album}</strong>
                  <small>{track.artist}</small>
                </span>
              </button>
            );
          })}
        </div>

        <div className="track-heading" aria-live="polite">
          <p>{activeTrack.album}</p>
          <span>{activeTrack.artist}</span>
        </div>

        <section className="player" aria-label="Music player">
          <div className="transport">
            <button className="icon-button" onClick={previous} aria-label="Previous track">
              <Icon name="previous" size={21} />
            </button>
            <button
              className="play-button"
              onClick={togglePlayback}
              aria-label={playing ? "Pause" : "Play"}
            >
              <Icon name={playing ? "pause" : "play"} size={22} />
            </button>
            <button className="icon-button" onClick={next} aria-label="Next track">
              <Icon name="next" size={21} />
            </button>
          </div>

          <div className="now-playing">
            <img src={activeTrack.cover} alt="" />
            <div className="song-copy">
              <strong>{activeTrack.title}</strong>
              <span>{activeTrack.artist}</span>
            </div>
            <Visualizer
              playing={playing}
              boosted={boosted}
              spectrum={spectrum}
              analyserRef={analyserRef}
            />
            <div className="more-wrap">
              <button
                className="tiny-button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label="More options"
              >
                <Icon name="more" size={18} />
              </button>
              {menuOpen && (
                <div className="mini-menu">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setNotice("Added to your collection");
                    }}
                  >
                    Add to collection
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setNotice("Track details copied");
                    }}
                  >
                    Copy track details
                  </button>
                </div>
              )}
            </div>
            <input
              className="progress"
              type="range"
              min="0"
              max={duration || 1}
              step="0.01"
              value={Math.min(progress, duration || 1)}
              onChange={(event) => seek(Number(event.target.value))}
              style={
                { "--progress": `${duration ? (progress / duration) * 100 : 0}%` } as CSSProperties
              }
              aria-label="Seek track"
            />
          </div>

          <div className="player-tools">
            <button
              className="icon-button tool-device"
              onClick={() => setNotice("Playing on this device")}
              aria-label="Audio output"
            >
              <Icon name="device" size={20} />
            </button>
            <button
              className={`icon-button tool-eq ${boosted ? "is-on" : ""}`}
              onClick={() => setBoosted((value) => !value)}
              aria-label="Toggle visualizer intensity"
              aria-pressed={boosted}
            >
              <Icon name="sliders" size={20} />
            </button>
            <div className="volume-control">
              <button
                className="icon-button"
                onClick={toggleMute}
                aria-label={volume ? "Mute" : "Unmute"}
              >
                <Icon name={volume ? "volume" : "muted"} size={21} />
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(event) => setAudioVolume(Number(event.target.value))}
                style={{ "--volume": `${volume * 100}%` } as CSSProperties}
                aria-label="Volume"
              />
            </div>
          </div>
        </section>

        <div className="time-row" aria-label={`${formatTime(progress)} of ${formatTime(duration)}`}>
          <span>{formatTime(progress)}</span>
          <span>{formatTime(duration)}</span>
        </div>
        {error && <p className="status error-status">{error}</p>}
        {notice && <p className="status">{notice}</p>}
      </section>

      <footer>
        <span>© 2026 Aural Studio</span>
        <i />
        <span>Made for deep listening</span>
      </footer>
    </main>
  );
}

export default App;
