import { BRAND } from "@/lib/brands";

export function Preloader() {
  return (
    <div id="pre">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BRAND.logo} alt={BRAND.short} />
        <i><b /></i>
      </div>
    </div>
  );
}
