"use client";

import { useNotice } from "@/components/ui/feedback/Notice/NoticeProvider";
import { ImageDropzone } from "@/components/ui/inputs/ImageDropzone/ImageDropzone";

/** Not working yet; pasting text comes first. Screenshots must never be stored. When parsing is added, send the image to the server and discard it. */
export function ScreenshotCard() {
  const showNotice = useNotice();

  return (
    <ImageDropzone
      title="Use a Screenshot"
      description="Coming later. For now, paste the text of the job post."
      buttonLabel="Upload Screenshot"
      onImage={() => showNotice("Reading screenshots is not available yet. Your image was not uploaded.")}
      onInvalidFile={() => showNotice("That file is not an image. Try a PNG or JPG screenshot.")}
    />
  );
}
