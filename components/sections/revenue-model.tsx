import { PARTY_COLOR, REVENUE_MODEL } from "@/lib/content/revenue-model";
import { cn } from "@/lib/utils";
import { Avatar, Legend, SplitBar, SplitConnector, usd } from "@/components/revenue-model/parts";

const { spend, serviceFee, tokenValue, tokenSplit, earnings } = REVENUE_MODEL;
const TOKEN_COLOR = "var(--color-brand-300)";

const TOP_UP_SEGMENTS = [
    { amount: serviceFee, color: PARTY_COLOR.adxc },
    { amount: tokenValue, color: TOKEN_COLOR, dark: true },
];
const SPEND_SEGMENTS = tokenSplit.map((s) => ({ amount: s.amount, color: PARTY_COLOR[s.party] }));

export function RevenueModel({ className }: { className?: string }) {
    return (
        <section className={cn(className)}>
            <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 sm:py-24">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-caption mb-3 text-muted-foreground">Revenue model</p>
                    <h2 className="text-balance text-heading">ADXC revenue model</h2>
                    <p className="mt-4 text-pretty text-lg text-foreground-alt">
                        Users buy ADXC tokens and spend them inside the AI platforms they already use, to get
                        answers backed by premium data. Every dollar ends up with one of three parties.
                    </p>
                </div>

                {/* Steps */}
                <ol className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:grid-rows-[auto_auto_1fr] lg:gap-x-6 lg:gap-y-0">
                    <Step
                        n={1}
                        title="User buys tokens"
                        description="Users top up their ADXC wallet, buying tokens they can spend on data. ADXC takes a service fee to run the exchange, the rest becomes token value."
                    >
                        <TopUpIllustration />
                    </Step>

                    <Step
                        n={2}
                        title="User spends tokens"
                        description="Users connect ADXC to their platform of choice (e.g. Miro, Gemini) and spend tokens. The platform earns a fee from the token value. The remaining Data Fee is split between providers whose data answers the question, and ADXC."
                    >
                        <SpendIllustration />
                    </Step>
                </ol>

                {/* Result */}
                <div className="space-y-8 rounded-xl border bg-card p-6 shadow-sm sm:p-10">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-caption mb-3 text-muted-foreground">The result</p>
                        <h3>Everyone earns</h3>
                        <p className="mt-3 text-pretty text-foreground-alt">
                            Once the tokens are spent, the user&apos;s spend is split between each party,
                            incentivising everyone to sell ADXC.
                        </p>
                    </div>

                    <div aria-hidden>
                        <div className="mb-2 flex justify-between text-xs text-muted-foreground">
                            <span>User spend</span>
                            <span className="font-semibold text-foreground">{usd(spend)}</span>
                        </div>
                        <SplitBar
                            total={spend}
                            segments={earnings.map((e) => ({ amount: e.amount, color: PARTY_COLOR[e.party] }))}
                        />
                    </div>

                    <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {earnings.map((e) => {
                            return (
                                <li
                                    key={e.party}
                                    className="rounded-lg border border-t-4 bg-card p-5"
                                    style={{ borderTopColor: PARTY_COLOR[e.party] }}
                                >
                                    <p className="text-sm font-semibold text-foreground">{e.title}</p>
                                    <p
                                        className="mt-2 text-4xl font-semibold tracking-tight tabular-nums"
                                        style={{ color: PARTY_COLOR[e.party] }}
                                    >
                                        {usd(e.amount)}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {Math.round((e.amount / spend) * 100)}% of spend
                                    </p>
                                    <p className="mt-3 text-sm leading-relaxed text-foreground-alt">{e.description}</p>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <p className="text-center text-xs italic text-muted-foreground">Illustrative revenue split</p>
            </div>
        </section>
    );
}

/* ---------- Step 2: question spends tokens → three-way split ---------- */

/* ---------- Step 1: wallet top-up → service fee + token value ---------- */

function TopUpIllustration() {
    return (
        <div>
            <ActivityCard
                title="User tops up ADXC wallet"
                detail={`Wallet balance +${usd(spend)}`}
                amount={spend}
            />

            <div>
                <SplitConnector total={spend} segments={TOP_UP_SEGMENTS} />
                <SplitBar total={spend} segments={TOP_UP_SEGMENTS} />
                <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <Legend amount={serviceFee} label="ADXC service fee" color={PARTY_COLOR.adxc} />
                    <Legend amount={tokenValue} label="Token value" color={TOKEN_COLOR} align="right" />
                </div>
            </div>
        </div>
    );
}

function SpendIllustration() {
    return (
        <div>
            <ActivityCard
                title="“How is my brand perceived?”"
                srPrefix="User asks: "
                detail={`Spends ${usd(tokenValue)} in tokens`}
                amount={tokenValue}
            />

            <div>
                <SplitConnector total={tokenValue} segments={SPEND_SEGMENTS} />
                <SplitBar total={tokenValue} segments={SPEND_SEGMENTS} />
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {tokenSplit.map((s) => (
                        <li key={s.label}>
                            <Legend amount={s.amount} label={s.label} note={s.note} color={PARTY_COLOR[s.party]} />
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

/* ---------- Shared pieces ---------- */

function Step({
    n,
    title,
    description,
    children,
}: {
    n: number;
    title: string;
    description: string;
    children: React.ReactNode;
}) {
    return (
        <li className="flex flex-col rounded-xl border bg-card p-6 shadow-sm sm:p-8 lg:row-span-3 lg:grid lg:grid-rows-subgrid lg:gap-0">
            <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-subtle font-bold tabular-nums text-primary">
                    {n}
                </span>
                <h3 className="text-lg">{title}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-foreground-alt">{description}</p>
            {/* Shares a row with the other step's panel on desktop: same height, graphs top-aligned */}
            <div className="mt-8 rounded-lg bg-accent-0 p-5 sm:p-6">{children}</div>
        </li>
    );
}

// One card style for both steps: who did what, the effect on the wallet, and the amount.
// In step 2 the title is the user's question, in quotes.
function ActivityCard({
    title,
    srPrefix,
    detail,
    amount,
}: {
    title: string;
    srPrefix?: string;
    detail: string;
    amount: number;
}) {
    return (
        <div className="mx-auto flex w-fit max-w-full items-center gap-3 rounded-xl border bg-card py-2 pl-2 pr-4 shadow-sm">
            <Avatar className="size-7 text-xs" />
            <div className="min-w-0">
                <p className="truncate text-sm font-medium text-brand-900">
                    {srPrefix && <span className="sr-only">{srPrefix}</span>}
                    {title}
                </p>
                <p className="text-xs text-muted-foreground">{detail}</p>
            </div>
            <span className="ml-3 text-lg font-semibold tabular-nums text-primary">{usd(amount)}</span>
        </div>
    );
}

