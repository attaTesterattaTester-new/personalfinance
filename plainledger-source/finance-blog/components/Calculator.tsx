"use client";
import { useState } from "react";
import { budget, savingsGoal, compound, payoff, emergencyFund, type Debt } from "@/lib/calc";

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

type Field = [key: string, label: string, initial: number, min: number, max: number];
const M = 1e9;
const fields: Record<string, Field[]> = {
  budget: [["income", "Monthly take-home pay ($)", 4000, 1, M], ["needs", "Needs ($)", 2000, 0, M], ["wants", "Wants ($)", 1200, 0, M], ["savings", "Savings and extra debt payments ($)", 800, 0, M]],
  "savings-goal": [["goal", "Goal ($)", 10000, 1, M], ["current", "Already saved ($)", 1000, 0, M], ["apy", "APY (%)", 3, 0, 100], ["months", "Months to goal", 24, 1, 1200]],
  "compound-interest": [["principal", "Starting amount ($)", 5000, 0, M], ["monthly", "Monthly contribution ($)", 200, 0, M], ["rate", "Annual rate (%)", 6, 0, 100], ["years", "Years", 20, 1, 80]],
  "debt-payoff": [["extra", "Extra monthly payment ($)", 100, 0, M]],
  "emergency-fund": [["expenses", "Essential monthly expenses ($)", 3000, 1, M], ["coverage", "Months of expenses to cover", 6, 1, 36], ["saved", "Already saved ($)", 3000, 0, M], ["monthly", "Monthly contribution ($)", 500, 0, M]],
};

export default function Calculator({ type }: { type: string }) {
  const list = fields[type];
  const [values, setValues] = useState<Record<string, string>>(Object.fromEntries(list.map((f) => [f[0], String(f[2])])));
  const [debts, setDebts] = useState([["5000", "22", "150"], ["2000", "12", "60"]]);

  const n: Record<string, number> = {};
  const errors: string[] = [];
  const check = (raw: string, label: string, min: number, max: number) => {
    const v = Number(raw);
    if (raw.trim() === "" || !Number.isFinite(v) || v < min || v > max) errors.push(`${label}: enter a number from ${min} to ${max.toLocaleString("en-US")}.`);
    return v;
  };
  for (const [k, label, , min, max] of list) n[k] = check(values[k], label, min, max);
  const parsed: Debt[] = type !== "debt-payoff" ? [] : debts.map((d, i) => ({
    balance: check(d[0], `Debt ${i + 1} balance`, 0, M),
    apr: check(d[1], `Debt ${i + 1} APR`, 0, 100),
    min: check(d[2], `Debt ${i + 1} minimum`, 0, M),
  }));

  function results(): [string, string][] {
    if (type === "budget") {
      const r = budget(n.income, n.needs, n.wants, n.savings);
      return [[r.left >= 0 ? "Left to assign" : "Over budget by", usd(Math.abs(r.left))], ["Needs share", `${r.needsPct.toFixed(1)}%`], ["Wants share", `${r.wantsPct.toFixed(1)}%`], ["Savings share", `${r.savingsPct.toFixed(1)}%`]];
    }
    if (type === "savings-goal") return [["Save each month", usd(savingsGoal(n.goal, n.current, n.apy, n.months))]];
    if (type === "compound-interest") {
      const r = compound(n.principal, n.monthly, n.rate, n.years);
      return [["Ending balance", usd(r.total)], ["You contributed", usd(r.contributed)], ["Growth", usd(r.interest)]];
    }
    if (type === "emergency-fund") {
      const r = emergencyFund(n.expenses, n.coverage, n.saved, n.monthly);
      return [["Target fund", usd(r.target)], ["Still needed", usd(r.gap)], ["Months to reach it", r.months === null ? "Add a contribution" : String(r.months)]];
    }
    return (["avalanche", "snowball"] as const).map((m) => {
      const r = payoff(parsed, n.extra, m);
      return [m === "avalanche" ? "Avalanche (highest APR first)" : "Snowball (smallest balance first)",
        r ? `${r.months} months, ${usd(r.interest)} interest` : "Not repaid: raise your payment"];
    });
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <form onSubmit={(e) => e.preventDefault()} noValidate className="space-y-4">
        {type === "debt-payoff" && debts.map((d, i) => (
          <fieldset key={i} className="grid grid-cols-3 gap-2">
            <legend className="font-semibold">Debt {i + 1}</legend>
            {["Balance ($)", "APR (%)", "Minimum ($)"].map((label, j) => (
              <label key={label} className="text-sm">{label}
                <input type="number" inputMode="decimal" min="0" value={d[j]} className="field"
                  onChange={(e) => setDebts(debts.map((row, r) => row.map((c, k) => (r === i && k === j ? e.target.value : c))))} />
              </label>
            ))}
          </fieldset>
        ))}
        {type === "debt-payoff" && (
          <div className="flex gap-4">
            <button type="button" className="link" disabled={debts.length >= 10} onClick={() => setDebts([...debts, ["1000", "18", "40"]])}>Add debt</button>
            <button type="button" className="link" disabled={debts.length <= 1} onClick={() => setDebts(debts.slice(0, -1))}>Remove last</button>
          </div>
        )}
        {list.map(([k, label, , min, max]) => (
          <label key={k} className="block">{label}
            <input type="number" inputMode="decimal" min={min} max={max} value={values[k]} className="field"
              onChange={(e) => setValues({ ...values, [k]: e.target.value })} />
          </label>
        ))}
      </form>
      <output aria-live="polite" className="block self-start rounded bg-navy p-6 text-white">
        {errors.length ? (
          <ul>{errors.map((e) => <li key={e}>{e}</li>)}</ul>
        ) : (
          <dl className="space-y-4">
            {results().map(([label, value]) => (
              <div key={label}><dt className="text-sm text-emerald-200">{label}</dt><dd className="font-serif text-2xl">{value}</dd></div>
            ))}
          </dl>
        )}
      </output>
    </div>
  );
}
