import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const computeLocalStats = (transactions, month, year) => {
  const filteredTransactions = transactions.filter(transaction => {
    const transactionDate = new Date(
      transaction.transactionDate || transaction.date
    );

    return (
      transactionDate.getMonth() + 1 === Number(month) &&
      transactionDate.getFullYear() === Number(year)
    );
  });

  const categoryMap = {};
  let expenseSummary = 0;
  let incomeSummary = 0;

  filteredTransactions.forEach(transaction => {
    const isIncome =
      transaction.type === 'INCOME' || transaction.type === '+';

    if (isIncome) {
      incomeSummary += Math.abs(transaction.amount);
      return;
    }

    expenseSummary += Math.abs(transaction.amount);

    const categoryName =
      transaction.category || transaction.categoryId || 'Diğer';

    categoryMap[categoryName] =
      (categoryMap[categoryName] || 0) + Math.abs(transaction.amount);
  });

  const categoriesSummary = Object.entries(categoryMap).map(
    ([name, total]) => ({
      name,
      total,
    })
  );

  return {
    categoriesSummary,
    expenseSummary,
    incomeSummary,
  };
};

export const fetchStatistics = createAsyncThunk(
  'statistics/fetchStatistics',
  async ({ month, year }, { getState, rejectWithValue }) => {
    try {
      const response = await axios.get('/transactions/statistics', {
        params: { month, year },
      });

      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        const transactions = getState().finance.transactions;
        return computeLocalStats(transactions, month, year);
      }

      return rejectWithValue(
        error.response?.data?.message || 'İstatistikler alınamadı'
      );
    }
  }
);

const initialState = {
  data: null,
  isLoading: false,
  error: null,
};

const statisticsSlice = createSlice({
  name: 'statistics',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchStatistics.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchStatistics.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchStatistics.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default statisticsSlice.reducer;