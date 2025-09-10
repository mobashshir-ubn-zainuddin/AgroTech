import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, DollarSign, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const MarketPrice = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-accent text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center mb-4">
              <a href="/" className="inline-flex items-center text-white/80 hover:text-white">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Home
              </a>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Market Price Analytics</h1>
            <p className="text-xl text-white/90 max-w-3xl">
              Stay ahead with real-time market prices, comprehensive analytics, and data-driven insights 
              for all major crops and agricultural commodities.
            </p>
          </div>
        </div>

        {/* Market Price Search */}
        <div className="section-container">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white rounded-2xl shadow p-6">
              <div className="bg-gradient-to-r from-primary to-accent text-white rounded-xl p-6 mb-6">
                <h2 className="text-2xl md:text-3xl font-bold">Market Price Lookup</h2>
                <p className="text-sm text-white/90 mt-1">Search real-time market prices using CEDA.</p>
              </div>

              <MarketPriceSearch />
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default MarketPrice;

// --- MarketPriceSearch Component ---

type PriceRecord = {
  date: string;
  commodity: string;
  market: string;
  min_price: number | string;
  max_price: number | string;
  modal_price?: number | string;
};

const getEnvApiKey = (): string => {
  // Prefer Vite-style VITE_CEDA_API_KEY, fall back to CEDA_API_KEY
  const meta = (import.meta as unknown as { env?: Record<string, string> }).env;
  const viteKey = meta?.VITE_CEDA_API_KEY ?? meta?.CEDA_API_KEY;
  const proc = typeof process !== 'undefined' ? (process.env as Record<string, string | undefined>) : undefined;
  const procKey = proc?.CEDA_API_KEY;
  return viteKey ?? procKey ?? '';
};

const MarketPriceSearch: React.FC = () => {
  const [commodity, setCommodity] = useState('Wheat');
  const [stateName, setStateName] = useState('');
  const [district, setDistrict] = useState('');
  const [market, setMarket] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState<PriceRecord[]>([]);

  const apiKey = getEnvApiKey();

  const search = async () => {
    setError('');
    setResults([]);
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (commodity) params.set('commodity', commodity);
      if (stateName) params.set('state', stateName);
      if (district) params.set('district', district);
      if (market) params.set('market', market);
      if (dateFrom) params.set('date_from', dateFrom);
      if (dateTo) params.set('date_to', dateTo);
      if (apiKey) params.set('apikey', apiKey);

      const url = `https://api.ceda.gov.in/agriculture/market-prices?${params.toString()}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data: unknown = await res.json();

      const items: unknown[] = (() => {
        if (Array.isArray(data)) return data as unknown[];
        if (data && typeof data === 'object') {
          const obj = data as Record<string, unknown>;
          if (Array.isArray(obj.results)) return obj.results as unknown[];
          if (Array.isArray(obj.data)) return obj.data as unknown[];
        }
        return [];
      })();

      if (items.length === 0) {
        setError('No data available for the selected filters.');
        setResults([]);
      } else {
        const mapped: PriceRecord[] = items.map((it) => {
          const obj = it as Record<string, unknown>;

          const getString = (k: string) => {
            const v = obj[k];
            if (v == null) return '';
            return String(v);
          };

          const getNumOrDash = (keys: string[]) => {
            for (const k of keys) {
              const v = obj[k];
              if (typeof v === 'number') return v;
              if (typeof v === 'string' && v.trim() !== '') {
                const num = Number((v as string).replace(/,/g, ''));
                if (!Number.isNaN(num)) return num;
                return v;
              }
            }
            return '-';
          };

          return {
            date: getString('date') || getString('recorded_at') || getString('transaction_date'),
            commodity: getString('commodity') || getString('commodity_name'),
            market: getString('market') || getString('market_name') || getString('market_place'),
            min_price: getNumOrDash(['min_price', 'min', 'price_min']),
            max_price: getNumOrDash(['max_price', 'max', 'price_max']),
            modal_price: getNumOrDash(['modal_price', 'modal', 'avg_price']),
          } as PriceRecord;
        });

        setResults(mapped);
      }
    } catch (err: unknown) {
      console.error(err);
      setError('No data available for the selected filters.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex flex-col lg:flex-row gap-4 items-end mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3 flex-1">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Commodity</label>
            <select value={commodity} onChange={(e) => setCommodity(e.target.value)} className="w-full rounded-md border px-3 py-2">
              <option>Wheat</option>
              <option>Rice</option>
              <option>Maize</option>
              <option>Gram</option>
              <option>Sugarcane</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">State / UT</label>
            <select value={stateName} onChange={(e) => setStateName(e.target.value)} className="w-full rounded-md border px-3 py-2">
              <option value="">-- Select State / UT --</option>
              <option>Andhra Pradesh</option>
              <option>Arunachal Pradesh</option>
              <option>Assam</option>
              <option>Bihar</option>
              <option>Chhattisgarh</option>
              <option>Goa</option>
              <option>Gujarat</option>
              <option>Haryana</option>
              <option>Himachal Pradesh</option>
              <option>Jharkhand</option>
              <option>Karnataka</option>
              <option>Kerala</option>
              <option>Madhya Pradesh</option>
              <option>Maharashtra</option>
              <option>Manipur</option>
              <option>Meghalaya</option>
              <option>Mizoram</option>
              <option>Nagaland</option>
              <option>Odisha</option>
              <option>Punjab</option>
              <option>Rajasthan</option>
              <option>Sikkim</option>
              <option>Tamil Nadu</option>
              <option>Telangana</option>
              <option>Tripura</option>
              <option>Uttar Pradesh</option>
              <option>Uttarakhand</option>
              <option>West Bengal</option>
              <option>Andaman and Nicobar Islands</option>
              <option>Chandigarh</option>
              <option>Dadra and Nagar Haveli and Daman and Diu</option>
              <option>Delhi</option>
              <option>Jammu and Kashmir</option>
              <option>Ladakh</option>
              <option>Lakshadweep</option>
              <option>Puducherry</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">District</label>
            <input value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="e.g. Pune" className="w-full rounded-md border px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Market</label>
            <input value={market} onChange={(e) => setMarket(e.target.value)} placeholder="e.g. Kalamb" className="w-full rounded-md border px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Date From</label>
            <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="w-full rounded-md border px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Date To</label>
            <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="w-full rounded-md border px-3 py-2" />
          </div>
        </div>

        <div className="ml-auto">
          <button onClick={search} disabled={loading} className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-md shadow">
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </div>

      <div className="mt-4">
        {error ? (
          <div className="rounded-md p-4 bg-red-50 text-red-700">{error}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 rounded-lg shadow-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Commodity</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Market</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Min Price</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Max Price</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Modal Price</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {results.map((r, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 text-sm">{r.date}</td>
                    <td className="px-4 py-3 text-sm">{r.commodity}</td>
                    <td className="px-4 py-3 text-sm">{r.market}</td>
                    <td className="px-4 py-3 text-sm text-right">{r.min_price}</td>
                    <td className="px-4 py-3 text-sm text-right">{r.max_price}</td>
                    <td className="px-4 py-3 text-sm text-right">{r.modal_price ?? '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {results.length === 0 && !loading && !error && (
              <div className="mt-4 text-muted-foreground">No data available for the selected filters.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};