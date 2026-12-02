import { Play } from "lucide-react";
import { YouTubeEmbed } from "@/components/media/youtube-embed";
import { GEMINI_DEMO_VIDEO_ID, MIRO_DEMO_VIDEO_ID } from "@/lib/demo";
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
        poster: "/youtube-thumbnail-adxc-gemini-demo.png",
    },
];

export function AiToolDemos({ className }: { className?: string }) {
    return (
        <section className={cn(className)}>
            <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 sm:py-24">
                <h2 className="mx-auto max-w-xl text-balance text-center text-heading">
                    See ADXC working inside AI tools
                </h2>

                <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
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
