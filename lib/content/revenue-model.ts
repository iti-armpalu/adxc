// Source: ADXC revenue model (illustrative $100 user spend). Update figures here only.

export type Party = "platform" | "provider" | "adxc";

export const PARTY_COLOR: Record<Party, string> = {
    platform: "var(--color-cyan-600)",
    provider: "var(--color-blue-600)",
    adxc: "var(--color-brand-600)",
};

export const REVENUE_MODEL = {
    spend: 100,
    serviceFee: 20,
    tokenValue: 80,
    // Split of the token value once spent
    tokenSplit: [
        { party: "platform", amount: 10, label: "Platform partner fee", note: "12.5% of token value (avg.)" },
        { party: "provider", amount: 42, label: "Data provider", note: "60% of Data Fee (avg.)" },
        { party: "adxc", amount: 28, label: "ADXC", note: "40% of Data Fee (avg.)" },
    ],
    // Where the full user spend ends up
    earnings: [
        {
            party: "platform",
            title: "AI platform",
            amount: 10,
            description: "Earns a share of the value of every token its users spend.",
        },
        {
            party: "provider",
            title: "Data provider",
            amount: 42,
            description:
                "Earns 60% of the Data Fee (varies by provider) on every query that uses its data, from customers its enterprise model can't reach.",
        },
        {
            party: "adxc",
            title: "ADXC",
            amount: 48,
            description: "$20 service fee to run the exchange, plus $28 from the Data Fee.",
        },
    ],
} as const satisfies {
    spend: number;
    serviceFee: number;
    tokenValue: number;
    tokenSplit: readonly { party: Party; amount: number; label: string; note: string }[];
    earnings: readonly { party: Party; title: string; amount: number; description: string }[];
};
