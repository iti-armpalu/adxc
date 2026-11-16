// Agency's share of their clients' data spend through ADXC
const AGENCY_SHARE_OF_SPEND = 0.1;

export function agencyAnnualRevenue(clients: number, avgAnnualDataSpend: number) {
    return Math.max(0, clients) * Math.max(0, avgAnnualDataSpend) * AGENCY_SHARE_OF_SPEND;
}