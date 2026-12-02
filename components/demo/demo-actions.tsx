"use client";

import { ArrowUpRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemoVideo } from "@/components/demo/demo-video-provider";
import { MIRO_DEMO_EMBED_URL, PROTOTYPE_URL } from "@/lib/demo";
import { cn } from "@/lib/utils";

type Props = {
    layout?: "inline" | "stacked" | "section";
    onAction?: () => void; // e.g. close the menu sheet
    videoUrl?: string;
    prototypeUrl?: string;
};

const wrapperClass = {
    inline: "adxc-brand flex items-center gap-2",
    stacked: "adxc-brand flex flex-col gap-2",
    section: "adxc-brand flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center sm:gap-4",
};

export function DemoActions({
    layout = "inline",
    onAction,
    videoUrl = MIRO_DEMO_EMBED_URL,
    prototypeUrl = PROTOTYPE_URL,
}: Props) {
    const { openVideo } = useDemoVideo();
    const size = layout === "section" ? "lg" : "default";
    const btnClass = cn(layout === "stacked" && "w-full", layout === "section" && "sm:px-8");

    return (
        <div className={cn("adxc-brand flex gap-2", wrapperClass[layout])}>
            <Button
                variant="outline"
                size={size}
                className={btnClass}
                onClick={() => {
                    onAction?.();
                    openVideo(videoUrl, "ADXC in action: Miro demo");
                }}
            >
                <Play className="size-4" />
                Watch ADXC in action
            </Button>

            <Button size={size} asChild className={btnClass}>
                <a href={prototypeUrl} target="_blank" rel="noopener noreferrer" onClick={onAction}>
                    Try it yourself
                    <ArrowUpRight className="size-4" />
                </a>
            </Button>
        </div>
    );
}