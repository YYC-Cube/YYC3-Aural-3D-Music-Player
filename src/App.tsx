import {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type Track = {
  title: string;
  artist: string;
  album: string;
  cover: string;
  audio: string;
  colors: [string, string, string];
};

const tracks: Track[] = [
  {
    title: "After the Embers",
    artist: "Mira Sol",
    album: "Red Horizon",
    cover: "/covers/cover-1.jpg",
    audio: "/audio/embers.wav",
    colors: ["#9a261b", "#321111", "#100809"],
  },
  {
    title: "Luminous Bloom",
    artist: "Onda",
    album: "Blue Hours",
    cover: "/covers/cover-2.jpg",
    audio: "/audio/bloom.wav",
    colors: ["#27839b", "#123f58", "#07131d"],
  },
  {
    title: "Soft Geometry",
    artist: "Aster Vale",
    album: "Fold",
    cover: "/covers/cover-3.jpg",
    audio: "/audio/fold.wav",
    colors: ["#d6b88f", "#264b95", "#0c142b"],
  },
  {
    title: "Monument",
    artist: "Nolan Gray",
    album: "Still Light",
    cover: "/covers/cover-4.jpg",
    audio: "/audio/monument.wav",
    colors: ["#c07b2d", "#433019", "#110d09"],
  },
  {
    title: "Silver Tides",
    artist: "Vesper",
    album: "Nocturne",
    cover: "/covers/cover-5.jpg",
    audio: "/audio/tides.wav",
    colors: ["#7b4da2", "#35265f", "#0b0b22"],
  },
];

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

function formatTime(value: number) {
  if (!Number.isFinite(value)) return "0:00";
  const minutes = Math.floor(value / 60);
  return `${minutes}:${Math.floor(value % 60).toString().padStart(2, "0")}`;
}

function extractPalette(src: string, fallback: string[]) {
  return new Promise<string[]>((resolve) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 48;
        canvas.height = 48;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) return resolve(fallback);
        context.drawImage(image, 0, 0, 48, 48);
        const pixels = context.getImageData(0, 0, 48, 48).data;
        const buckets = Array.from({ length: 3 }, () => [0, 0, 0, 0]);
        for (let i = 0; i < pixels.length; i += 16) {
          const r = pixels[i];
          const g = pixels[i + 1];
          const b = pixels[i + 2];
          const lightness = (Math.max(r, g, b) + Math.min(r, g, b)) / 2;
          const bucket = lightness > 155 ? 0 : lightness > 70 ? 1 : 2;
          buckets[bucket][0] += r;
          buckets[bucket][1] += g;
          buckets[bucket][2] += b;
          buckets[bucket][3] += 1;
        }
        resolve(
          buckets.map((bucket, index) => {
            if (!bucket[3]) return fallback[index];
            const [r, g, b, count] = bucket;
            return `rgb(${Math.round(r / count)}, ${Math.round(g / count)}, ${Math.round(b / count)})`;
          }),
        );
      } catch {
        resolve(fallback);
      }
    };
    image.onerror = () => resolve(fallback);
    image.src = src;
  });
}

function Visualizer({ playing, boosted }: { playing: boolean; boosted: boolean }) {
  const bars = useMemo(() => [35, 70, 48, 88, 58, 100, 66, 44, 82, 54, 76, 38], []);
  return (
    <div className={`visualizer ${playing ? "is-playing" : ""} ${boosted ? "is-boosted" : ""}`} aria-hidden="true">
      {bars.map((height, index) => (
        <i key={index} style={{ "--bar-height": `${height}%`, "--delay": `${-index * 0.09}s` } as CSSProperties} />
      ))}
    </div>
  );
}

function App() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const shouldPlayRef = useRef(false);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);
  const [activeIndex, setActiveIndex] = useState(2);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.72);
  const [previousVolume, setPreviousVolume] = useState(0.72);
  const [dragOffset, setDragOffset] = useState(0);
  const [error, setError] = useState("");
  const [boosted, setBoosted] = useState(false);
  const [notice, setNotice] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [backgrounds, setBackgrounds] = useState([
    { id: 0, colors: tracks[2].colors as string[] },
  ]);

  const activeTrack = tracks[activeIndex];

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
      setBackgrounds((current) =>
        [...current, { id: Date.now(), colors }].slice(-2),
      );
    });
  }, [activeTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = activeTrack.audio;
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
  }, [activeTrack]);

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
  });

  useEffect(() => {
    const timer = notice ? window.setTimeout(() => setNotice(""), 1800) : 0;
    return () => window.clearTimeout(timer);
  }, [notice]);

  const togglePlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      shouldPlayRef.current = true;
      audio.play().catch(() => setError("This audio could not be played."));
    } else {
      shouldPlayRef.current = false;
      audio.pause();
    }
  }, []);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragStart.current = event.clientX;
    dragged.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    if (Math.abs(distance) > 5) dragged.current = true;
    setDragOffset(Math.max(-120, Math.min(120, distance)));
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    if (distance < -48) next();
    if (distance > 48) previous();
    dragStart.current = null;
    setDragOffset(0);
  };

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
          className={`carousel ${dragStart.current !== null ? "is-dragging" : ""}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            dragStart.current = null;
            setDragOffset(0);
          }}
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
                style={{ transform, zIndex: 10 - absolute, opacity: absolute === 2 ? 0.52 : position === 0 ? 1 : 0.76 }}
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
            <button className="play-button" onClick={togglePlayback} aria-label={playing ? "Pause" : "Play"}>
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
            <Visualizer playing={playing} boosted={boosted} />
            <div className="more-wrap">
              <button className="tiny-button" onClick={() => setMenuOpen((open) => !open)} aria-label="More options">
                <Icon name="more" size={18} />
              </button>
              {menuOpen && (
                <div className="mini-menu">
                  <button onClick={() => { setMenuOpen(false); setNotice("Added to your collection"); }}>Add to collection</button>
                  <button onClick={() => { setMenuOpen(false); setNotice("Track details copied"); }}>Copy track details</button>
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
              style={{ "--progress": `${duration ? (progress / duration) * 100 : 0}%` } as CSSProperties}
              aria-label="Seek track"
            />
          </div>

          <div className="player-tools">
            <button className="icon-button tool-device" onClick={() => setNotice("Playing on this device")} aria-label="Audio output">
              <Icon name="device" size={20} />
            </button>
            <button className={`icon-button tool-eq ${boosted ? "is-on" : ""}`} onClick={() => setBoosted((value) => !value)} aria-label="Toggle visualizer intensity" aria-pressed={boosted}>
              <Icon name="sliders" size={20} />
            </button>
            <div className="volume-control">
              <button className="icon-button" onClick={toggleMute} aria-label={volume ? "Mute" : "Unmute"}>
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
