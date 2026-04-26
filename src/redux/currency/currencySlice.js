import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const ONE_HOUR = 60 * 60 * 1000;

const formatRate = value => {
  return typeof value === 'number' ? value.toFixed(2) : '—';
};

export const fetchCurrencyRates = createAsyncThunk(
  'currency/fetchRates',
  async (_, { getState, rejectWithValue }) => {
    const state = getState();
    const lastFetched = state.currency.lastFetched;
    const now = Date.now();

    if (lastFetched && now - lastFetched < ONE_HOUR) {
      return null;
    }

    try {
      const response = await axios.get('https://api.monobank.ua/bank/currency');
      const currencyData = response.data;

      const usdRate = currencyData.find(
        item => item.currencyCodeA === 840 && item.currencyCodeB === 980
      );

      const eurRate = currencyData.find(
        item => item.currencyCodeA === 978 && item.currencyCodeB === 980
      );

      return {
        rates: [
          {
            currency: 'USD',
            purchase: formatRate(usdRate?.rateBuy),
            sale: formatRate(usdRate?.rateSell),
          },
          {
            currency: 'EUR',
            purchase: formatRate(eurRate?.rateBuy),
            sale: formatRate(eurRate?.rateSell),
          },
        ],
        lastFetched: now,
      };
    } catch (error) {
      return rejectWithValue(error.message || 'Kur bilgileri alınamadı');
    }
  }
);

const initialState = {
  rates: [],
  lastFetched: null,
  error: null,
  isLoading: false,
};

const currencySlice = createSlice({
  name: 'currency',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchCurrencyRates.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCurrencyRates.fulfilled, (state, action) => {
        state.isLoading = false;

        if (action.payload) {
          state.rates = action.payload.rates;
          state.lastFetched = action.payload.lastFetched;
        }
      })
      .addCase(fetchCurrencyRates.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default currencySlice.reducer;