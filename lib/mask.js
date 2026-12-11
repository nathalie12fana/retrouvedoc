// Confidentialité : n'expose que le minimum au public.
export function maskName(full = "") {
  return full.trim().split(/\s+/).map((p, i) => (i === 0 ? p : p[0] + ".")).join(" ");
}
export function maskNumber(n = "") {
  return n ? "•".repeat(Math.max(n.length - 2, 0)) + n.slice(-2) : "";
}
// Le public ne reçoit jamais la photo lisible : uniquement une miniature illisible (preview).
export function publicItem(i) {
  return {
    id: String(i._id), type: i.type, holderName: maskName(i.holderName), number: maskNumber(i.number),
    location: i.location, date: i.date, status: i.status, preview: i.preview || null,
  };
}
