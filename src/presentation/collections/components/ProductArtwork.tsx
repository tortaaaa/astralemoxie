import type { ProductGalleryItem } from "./collectionsData";

export default function ProductArtwork({
  item,
  compact = false,
}: {
  item: ProductGalleryItem;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1.75rem] border border-white/10 ${
        compact ? "h-20 w-20" : "h-[30rem] w-full"
      }`}
      style={{ background: item.gradient }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.22),transparent_32%)]" />
      <div
        className={`absolute rounded-full blur-2xl ${
          compact ? "right-2 top-2 h-8 w-8" : "right-10 top-10 h-24 w-24"
        }`}
        style={{ backgroundColor: item.accent }}
      />
      <div
        className={`absolute rounded-full border border-white/25 ${
          compact ? "bottom-2 left-2 h-10 w-10" : "bottom-16 left-10 h-24 w-24"
        }`}
      />
      <div
        className={`absolute rounded-full bg-black/40 ${
          compact ? "bottom-3 right-3 h-6 w-6" : "bottom-10 right-14 h-16 w-16"
        }`}
      />
      <div
        className={`absolute rounded-full border border-white/20 bg-white/10 ${
          compact
            ? "left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2"
            : "left-1/2 top-[55%] h-44 w-44 -translate-x-1/2 -translate-y-1/2"
        }`}
      />

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-white">
        <p
          className={`uppercase tracking-[0.28em] text-white/55 ${
            compact ? "text-[8px]" : "text-xs"
          }`}
        >
          {item.mood}
        </p>
        <p className={`${compact ? "text-[10px]" : "text-sm"} font-medium`}>
          {item.label}
        </p>
      </div>
    </div>
  );
}
