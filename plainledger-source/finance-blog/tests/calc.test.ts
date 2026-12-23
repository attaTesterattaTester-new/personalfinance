import { test } from "node:test";
import assert from "node:assert/strict";
import { budget, savingsGoal, compound, payoff, emergencyFund } from "../lib/calc";

const near = (a: number, b: number, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);

test("budget", () => {
  const r = budget(4000, 2000, 1200, 800);
  assert.equal(r.left, 0);
  near(r.needsPct, 50);
  assert.equal(budget(0, 1, 1, 1).needsPct, 0);
});

test("savings goal reaches the goal when simulated", () => {
  const monthly = savingsGoal(10000, 1000, 4, 24);
  let bal = 1000;
  for (let m = 0; m < 24; m++) bal = bal * Math.pow(1.04, 1 / 12) + monthly;
  near(bal, 10000);
  near(savingsGoal(1200, 0, 0, 12), 100);
  assert.equal(savingsGoal(100, 500, 3, 12), 0);
});

test("compound interest", () => {
  near(compound(1000, 0, 12, 1).total, 1126.83); // 1000 * 1.01^12
  near(compound(0, 100, 0, 2).total, 2400);
});

test("debt payoff", () => {
  assert.deepEqual(payoff([{ balance: 1200, apr: 0, min: 100 }], 0, "avalanche"), { months: 12, interest: 0 });
  const debts = [{ balance: 5000, apr: 8, min: 100 }, { balance: 3000, apr: 25, min: 90 }, { balance: 500, apr: 12, min: 25 }];
  assert.ok(payoff(debts, 100, "avalanche")!.interest <= payoff(debts, 100, "snowball")!.interest);
  assert.equal(payoff([{ balance: 10000, apr: 30, min: 50 }], 0, "avalanche"), null);
  assert.equal(debts[0].balance, 5000); // input is not mutated
});

test("emergency fund", () => {
  assert.deepEqual(emergencyFund(3000, 6, 3000, 500), { target: 18000, gap: 15000, months: 30 });
  assert.equal(emergencyFund(1000, 3, 0, 0).months, null);
});
