import { cn } from "@/lib/utils";

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

// Same user avatar everywhere in the revenue model, at different sizes
export function Avatar({ className }: { className?: string }) {
    return (
        <span
            aria-hidden
            className={cn(
                "flex shrink-0 items-center justify-center rounded-full border bg-muted font-medium text-foreground",
                className
            )}
        >
            J
        </span>
    );
}

export type Segment = { amount: number; color: string; dark?: boolean };

// Proportional bar with the amount inside each segment.
// `filled={false}` leaves empty slots; switching to true fills each slot left to right
// (all segments at once). Emptying fades out, so it never "rewinds".
export function SplitBar({
    total,
    segments,
    filled = true,
}: {
    total: number;
    segments: Segment[];
    filled?: boolean;
}) {
    return (
        <div aria-hidden className="flex h-12 gap-0.5 overflow-hidden rounded-lg">
            {segments.map(({ amount, color, dark }, i) => (
                <div
                    key={i}
                    className="relative flex items-center justify-center overflow-hidden bg-muted"
                    style={{ width: `${(amount / total) * 100}%` }}
                >
                    <span
                        className="absolute inset-0 origin-left motion-reduce:transition-none"
                        style={{
                            backgroundColor: color,
                            transform: filled ? "scaleX(1)" : "scaleX(0)",
                            opacity: filled ? 1 : 0,
                            transition: filled
                                ? "transform 1200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 0ms"
                                : "opacity 500ms ease, transform 0ms 500ms",
                        }}
                    />
                    <span
                        className={cn(
                            "relative whitespace-nowrap text-xs font-semibold tabular-nums transition-opacity duration-500 motion-reduce:transition-none sm:text-sm",
                            dark ? "text-brand-900" : "text-white",
                            filled ? "opacity-100 delay-700" : "opacity-0"
                        )}
                    >
                        {usd(amount)}
                    </span>
                </div>
            ))}
        </div>
    );
}

// The amount is shown inside the bar (which is aria-hidden), so here it's for screen readers only
export function Legend({
    amount,
    label,
    note,
    color,
    align = "left",
}: {
    amount: number;
    label: string;
    note?: string;
    color: string;
    align?: "left" | "right";
}) {
    return (
        <div className={cn(align === "right" && "text-right")}>
            <p className={cn("flex items-center gap-1.5 text-sm text-foreground-alt", align === "right" && "justify-end")}>
                <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: color }} aria-hidden />
                <span className="sr-only">{usd(amount)} </span>
                {label}
            </p>
            {note && <p className="text-xs text-muted-foreground">{note}</p>}
        </div>
    );
}

// Branch connector above a SplitBar: one stem splits into a neutral line for each segment, with a
// segment-coloured dot travelling from the stem into every segment. Centres come from the same amounts as the bar.
export function SplitConnector({ total, segments }: { total: number; segments: Segment[] }) {
    const widths = segments.map(({ amount }) => (amount / total) * 100);
    const starts = widths.map((_, i) => widths.slice(0, i).reduce((a, b) => a + b, 0));
    const centres = widths.map((w, i) => starts[i] + w / 2);
    // Mirror the outer drops around the stem so the split looks balanced,
    // as long as the mirrored point still lands inside the last segment
    const n = centres.length - 1;
    const mirrored = 100 - centres[0];
    if (n > 0 && mirrored > starts[n] && mirrored < 100) centres[n] = mirrored;
    const first = centres[0];
    const last = centres[n];

    return (
        <div aria-hidden className="relative h-9 sm:h-10">
            <span className="absolute left-1/2 top-0 h-1/2 w-px -translate-x-1/2 bg-border-4" />
            <span
                className="absolute top-1/2 h-px bg-border-4"
                style={{ left: `${first}%`, width: `${last - first}%` }}
            />
            {centres.map((x, i) => (
                <span
                    key={`line-${i}`}
                    className="absolute bottom-0 top-1/2 w-px -translate-x-1/2 bg-border-4"
                    style={{ left: `${x}%` }}
                />
            ))}

            {/* Travelling dots, one per segment, moving together so they read as one dot splitting */}
            {segments.map(({ color }, i) => (
                <span
                    key={`dot-${i}`}
                    className="absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full motion-reduce:hidden"
                    style={
                        {
                            "--x": `${centres[i]}%`,
                            backgroundColor: color,
                            animation: "adxc-branch 2.8s ease-in-out infinite",
                        } as React.CSSProperties
                    }
                />
            ))}
        </div>
    );
}
