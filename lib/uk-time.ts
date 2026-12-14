/** Interpret a "YYYY-MM-DDTHH:mm" wall-clock time as UK time (GMT/BST) and return the UTC instant. */
export function ukLocalToDate(local: string): Date | null {
  const m = local.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m) return null;
  const [, y, mo, d, h, mi] = m.map(Number);
  const asUtc = Date.UTC(y, mo - 1, d, h, mi);
  // London's offset at that moment (0 in winter, +60 in summer); a second pass handles DST edges.
  const offset = (t: number) => {
    const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
      .formatToParts(new Date(t))
      .reduce<Record<string, number>>((a, x) => (x.type !== "literal" ? { ...a, [x.type]: Number(x.value) } : a), {});
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t;
  };
  let t = asUtc - offset(asUtc);
  t = asUtc - offset(t);
  return new Date(t);
}
