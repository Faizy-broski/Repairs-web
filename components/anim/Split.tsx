import { Fragment } from "react";

/**
 * Wraps each word in the masked `.w > span` markup the artifact's split() produced at runtime,
 * so GSAP can animate the words without React fighting DOM mutation.
 */
export function W({ children }: { children: string }) {
  const parts = children.split(/(\s+)/);
  return (
    <>
      {parts.map((t, i) => {
        if (!t) return null;
        if (/^\s+$/.test(t)) return <Fragment key={i}> </Fragment>;
        return (
          <span className="w" key={i}>
            <span>{t}</span>
          </span>
        );
      })}
    </>
  );
}
