import React from 'react';
import { useSelector } from 'react-redux';

const CryptoTable = () => {
  const cryptoData = useSelector(state => state.crypto.assets);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white text-sm text-gray-800 rounded-lg overflow-hidden">
        <thead className="bg-gray-200 text-xs uppercase text-gray-600">
          <tr>
            <th className="px-4 py-2">#</th>
            <th className="px-4 py-2">Logo</th>
            <th className="px-4 py-2">Name</th>
            <th className="px-4 py-2">Symbol</th>
            <th className="px-4 py-2">Price</th>
            <th className="px-4 py-2">1h %</th>
            <th className="px-4 py-2">24h %</th>
            <th className="px-4 py-2">7d %</th>
            <th className="px-4 py-2">Market Cap</th>
            <th className="px-4 py-2">24h Volume</th>
            <th className="px-4 py-2">Circulating Supply</th>
            <th className="px-4 py-2">Max Supply</th>
            <th className="px-4 py-2">7D Chart</th>
          </tr>
        </thead>
        <tbody>
          {cryptoData.map((asset, index) => (
            <tr key={asset.id} className="text-center border-b">
              <td className="px-2 py-1">{index + 1}</td>
              <td><img src={asset.logo} alt={asset.name} className="h-5 w-5 inline" /></td>
              <td>{asset.name}</td>
              <td>{asset.symbol}</td>
              <td>${asset.price.toFixed(2)}</td>
              <td className={asset.percent_change_1h >= 0 ? 'text-green-600' : 'text-red-600'}>
                {asset.percent_change_1h.toFixed(2)}%
              </td>
              <td className={asset.percent_change_24h >= 0 ? 'text-green-600' : 'text-red-600'}>
                {asset.percent_change_24h.toFixed(2)}%
              </td>
              <td className={asset.percent_change_7d >= 0 ? 'text-green-600' : 'text-red-600'}>
                {asset.percent_change_7d.toFixed(2)}%
              </td>
              <td>${asset.market_cap.toLocaleString()}</td>
              <td>${asset.volume_24h.toLocaleString()}</td>
              <td>{asset.circulating_supply.toLocaleString()}</td>
              <td>{asset.max_supply ? asset.max_supply.toLocaleString() : '∞'}</td>
              <td><img src={asset.chart} alt="7d chart" className="h-6" /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CryptoTable;
