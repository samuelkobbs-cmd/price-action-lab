import { NextRequest, NextResponse } from 'next/server';
const allowedIntervals = new Set(['5min', '15min', '1h', '4h', '1day']);
const allowedSymbols = new Set(['EUR/USD', 'GBP/USD', 'USD/JPY', 'AUD/USD', 'USD/CAD', 'XAU/USD']);
export async function GET(request: NextRequest) {
  const key = process.env.TWELVE_DATA_API_KEY;
  if (!key || key === 'your_api_key_here') return NextResponse.json({ error: 'Twelve Data API key is not configured.' }, { status: 503 });
  const symbol = request.nextUrl.searchParams.get('symbol') || 'EUR/USD';
  const interval = request.nextUrl.searchParams.get('interval') || '1h';
  if (!allowedSymbols.has(symbol) || !allowedIntervals.has(interval)) return NextResponse.json({ error: 'Unsupported pair or timeframe.' }, { status: 400 });
  const url = new URL('https://api.twelvedata.com/time_series');
  url.searchParams.set('symbol', symbol); url.searchParams.set('interval', interval); url.searchParams.set('outputsize', '500'); url.searchParams.set('timezone', 'UTC'); url.searchParams.set('apikey', key);
  try {
    const response = await fetch(url, { next: { revalidate: 60 } });
    const data = await response.json();
    if (!response.ok || data.status === 'error' || !Array.isArray(data.values)) return NextResponse.json({ error: data.message || 'The market-data provider did not return candle data.' }, { status: response.ok ? 502 : response.status });
    return NextResponse.json({ meta: data.meta, values: data.values }, { headers: { 'Cache-Control': 's-maxage=60, stale-while-revalidate=300' } });
  } catch { return NextResponse.json({ error: 'Could not reach the historical market-data provider.' }, { status: 502 }); }
}
