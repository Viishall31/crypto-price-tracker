import cryptoReducer, { updatePrices } from '../features/crypto/cryptoSlice';

describe('cryptoSlice reducer tests', () => {
  it('should return initial state when passed an empty action', () => {
    const state = cryptoReducer(undefined, { type: undefined });
    expect(state.assets).toBeDefined();
    expect(state.assets.length).toBeGreaterThan(0);
    expect(state.assets[0].symbol).toBe('BTC');
  });

  it('should update asset prices and metrics when updatePrices is dispatched', () => {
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
          volume_24h: 25000000000,
        }
      ]
    };

    const nextState = cryptoReducer(initialState, updatePrices());

    expect(nextState.assets).toHaveLength(1);
    expect(nextState.assets[0].symbol).toBe('BTC');
    expect(typeof nextState.assets[0].price).toBe('number');
    expect(typeof nextState.assets[0].percent_change_1h).toBe('number');
    expect(typeof nextState.assets[0].percent_change_24h).toBe('number');
  });
});
