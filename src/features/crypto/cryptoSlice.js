import { createSlice } from '@reduxjs/toolkit';


const initialState = {
  assets: [
    {
      id: 'btc',
      name: 'Bitcoin',
      symbol: 'BTC',
      price: 65000,
      percent_change_1h: 0.5,
      percent_change_24h: 1.2,
      percent_change_7d: -3.4,
      market_cap: 1200000000000,
      volume_24h: 25000000000,
      circulating_supply: 19000000,
      max_supply: 21000000,
      logo: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png',
      chart7d: 'https://via.placeholder.com/80x40'

    },
    // add 4 more coins...
  ],
};

const cryptoSlice = createSlice({
  name: 'crypto',
  initialState,
  reducers: {
    updatePrices: (state) => {
      state.assets.forEach(asset => {
        const rand = () => (Math.random() * 2 - 1).toFixed(2);
        asset.price += parseFloat(rand()) * 100;
        asset.percent_change_1h = parseFloat(rand());
        asset.percent_change_24h = parseFloat(rand());
        asset.percent_change_7d = parseFloat(rand());
        asset.volume_24h += Math.floor(Math.random() * 1000000 - 500000);
      });
    },
  },
});

export const { updatePrices } = cryptoSlice.actions;
export default cryptoSlice.reducer;
