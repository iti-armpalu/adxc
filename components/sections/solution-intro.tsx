import { cn } from "@/lib/utils";

const EMPHASIS = "font-semibold text-brand-200";

// Single smooth diagonal: dark behind the logo, lighter behind the description
const BACKGROUND =
    "linear-gradient(110deg, var(--color-brand-950) 0%, var(--color-brand-800) 40%, var(--color-brand-700) 70%, var(--color-brand-600) 100%)";

export function SolutionIntro({ className }: { className?: string }) {
    return (
        <section
            className={cn("bg-brand-700", className)}
            style={{ backgroundImage: BACKGROUND }}
        >
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 sm:py-28 md:grid-cols-[auto_1px_1fr] md:gap-14">
                <div className="text-center md:text-left">
                    <p className="text-caption mb-6 text-brand-200">The solution</p>
                    {/* The logo is the section heading; plain <img> for SVG per convention */}
                    <h2>
                        <img
                            src="/adxc-logo-with-tagline.svg"
                            alt="ADXC, the Agentic Data Exchange"
                            className="mx-auto h-16 w-auto brightness-0 invert sm:h-20 md:mx-0 md:h-24"
                        />
                    </h2>
                </div>

                <div aria-hidden className="hidden self-stretch bg-white/20 md:block" />

                <p className="text-balance text-center text-2xl leading-[1.15] text-brand-100 sm:text-3xl md:text-left lg:text-4xl">
                    The data exchange <span className={EMPHASIS}>connecting AI tools</span> to the world&apos;s
                    most trusted <span className={EMPHASIS}>data providers</span>, on a{" "}
                    <span className={EMPHASIS}>pay per answer model</span>
                </p>
            </div>
        </section>
    );
}