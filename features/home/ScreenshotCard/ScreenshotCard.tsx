"use client";

import { ImageDropzone } from "@/components/ui/ImageDropzone/ImageDropzone";
import { useNotice } from "@/components/ui/Notice/NoticeProvider";

/** Screenshots must never be stored. When parsing is added, send the image to the server and discard it. */
export function ScreenshotCard() {
  const showNotice = useNotice();

  return (
    <ImageDropzone
      title="Drop LinkedIn JD Screenshot"
      description="Or press Ctrl+V or Cmd+V to paste. You check the details before anything is saved."
      buttonLabel="Upload Screenshot"
      onImage={() => showNotice("Reading screenshots is not available yet. Your image was not uploaded.")}
      onInvalidFile={() => showNotice("That file is not an image. Try a PNG or JPG screenshot.")}
    />
  );
}
