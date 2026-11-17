const ADXC_FEE = 0.4; // ADXC fee as % of client data spend
const PLATFORM_SHARE = 0.2; // platform's share of the ADXC fee

export type TierId = "small" | "medium" | "large";

export const PLATFORM_TIERS: {
    id: TierId;
    label: string;
    annualSpend: number; // avg annual data spend via ADXC per client
    defaultValue: number;
    max: number;
    step: number;
}[] = [
        { id: "small", label: "Small clients", annualSpend: 1_200, defaultValue: 1_000, max: 10_000, step: 100 },
        { id: "medium", label: "Medium clients", annualSpend: 29_016, defaultValue: 100, max: 1_000, step: 10 },
        { id: "large", label: "Large clients", annualSpend: 145_080, defaultValue: 5, max: 100, step: 1 },
    ];

export function platformAnnualRevenue(counts: Record<TierId, number>) {
    const spend = PLATFORM_TIERS.reduce((sum, t) => sum + counts[t.id] * t.annualSpend, 0);
    return spend * ADXC_FEE * PLATFORM_SHARE;
}