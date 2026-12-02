"use client";

import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemoVideo } from "@/components/demo/demo-video-provider";
import { MIRO_DEMO_EMBED_URL } from "@/lib/demo";
import { cn } from "@/lib/utils";

type Props = {
    layout?: "inline" | "stacked" | "section";
    onAction?: () => void; // e.g. close the menu sheet
    videoUrl?: string;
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
}: Props) {
    const { openVideo } = useDemoVideo();
    const size = layout === "section" ? "lg" : "default";
    const btnClass = cn(layout === "stacked" && "w-full", layout === "section" && "sm:px-8");

    return (
        <div className={cn("adxc-brand flex gap-2", wrapperClass[layout])}>
            <Button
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
        </div>
    );
}