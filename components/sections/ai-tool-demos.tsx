import { ArrowUpRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { YouTubeEmbed } from "@/components/media/youtube-embed";
import { GEMINI_DEMO_VIDEO_ID, MIRO_DEMO_VIDEO_ID, PROTOTYPE_URL } from "@/lib/demo";
import { cn } from "@/lib/utils";

const DEMOS = [
    {
        tool: "Miro",
        id: MIRO_DEMO_VIDEO_ID,
        title: "Miro x ADXC demo",
        poster: "/youtube-thumbnail-adxc-miro-demo.png",
    },
    {
        tool: "Gemini",
        id: GEMINI_DEMO_VIDEO_ID,
        title: "Gemini x ADXC demo",
        poster: undefined, // TODO: add thumbnail once the video is uploaded
    },
];

export function AiToolDemos({ className }: { className?: string }) {
    return (
        <section className={cn(className)}>
            {/* Desktop: title + CTA in a header row, videos below. Mobile: title, videos, then CTA */}
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-x-10 md:gap-y-12">
                    <h2 className="order-1 mx-auto max-w-xl text-balance text-center text-heading md:mx-0 md:text-left">
                        See ADXC working inside AI tools
                    </h2>

                    <div className="order-3 flex flex-col items-center gap-4 rounded-xl bg-primary p-5 text-center text-primary-foreground shadow-lg sm:flex-row sm:text-left md:order-2 md:max-w-[30rem]">
                        <div>
                            <p className="font-semibold">See it in action</p>
                            <p className="mt-1 text-sm text-primary-subtle">
                                Explore the platform yourself and discover how it can transform workflows
                            </p>
                        </div>
                        <Button asChild className="shrink-0 bg-card text-primary hover:bg-primary-subtle">
                            <a href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">
                                Try it yourself
                                <ArrowUpRight className="size-4" />
                            </a>
                        </Button>
                    </div>

                <ul className="order-2 grid grid-cols-1 gap-6 md:order-3 md:col-span-2 md:grid-cols-2">
                    {DEMOS.map((demo) => (
                        <li key={demo.tool} className="space-y-3">
                            {demo.id ? (
                                <YouTubeEmbed id={demo.id} title={demo.title} poster={demo.poster} className="shadow-lg" />
                            ) : (
                                <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border-4 bg-card text-muted-foreground">
                                    <span className="flex size-12 items-center justify-center rounded-full bg-muted">
                                        <Play className="ml-0.5 size-5" aria-hidden />
                                    </span>
                                    <p className="text-sm">Demo coming soon</p>
                                </div>
                            )}
                            <h3 className="text-center text-lg">{demo.tool}</h3>
                        </li>
                    ))}
                </ul>

            </div>
        </section>
    );
}
