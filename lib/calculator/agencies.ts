// Source: Josh's agency earnings calculator (2 Dec 2026).
// Agencies earn up to 10% of their clients' spend on data via ADXC; calculated at the full 10%.
export const AGENCY_SHARE_OF_SPEND = 0.1;

export type AgencyTierId = "small" | "medium" | "large";

export const AGENCY_TIERS: {
    id: AgencyTierId;
    label: string;
    clients: number; // default
    clientsMax: number;
    spend: number; // default avg annual research spend per client
    spendMax: number;
    spendStep: number;
}[] = [
    { id: "small", label: "Small clients", clients: 10, clientsMax: 100, spend: 50_000, spendMax: 250_000, spendStep: 5_000 },
    { id: "medium", label: "Medium clients", clients: 5, clientsMax: 50, spend: 100_000, spendMax: 500_000, spendStep: 10_000 },
    { id: "large", label: "Large clients", clients: 1, clientsMax: 20, spend: 200_000, spendMax: 2_000_000, spendStep: 25_000 },
];

export type AgencyTierState = Record<AgencyTierId, { clients: number; spend: number }>;

export const agencyEarningsPerClient = (spend: number) => Math.max(0, spend) * AGENCY_SHARE_OF_SPEND;

// Sum across tiers of clients × avg annual research spend × 10%
export function agencyAnnualRevenue(state: AgencyTierState) {
    return AGENCY_TIERS.reduce(
        (sum, t) => sum + Math.max(0, state[t.id].clients) * agencyEarningsPerClient(state[t.id].spend),
        0
    );
}

export function agencyTotals(state: AgencyTierState) {
    return AGENCY_TIERS.reduce(
        (acc, t) => ({
            clients: acc.clients + state[t.id].clients,
            spend: acc.spend + state[t.id].clients * state[t.id].spend,
        }),
        { clients: 0, spend: 0 }
    );
}
