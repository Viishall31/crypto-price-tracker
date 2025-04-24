import React, { useEffect } from 'react';
import CryptoTable from './components/CryptoTable';
import { useDispatch } from 'react-redux';
import { startPriceSimulation } from './services/priceSimulator';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const stopSimulation = startPriceSimulation(dispatch);
    return () => stopSimulation(); // cleanup
  }, [dispatch]);

  return (
    <div className="p-4 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-4 text-center">💰 Real-Time Crypto Tracker</h1>
      <CryptoTable />
    </div>
  );
}

export default App;
