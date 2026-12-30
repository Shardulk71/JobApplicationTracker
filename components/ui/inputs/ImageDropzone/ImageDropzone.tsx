"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import clsx from "clsx";
import { useEffect, useEffectEvent, useRef, useState, type DragEvent } from "react";
import { AddImageIcon } from "@/components/ui/icons/icons";
import { ToneAvatar } from "@/components/ui/labels/ToneAvatar/ToneAvatar";
import styles from "./ImageDropzone.module.css";

type ImageDropzoneProps = {
  title: string;
  description: string;
  buttonLabel: string;
  onImage: (image: File) => void;
  /** Called when the user drops or picks something that is not an image. */
  onInvalidFile: () => void;
  className?: string;
};

/** Accepts one image by drop, paste or file picker. It does not upload anything itself. */
export function ImageDropzone({
  title,
  description,
  buttonLabel,
  onImage,
  onInvalidFile,
  className,
}: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    const image = Array.from(files).find((file) => file.type.startsWith("image/"));
    if (image) onImage(image);
    else onInvalidFile();
  }

  // Pasting works anywhere on the page. Text and other content is left alone.
  const handlePaste = useEffectEvent((event: ClipboardEvent) => {
    const image = Array.from(event.clipboardData?.files ?? []).find((file) => file.type.startsWith("image/"));
    if (!image) return;
    event.preventDefault();
    onImage(image);
  });

  useEffect(() => {
    const listener = (event: ClipboardEvent) => handlePaste(event);
    document.addEventListener("paste", listener);
    return () => document.removeEventListener("paste", listener);
  }, []);

  function handleDragLeave(event: DragEvent<HTMLElement>) {
    // Moving over a child element also fires this event.
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsDragging(false);
  }

  return (
    <section
      aria-label={title}
      className={clsx(styles.imageDropzone, isDragging && styles.dragging, className)}
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={handleDragLeave}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        handleFiles(event.dataTransfer.files);
      }}
    >
      <ToneAvatar shape="square" className={styles.icon}>
        <AddImageIcon />
      </ToneAvatar>
      <Typography variant="h4" component="h2">
        {title}
      </Typography>
      <Typography variant="body2" color="textSecondary">
        {description}
      </Typography>
      <Button variant="contained" size="small" fullWidth onClick={() => inputRef.current?.click()} className={styles.button}>
        {buttonLabel}
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => {
          handleFiles(event.target.files);
          // Lets the user pick the same file again.
          event.target.value = "";
        }}
      />
    </section>
  );
}
