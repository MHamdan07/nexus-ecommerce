/**
 * Default Commission Configuration
 * Level 1: 10%
 * Level 2: 5%
 * Level 3: 3%
 * Level 4: 2%
 * Level 5: 1%
 */
export const defaultCommissionRules = {
  1: 0.10,
  2: 0.05,
  3: 0.03,
  4: 0.02,
  5: 0.01
};

export function getCommissionRate(level, customRules = null) {
  const rules = customRules || defaultCommissionRules;
  return rules[level] ?? 0;
}

export function calculateCommission(orderAmount, level, customRules = null) {
  const rate = getCommissionRate(level, customRules);
  const amount = Number(orderAmount) || 0;
  const commission = Math.round(amount * rate);
  return {
    rate,
    rateFormatted: `${(rate * 100).toFixed(0)}%`,
    amount: commission
  };
}

export function calculateWithdrawalFee(requestedAmount, feePercent = 5.0) {
  const amount = Number(requestedAmount) || 0;
  const fee = Math.round((amount * (feePercent / 100)) * 100) / 100;
  const net = Math.max(0, amount - fee);
  return {
    requestedAmount: amount,
    feePercent,
    feeAmount: fee,
    netAmount: net
  };
}
