import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react"
import { resolveMediaUrl } from "@/services/endpoints"
import { cn } from "@/lib/utils"

interface ImageCarouselProps {
  images?: string[]
  height?: string
  className?: string
}

export function ImageCarousel({
  images = [],
  height = "220px",
  className,
}: ImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const count = images.length

  useEffect(() => {
    if (count <= 1) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count)
    }, 6000)
    return () => clearInterval(timer)
  }, [count])

  if (count === 0) {
    return (
      <div
        style={{ height }}
        className={cn(
          "flex w-full flex-col items-center justify-center gap-2 rounded-xl bg-slate-100 text-slate-400",
          className
        )}
      >
        <ImageOff className="h-7 w-7" />
        <span className="text-xs font-medium">No image available</span>
      </div>
    )
  }

  return (
    <div
      style={{ height }}
      className={cn(
        "group relative w-full overflow-hidden rounded-xl bg-slate-900/5",
        className
      )}
    >
      <img
        src={resolveMediaUrl(images[activeIndex])}
        alt={`Slide ${activeIndex + 1}`}
        className="h-full w-full object-cover transition-all duration-300"
      />

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev - 1 + count) % count)}
            aria-label="Previous image"
            className="absolute top-1/2 left-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-slate-700 opacity-0 shadow-sm backdrop-blur-xs transition-opacity group-hover:opacity-100 hover:bg-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % count)}
            aria-label="Next image"
            className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-slate-700 opacity-0 shadow-sm backdrop-blur-xs transition-opacity group-hover:opacity-100 hover:bg-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-xs">
            {images.map((image, idx) => (
              <button
                key={`${image}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to image ${idx + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  activeIndex === idx ? "w-4 bg-white" : "w-1.5 bg-white/60"
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
