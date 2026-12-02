"use client";

import { useState } from "react";
import { CalculatorSection } from "@/components/calculator/calculator-section";
import { SliderField } from "@/components/calculator/fields";
import {
    AGENCY_TIERS,
    agencyAnnualRevenue,
    agencyEarningsPerClient,
    agencyTotals,
    type AgencyTierState,
} from "@/lib/calculator/agencies";
import { formatUsd } from "@/lib/calculator/format";

const DEFAULTS = Object.fromEntries(
    AGENCY_TIERS.map((t) => [t.id, { clients: t.clients, spend: t.spend }])
) as AgencyTierState;

export function RevenueCalculator({ className }: { className?: string }) {
    const [state, setState] = useState(DEFAULTS);
    const totals = agencyTotals(state);

    const update = (id: keyof AgencyTierState, key: "clients" | "spend", value: number) =>
        setState((prev) => ({ ...prev, [id]: { ...prev[id], [key]: value } }));

    const summary =
        totals.clients === 0
            ? "No clients added yet."
            : `${totals.clients.toLocaleString("en-US")} ${totals.clients === 1 ? "client" : "clients"} · ${formatUsd(totals.spend)} client spend.`;

    return (
        <CalculatorSection
            className={className}
            title="Calculate your potential revenue"
            description="Agencies earn up to 10% of their clients' spend on data via ADXC, paid as cashback or ADXC platform tokens. Set your client numbers and typical spend by client size."
            resultLabel="revenue"
            annual={agencyAnnualRevenue(state)}
            note={`${summary} Calculated at the full 10% share: number of clients × average annual research spend × 10%, summed across client sizes.`}
        >
            <div className="space-y-3">
                {AGENCY_TIERS.map((tier) => (
                    <fieldset key={tier.id} className="rounded-xl border bg-card p-4 sm:p-5">
                        <legend className="sr-only">{tier.label}</legend>
                        <div aria-hidden className="mb-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <span className="font-semibold text-foreground">{tier.label}</span>
                            <span className="text-xs text-muted-foreground">
                                {formatUsd(agencyEarningsPerClient(state[tier.id].spend))} to you per client per year
                            </span>
                        </div>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8">
                        <SliderField
                            label="No. clients using ADXC"
                            value={state[tier.id].clients}
                            onChange={(v) => update(tier.id, "clients", v)}
                            min={0}
                            max={tier.clientsMax}
                            step={1}
                            compact
                        />
                        <SliderField
                            label="Avg. annual research spend per client"
                            value={state[tier.id].spend}
                            onChange={(v) => update(tier.id, "spend", v)}
                            min={0}
                            max={tier.spendMax}
                            step={tier.spendStep}
                            format={formatUsd}
                            compact
                        />
                        </div>
                    </fieldset>
                ))}
            </div>
        </CalculatorSection>
    );
}
