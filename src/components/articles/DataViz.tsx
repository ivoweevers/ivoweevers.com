import type { ReactNode } from "react";

/**
 * Lightweight, presentational data visualisations for long-form articles.
 * They intentionally use the sans (Geologica) font so numbers stay crisp
 * even inside the serif article body, and the brand accent for emphasis.
 */

interface StatProportionBarProps {
  primaryValue: string;
  primaryLabel: string;
  secondaryValue: string;
  secondaryLabel: string;
  /** Width of the accent fill, 0–100. */
  fillPercent: number;
  caption?: ReactNode;
}

/** Big number vs. total, with a proportion bar underneath. */
export function StatProportionBar({
  primaryValue,
  primaryLabel,
  secondaryValue,
  secondaryLabel,
  fillPercent,
  caption,
}: StatProportionBarProps) {
  return (
    <figure className="my-8 font-sans not-italic">
      <div className="flex items-end justify-between gap-6">
        <div>
          <div className="text-4xl md:text-5xl font-bold leading-none text-dark">
            {primaryValue}
          </div>
          <div className="mt-2 text-sm text-muted-foreground">
            {primaryLabel}
          </div>
        </div>
        <div className="text-right">
          <div className="text-xl md:text-2xl font-bold leading-none text-dark">
            {secondaryValue}
          </div>
          <div className="mt-2 text-sm text-muted-foreground">
            {secondaryLabel}
          </div>
        </div>
      </div>
      <div className="mt-4 h-4 w-full overflow-hidden rounded-full bg-[#e7ddc9]">
        <div
          className="h-full rounded-full bg-accent"
          style={{ width: `${Math.min(Math.max(fillPercent, 0), 100)}%` }}
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

interface BigStatProps {
  value: string;
  label: string;
  caption?: ReactNode;
}

/** A single large headline number with a short label. */
export function BigStat({ value, label, caption }: BigStatProps) {
  return (
    <figure className="my-8 font-sans not-italic">
      <div className="text-5xl md:text-6xl font-bold leading-none text-dark">
        {value}
      </div>
      <div className="mt-3 h-1 w-12 rounded-full bg-accent" />
      <div className="mt-3 text-base md:text-lg font-semibold text-dark">
        {label}
      </div>
      {caption && (
        <figcaption className="mt-2 text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

interface FunnelStep {
  label: string;
  value: number;
  /** Optional pre-formatted value to display instead of value.toLocaleString(). */
  display?: string;
}

interface StatFunnelProps {
  steps: FunnelStep[];
  caption?: ReactNode;
}

/** Horizontal funnel: bars scaled to the largest step. */
export function StatFunnel({ steps, caption }: StatFunnelProps) {
  const max = Math.max(...steps.map((s) => s.value), 1);

  return (
    <figure className="my-8 font-sans not-italic">
      <div className="space-y-3">
        {steps.map((step) => {
          const pct = (step.value / max) * 100;
          return (
            <div key={step.label}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-semibold text-dark">{step.label}</span>
                <span className="font-semibold tabular-nums text-dark">
                  {step.display ?? step.value.toLocaleString("en-GB")}
                </span>
              </div>
              <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[#e7ddc9]">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: `${Math.max(pct, 2)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      {caption && (
        <figcaption className="mt-3 text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
