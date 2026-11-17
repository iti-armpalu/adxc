"use client";

import { useState } from "react";
import { CalculatorSection } from "@/components/calculator/calculator-section";
import { SliderField } from "@/components/calculator/fields";
import { PLATFORM_TIERS, platformAnnualRevenue, type TierId } from "@/lib/calculator/ai-platforms";

const DEFAULT_COUNTS = Object.fromEntries(
    PLATFORM_TIERS.map((t) => [t.id, t.defaultValue])
) as Record<TierId, number>;

export function ArrCalculator({ className }: { className?: string }) {
    const [counts, setCounts] = useState(DEFAULT_COUNTS);

    return (
        <CalculatorSection
            className={className}
            title="Calculate your potential revenue"
            description="See how much recurring revenue your platform could earn through ADXC."
            resultLabel="ARR"
            annual={platformAnnualRevenue(counts)}
            note="Estimated revenue based on your share of ADXC fees from clients' data spend, by client tier."
        >
            <div className="space-y-8">
                <p className="text-caption text-xs text-muted-foreground">Number of clients using ADXC via your platform</p>
                {PLATFORM_TIERS.map((tier) => (
                    <SliderField
                        key={tier.id}
                        label={tier.label}
                        value={counts[tier.id]}
                        onChange={(v) => setCounts((prev) => ({ ...prev, [tier.id]: v }))}
                        min={0}
                        max={tier.max}
                        step={tier.step}
                    />
                ))}
            </div>
        </CalculatorSection>
    );
}