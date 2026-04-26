import { createSlice } from '@reduxjs/toolkit';
import { fetchTransactions, addTransaction, deleteTransaction, editTransaction, fetchCategories } from '../finance/financeOperations';
import { login, register, logout } from '../auth/authOperations';
import { fetchStatistics } from '../statistics/statisticsSlice';

const pendingActions = [
  addTransaction.pending,
  deleteTransaction.pending,
  editTransaction.pending,
  login.pending,
  register.pending,
  logout.pending,
];

const finalActions = [
  addTransaction.fulfilled, addTransaction.rejected,
  deleteTransaction.fulfilled, deleteTransaction.rejected,
  editTransaction.fulfilled, editTransaction.rejected,
  login.fulfilled, login.rejected,
  register.fulfilled, register.rejected,
  logout.fulfilled, logout.rejected,
];

const globalSlice = createSlice({
  name: 'global',
  initialState: {
    isLoading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    pendingActions.forEach((action) => {
      builder.addCase(action, (state) => { state.isLoading = true; });
    });
    finalActions.forEach((action) => {
      builder.addCase(action, (state) => { state.isLoading = false; });
    });
  },
});

export default globalSlice.reducer;
