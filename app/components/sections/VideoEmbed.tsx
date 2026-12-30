import { useState } from "react";
import type { Video } from "~/content/schema";
import { youtubeThumb } from "~/content";

/**
 * Click-to-play YouTube embed. Shows the thumbnail until clicked, so pages stay fast and
 * no YouTube code loads (or tracks) until the visitor asks for the video.
 */
export function VideoEmbed({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const params = new URLSearchParams({ autoplay: "1", rel: "0" });
  if (video.start) params.set("start", String(video.start));
  return (
    <figure className="m-0">
      <div className="relative aspect-video overflow-hidden rounded-[18px] ink-border bg-ink shadow-comic">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?${params}`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 size-full cursor-pointer"
            aria-label={`Play video: ${video.title}`}
          >
            {video.thumbnail === "title" ? (
              <span className="halftone flex size-full items-center justify-center p-6">
                <span className="max-w-[85%] -rotate-2 rounded-2xl ink-border bg-paper px-5 py-3 text-center font-comic text-2xl leading-tight tracking-wide shadow-comic-sm sm:text-3xl">
                  {video.title}
                </span>
              </span>
            ) : (
              <img
                src={youtubeThumb(video.id)}
                alt=""
                loading="lazy"
                decoding="async"
                className="size-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
              />
            )}
            <span
              aria-hidden="true"
              className={`absolute left-1/2 flex size-20 -translate-x-1/2 ${video.thumbnail === "title" ? "bottom-5" : "top-1/2 -translate-y-1/2"} items-center justify-center rounded-full ink-border bg-pop text-3xl shadow-comic transition-transform group-hover:scale-110`}
            >
              ▶
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2.5">
        <span className="block font-mono text-xs font-bold tracking-wide uppercase">{video.title}</span>
        {video.caption && <span className="mt-1 block text-[15px] text-body">{video.caption}</span>}
        <a
          href={`https://www.youtube.com/watch?v=${video.id}${video.start ? `&t=${video.start}s` : ""}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-block text-sm font-bold text-action"
        >
          Watch on YouTube ↗<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}
