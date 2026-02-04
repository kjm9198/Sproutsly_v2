/**
 * Admin API for Transaction Registry
 * Returns transaction summary for the Legal Monitor dashboard
 * SECURITY: Requires admin role verification
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { getTransactionSummary, getTransactions, exportTransactionsCSV } from '@/lib/transaction-registry';

export async function GET(request: NextRequest) {
  try {
    // SECURITY: Verify user is authenticated
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: '[ACCESS_DENIED]: Authentication required' },
        { status: 401 }
      );
    }

    // SECURITY: Verify admin role
    const user = await currentUser();
    const isAdmin = user?.publicMetadata?.role === 'admin' || 
                    user?.emailAddresses?.[0]?.emailAddress === 'kgm9197@gmail.com';
    
    if (!isAdmin) {
      return NextResponse.json(
        { error: '[ACCESS_DENIED]: Admin privileges required' },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const year = parseInt(searchParams.get('year') || new Date().getFullYear().toString());
    const format = searchParams.get('format') || 'json';

    // Return CSV export if requested
    if (format === 'csv') {
      const csv = exportTransactionsCSV(year);
      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename=ewidencja_${year}.csv`,
        },
      });
    }

    // Return full transaction list if requested
    if (format === 'full') {
      const transactions = getTransactions().filter(t => t.tax_year === year);
      return NextResponse.json({ transactions, year });
    }

    // Default: return summary
    const summary = getTransactionSummary(year);
    return NextResponse.json({
      ...summary,
      year,
      currentQuarter: Math.ceil((new Date().getMonth() + 1) / 3),
    });

  } catch (error) {
    console.error('[Admin API] Error fetching transactions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch transaction data' },
      { status: 500 }
    );
  }
}
