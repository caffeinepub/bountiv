export interface CreditTransaction {
  amount: number;
  reason: string;
  timestamp: number;
}

const CREDITS_KEY_PREFIX = 'bountiv_credits_';

export function getCreditsBalance(userId: string): number {
  const transactions = getCreditsTransactions(userId);
  return transactions.reduce((sum, tx) => sum + tx.amount, 0);
}

export function getCreditsTransactions(userId: string): CreditTransaction[] {
  try {
    const data = localStorage.getItem(`${CREDITS_KEY_PREFIX}${userId}`);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addCreditTransaction(userId: string, transaction: CreditTransaction): void {
  const transactions = getCreditsTransactions(userId);
  transactions.push(transaction);
  localStorage.setItem(`${CREDITS_KEY_PREFIX}${userId}`, JSON.stringify(transactions));
}

export function getAllCreditsData(): Array<{ userId: string; balance: number; transactions: CreditTransaction[] }> {
  const result: Array<{ userId: string; balance: number; transactions: CreditTransaction[] }> = [];
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(CREDITS_KEY_PREFIX)) {
      const userId = key.replace(CREDITS_KEY_PREFIX, '');
      const transactions = getCreditsTransactions(userId);
      const balance = transactions.reduce((sum, tx) => sum + tx.amount, 0);
      result.push({ userId, balance, transactions });
    }
  }
  
  return result;
}
