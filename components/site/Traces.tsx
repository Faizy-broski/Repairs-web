// Circuit-trace SVG paths, generated from point arrays exactly as the artifact did.
export function Traces({ data, delayStep, baseDur, blink }: { data: number[][]; delayStep: number; baseDur: number; blink?: boolean }) {
  return (
    <>
      {data.map((p, i) => {
        const pts: string[] = [];
        for (let j = 0; j < p.length; j += 2) pts.push(`${p[j]} ${p[j + 1]}`);
        const d = "M" + pts.join(" L");
        const [cx, cy] = pts[pts.length - 1].split(" ");
        return (
          <g key={i}>
            <path className="base" d={d} />
            <path className="pulse" d={d} style={{ animationDelay: `${-i * delayStep}s`, animationDuration: `${baseDur + (i % 3)}s` }} />
            <circle
              className={blink && i % 2 ? "on" : undefined}
              cx={cx}
              cy={cy}
              r="5"
              style={blink ? { animationDelay: `${-i * 0.4}s` } : undefined}
            />
          </g>
        );
      })}
    </>
  );
}
