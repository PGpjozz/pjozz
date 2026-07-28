import fs from "fs";
import path from "path";

/** Absolute filesystem path to the logo asset (for PDF rendering). */
export function brandLogoFilePath(): string {
  return path.join(process.cwd(), "public", "brand", "pjozz-logo.png");
}

let cachedDataUri: string | null = null;

function detectImageMime(buf: Buffer): "image/jpeg" | "image/png" | "image/webp" | "image/gif" {
  // File on disk is named .png historically but may actually be JPEG — sniff magic bytes.
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return "image/png";
  }
  if (
    buf.length >= 12 &&
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "image/webp";
  }
  if (buf.length >= 6 && buf.toString("ascii", 0, 3) === "GIF") return "image/gif";
  return "image/jpeg";
}

/**
 * Data URI for @react-pdf Image — MIME is sniffed from file bytes (not the extension).
 * Server-only: never import from client components.
 */
export function brandLogoDataUri(): string {
  if (cachedDataUri) return cachedDataUri;
  const file = brandLogoFilePath();
  const buf = fs.readFileSync(file);
  const mime = detectImageMime(buf);
  cachedDataUri = `data:${mime};base64,${buf.toString("base64")}`;
  return cachedDataUri;
}

/** Raw buffer + mime for callers that prefer Buffer sources. */
export function brandLogoBuffer(): { data: Buffer; mime: string } {
  const buf = fs.readFileSync(brandLogoFilePath());
  return { data: buf, mime: detectImageMime(buf) };
}
