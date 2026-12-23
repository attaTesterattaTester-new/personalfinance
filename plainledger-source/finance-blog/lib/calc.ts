/** Pure calculator formulas. Rates are percentages per year. Results are estimates. */

export function budget(income: number, needs: number, wants: number, savings: number) {
  const pct = (x: number) => (income > 0 ? (x / income) * 100 : 0);
  return {
    left: income - needs - wants - savings,
    needsPct: pct(needs),
    wantsPct: pct(wants),
    savingsPct: pct(savings),
  };
}

/** Monthly deposit (end of month) needed to reach a goal; APY converted to a monthly rate. */
export function savingsGoal(goal: number, current: number, apy: number, months: number) {
  const i = Math.pow(1 + apy / 100, 1 / 12) - 1;
  const growth = Math.pow(1 + i, months);
  const gap = goal - current * growth;
  if (gap <= 0) return 0;
  return i === 0 ? gap / months : (gap * i) / (growth - 1);
}

/** Monthly compounding with end-of-month contributions. */
export function compound(principal: number, monthly: number, rate: number, years: number) {
  const i = rate / 100 / 12;
  const n = Math.round(years * 12);
  const growth = Math.pow(1 + i, n);
  const total = principal * growth + (i === 0 ? monthly * n : (monthly * (growth - 1)) / i);
  const contributed = principal + monthly * n;
  return { total, contributed, interest: total - contributed };
}

export type Debt = { balance: number; apr: number; min: number };

/**
 * Fixed monthly payment = all minimums + extra. Freed minimums roll to the next debt.
 * avalanche: highest APR first. snowball: smallest balance first.
 * Returns null if the debts are not repaid within 100 years.
 */
export function payoff(debts: Debt[], extra: number, method: "avalanche" | "snowball") {
  const list = debts.filter((d) => d.balance > 0).map((d) => ({ ...d }));
  list.sort((a, b) => (method === "avalanche" ? b.apr - a.apr : a.balance - b.balance));
  const pool = list.reduce((s, d) => s + d.min, 0) + extra;
  let months = 0;
  let interest = 0;
  while (list.some((d) => d.balance > 0.005)) {
    if (++months > 1200) return null;
    let cash = pool;
    for (const d of list) {
      if (d.balance <= 0) continue;
      const charge = (d.balance * d.apr) / 1200;
      d.balance += charge;
      interest += charge;
    }
    for (const d of list) {
      const paid = Math.min(d.min, d.balance, cash);
      d.balance -= paid;
      cash -= paid;
    }
    for (const d of list) {
      const paid = Math.min(d.balance, cash);
      d.balance -= paid;
      cash -= paid;
    }
  }
  return { months, interest };
}

export function emergencyFund(expenses: number, coverage: number, saved: number, monthly: number) {
  const target = expenses * coverage;
  const gap = Math.max(0, target - saved);
  const months = gap === 0 ? 0 : monthly > 0 ? Math.ceil(gap / monthly) : null;
  return { target, gap, months };
}
