import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

/**
 * `aspect` is the video's width / height. It defaults to a 9:16 reel; pass
 * 16 / 9 (or the file's own ratio) for landscape films so they open in
 * their original shape instead of being squeezed into a phone frame.
 */
export type ReelModalSource = { full: string; poster: string; aspect?: number };

export function ReelModal({ reel, onClose }: { reel: ReelModalSource; onClose: () => void }) {
  const aspect = reel.aspect ?? 9 / 16;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // iOS/Android can refuse `autoPlay` on a freshly mounted element. Retry
  // explicitly; if it is still blocked the native controls remain usable.
  useEffect(() => {
    void videoRef.current?.play().catch(() => {});
  }, []);

  // The box gets an explicit width (the aspect ratio then fixes the
  // height) instead of deriving it from the video, which WebKit can resolve
  // to zero and show sound with no picture. `isolate` + `transform-gpu` keep
  // the video on its own layer so the rounded overflow clip can't hide it on
  // mobile GPUs, and there is deliberately no backdrop blur behind it.
  // Portalled to <body>: the page's scroll-reveal wrappers leave a CSS
  // transform on their element, and a transformed ancestor turns
  // `position: fixed` into `absolute` relative to that wrapper. Rendered in
  // place, the player ended up inside the clipped reel section far down the
  // page (sound playing, nothing visible on phones).
  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-foreground/80 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          aspectRatio: String(aspect),
          width: `min(calc(100vw - 2rem), calc(88svh * ${aspect}))`,
        }}
        className={`relative isolate transform-gpu overflow-hidden bg-black shadow-[var(--shadow-feature)] ${
          aspect > 1 ? "rounded-[18px]" : "rounded-[28px]"
        }`}
      >
        <video
          ref={videoRef}
          key={reel.full}
          src={reel.full}
          poster={reel.poster}
          controls
          autoPlay
          playsInline
          preload="auto"
          className="absolute inset-0 size-full bg-black object-contain"
        />
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="cursor-hover-target absolute right-4 top-4 z-10 flex size-10 items-center justify-center rounded-full border border-foreground/15 bg-surface text-foreground transition-colors hover:bg-muted"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>,
    document.body,
  );
}
