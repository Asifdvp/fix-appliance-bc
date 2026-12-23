"use client";

import { useEffect, useId, useRef, useState, type ChangeEvent } from "react";
import { BOOKING_PHOTOS } from "@/constants";
import { CameraIcon, CloseIcon } from "@/shared/icons";
import { resizeImage } from "@/shared/lib/resizeImage";

type Photo = { file: File; url: string };

type PhotoPickerProps = {
  /** The resized photos, every time the selection changes. */
  onChange: (files: File[]) => void;
  /** True while new photos are being resized; the form waits for them before sending. */
  onBusyChange: (busy: boolean) => void;
};

const MAX_MB = BOOKING_PHOTOS.maxBytes / 1024 / 1024;

/** Optional photos for a booking request: camera or gallery, previews, remove (spec 026). */
export function PhotoPicker({ onChange, onBusyChange }: PhotoPickerProps) {
  const inputId = useId();
  const hintId = useId();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  // The latest list for async work and for the cleanup below, which must not read stale state.
  const photosRef = useRef<Photo[]>([]);

  useEffect(() => {
    const current = photosRef;
    return () => current.current.forEach((photo) => URL.revokeObjectURL(photo.url));
  }, []);

  function update(next: Photo[]) {
    photosRef.current = next;
    setPhotos(next);
    onChange(next.map((photo) => photo.file));
  }

  function setWorking(value: boolean) {
    setBusy(value);
    onBusyChange(value);
  }

  async function add(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const picked = Array.from(input.files ?? []).filter((file) => file.type.startsWith("image/"));
    input.value = ""; // so the same photo can be picked again after it is removed
    const room = BOOKING_PHOTOS.max - photosRef.current.length;
    if (picked.length === 0 || room <= 0) return;

    setWorking(true);
    const resized = await Promise.all(picked.slice(0, room).map((file) => resizeImage(file, BOOKING_PHOTOS.maxSide)));
    setWorking(false);

    const fitting = resized.filter((file) => file.size <= BOOKING_PHOTOS.maxBytes);
    update([...photosRef.current, ...fitting.map((file) => ({ file, url: URL.createObjectURL(file) }))]);
    const left = picked.length - fitting.length;
    setNotice(
      left > 0
        ? `${left} photo${left > 1 ? "s were" : " was"} not added: up to ${BOOKING_PHOTOS.max} photos, ${MAX_MB} MB each.`
        : "",
    );
  }

  function remove(index: number) {
    URL.revokeObjectURL(photosRef.current[index].url);
    update(photosRef.current.filter((_, i) => i !== index));
    setNotice("");
  }

  const status = busy
    ? "Preparing photos…"
    : [photos.length > 0 && `${photos.length} of ${BOOKING_PHOTOS.max} photos added.`, notice]
        .filter(Boolean)
        .join(" ");

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] font-bold text-ink-700">
        Photos<span className="font-medium text-ink-500"> (optional)</span>
      </span>
      <p id={hintId} className="text-[13px] leading-4.75 text-ink-500">
        Up to {BOOKING_PHOTOS.max} photos of the problem, an error code or the model sticker.
      </p>
      <div className="flex flex-wrap gap-2.5">
        {photos.map((photo, i) => (
          <div key={photo.url} className="relative size-18 overflow-hidden rounded-tile shadow-ring">
            {/* eslint-disable-next-line @next/next/no-img-element -- a local preview of the visitor's own file */}
            <img src={photo.url} alt={`Photo ${i + 1}`} className="size-full object-cover" />
            <button
              type="button"
              onClick={() => remove(i)}
              aria-label={`Remove photo ${i + 1}`}
              className="group absolute top-0 right-0 flex size-11 items-start justify-end p-1"
            >
              <span className="flex size-6 items-center justify-center rounded-full bg-night/70 text-white transition-colors group-hover:bg-night">
                <CloseIcon className="size-3" />
              </span>
            </button>
          </div>
        ))}
        {photos.length < BOOKING_PHOTOS.max && (
          <div>
            <input
              id={inputId}
              type="file"
              accept="image/*"
              multiple
              disabled={busy}
              onChange={add}
              aria-describedby={hintId}
              className="peer sr-only"
            />
            <label
              htmlFor={inputId}
              className="flex size-18 cursor-pointer flex-col items-center justify-center gap-1 rounded-tile bg-surface-subtle text-center text-[12px] leading-3.5 font-bold text-ink-700 shadow-ring transition-all duration-180 hover:bg-surface-muted peer-focus-visible:bg-surface peer-focus-visible:shadow-focus peer-disabled:cursor-wait peer-disabled:opacity-60"
            >
              <CameraIcon className="size-5" />
              Add photos
            </label>
          </div>
        )}
      </div>
      <p aria-live="polite" className="text-[13px] leading-4.75 text-ink-500 empty:hidden">
        {status}
      </p>
    </div>
  );
}
