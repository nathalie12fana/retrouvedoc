const RE = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;

// Valide une image envoyée en data-URL : format autorisé et taille maximale.
export function cleanImage(value, maxChars) {
  if (value === undefined || value === null || value === "") return undefined;
  if (typeof value !== "string" || value.length > maxChars || !RE.test(value)) throw new Error("IMAGE_INVALID");
  return value;
}

export function parseDataUrl(dataUrl = "") {
  const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(dataUrl);
  return m ? { mime: m[1], buffer: Buffer.from(m[2], "base64") } : null;
}
