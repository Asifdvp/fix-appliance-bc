import type { JobPhoto, JobPhotoTag } from "@/types";

/** Badge colour per photo tag (design: Job Detail TAG_BG). */
export const PHOTO_TAG_CLASS: Record<JobPhotoTag, string> = {
  Before: "bg-ink/80",
  During: "bg-amber-ink",
  After: "bg-brand",
  "Old Part": "bg-ink-600",
  "New Part": "bg-success-ink",
};

export const PHOTO_TAG_ORDER: JobPhotoTag[] = ["Before", "During", "After", "Old Part", "New Part"];

/** Alt text that says what the photo shows, e.g. "Dryer Not Heating — before the repair". */
export function photoAlt(title: string, photo: JobPhoto) {
  if (photo.caption) return `${title} — ${photo.caption}`;
  const stage =
    photo.tag === "Old Part" || photo.tag === "New Part"
      ? photo.tag.toLowerCase()
      : `${photo.tag.toLowerCase()} the repair`;
  return `${title} — ${stage}`;
}
