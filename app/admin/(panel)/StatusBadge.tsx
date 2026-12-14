import { STATUS_LABEL, type BookingStatus } from "@/lib/site";

export const StatusBadge = ({ s }: { s: BookingStatus }) => <span className={`badge ${s}`}>{STATUS_LABEL[s]}</span>;

export const fmt = (d: Date | null | undefined, withTime = true) =>
  d
    ? d.toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}), timeZone: "Europe/London" })
    : "—";
