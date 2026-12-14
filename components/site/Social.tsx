import { SOCIAL } from "@/lib/content";
import { Icon } from "./Icon";

export function SocialLinks() {
  return (
    <>
      {SOCIAL.map(([n, p]) => (
        <a href="#top" aria-label={n} key={n}><Icon d={p} /></a>
      ))}
    </>
  );
}
