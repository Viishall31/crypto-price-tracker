import { updatePrices } from '../features/crypto/cryptoSlice';

export const startPriceSimulation = (dispatch) => {
  const interval = setInterval(() => {
    dispatch(updatePrices());
  }, Math.floor(Math.random() * 1000) + 1000); // 1–2s interval

  return () => clearInterval(interval);
};
