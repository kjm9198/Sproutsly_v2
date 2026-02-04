/**
 * Transaction Registry for "Działalność Nierejestrowana" Legal Compliance
 * Polish tax registry (Ewidencja) for tracking payments under the 10,813.50 PLN limit
 */

import fs from 'fs';
import path from 'path';

// Types
export interface Transaction {
  id: string;
  date: string;
  customer: string;
  email: string;
  item: string;
  amount: number;
  currency: 'PLN';
  gateway: string;
  stripePaymentId: string;
  tax_year: number;
  quarter: 1 | 2 | 3 | 4;
}

export interface TransactionSummary {
  totalRevenue: number;
  transactionCount: number;
  quarterlyBreakdown: {
    Q1: number;
    Q2: number;
    Q3: number;
    Q4: number;
  };
  limit: number;
  remaining: number;
  percentUsed: number;
  isNearLimit: boolean;
  isOverLimit: boolean;
}

// Polish "Działalność Nierejestrowana" annual limit for 2026
const ANNUAL_LIMIT_PLN = 10813.50;

// File path for the registry
const REGISTRY_PATH = path.join(process.cwd(), 'src/data/transaction_registry_2026.json');

/**
 * Get the current quarter (1-4) from a date
 */
function getQuarter(date: Date): 1 | 2 | 3 | 4 {
  const month = date.getMonth();
  if (month < 3) return 1;
  if (month < 6) return 2;
  if (month < 9) return 3;
  return 4;
}

/**
 * Generate a unique transaction ID
 */
function generateTransactionId(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `tr_${timestamp}_${random}`;
}

/**
 * Read all transactions from the registry
 */
export function getTransactions(): Transaction[] {
  try {
    if (!fs.existsSync(REGISTRY_PATH)) {
      return [];
    }
    const data = fs.readFileSync(REGISTRY_PATH, 'utf-8');
    return JSON.parse(data) as Transaction[];
  } catch (error) {
    console.error('Error reading transaction registry:', error);
    return [];
  }
}

/**
 * Record a new transaction to the registry
 * This is your legal "Ewidencja" entry
 */
export function recordTransaction(params: {
  customer: string;
  email: string;
  item: string;
  amount: number;
  gateway: string;
  stripePaymentId: string;
}): Transaction {
  const now = new Date();
  
  const transaction: Transaction = {
    id: generateTransactionId(),
    date: now.toISOString(),
    customer: params.customer,
    email: params.email,
    item: params.item,
    amount: params.amount,
    currency: 'PLN',
    gateway: params.gateway,
    stripePaymentId: params.stripePaymentId,
    tax_year: now.getFullYear(),
    quarter: getQuarter(now),
  };

  // Read existing transactions
  const transactions = getTransactions();
  
  // Add new transaction
  transactions.push(transaction);
  
  // Write back to file
  try {
    // Ensure directory exists
    const dir = path.dirname(REGISTRY_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(REGISTRY_PATH, JSON.stringify(transactions, null, 2), 'utf-8');
    // SECURITY: Removed debug logging for production
  } catch (error) {
    // Silent fail in production - error is still thrown
    throw new Error('Failed to record transaction');
  }

  return transaction;
}

/**
 * Get transaction summary for legal compliance monitoring
 */
export function getTransactionSummary(year: number = new Date().getFullYear()): TransactionSummary {
  const transactions = getTransactions().filter(t => t.tax_year === year);
  
  const quarterlyBreakdown = {
    Q1: 0,
    Q2: 0,
    Q3: 0,
    Q4: 0,
  };
  
  let totalRevenue = 0;
  
  for (const transaction of transactions) {
    totalRevenue += transaction.amount;
    quarterlyBreakdown[`Q${transaction.quarter}` as keyof typeof quarterlyBreakdown] += transaction.amount;
  }
  
  const remaining = Math.max(0, ANNUAL_LIMIT_PLN - totalRevenue);
  const percentUsed = (totalRevenue / ANNUAL_LIMIT_PLN) * 100;
  
  return {
    totalRevenue,
    transactionCount: transactions.length,
    quarterlyBreakdown,
    limit: ANNUAL_LIMIT_PLN,
    remaining,
    percentUsed,
    isNearLimit: percentUsed >= 80,
    isOverLimit: totalRevenue > ANNUAL_LIMIT_PLN,
  };
}

/**
 * Get transactions for a specific quarter
 */
export function getQuarterlyTransactions(year: number, quarter: 1 | 2 | 3 | 4): Transaction[] {
  return getTransactions().filter(t => t.tax_year === year && t.quarter === quarter);
}

/**
 * Export transactions as CSV for tax purposes
 */
export function exportTransactionsCSV(year: number): string {
  const transactions = getTransactions().filter(t => t.tax_year === year);
  
  const headers = ['ID', 'Data', 'Klient', 'Email', 'Produkt', 'Kwota (PLN)', 'Metoda płatności', 'Stripe ID', 'Kwartał'];
  const rows = transactions.map(t => [
    t.id,
    new Date(t.date).toLocaleDateString('pl-PL'),
    t.customer,
    t.email,
    t.item,
    t.amount.toFixed(2),
    t.gateway,
    t.stripePaymentId,
    `Q${t.quarter}`,
  ]);
  
  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}
