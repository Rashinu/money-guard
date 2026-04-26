import { createSlice } from '@reduxjs/toolkit';
import {
  fetchTransactions,
  addTransaction,
  deleteTransaction,
  editTransaction,
  fetchCategories,
} from './financeOperations';

const initialState = {
  transactions: [],
  categories: [],
  totalBalance: 0,
  isLoading: false,
  error: null,
};

const parseTransactionsResponse = payload => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  if (Array.isArray(payload?.transactions)) {
    return payload.transactions;
  }

  if (Array.isArray(payload?.data?.transactions)) {
    return payload.data.transactions;
  }

  return [];
};

const extractTotalBalance = (payload, transactions = []) => {
  if (payload?.totalBalance !== undefined) {
    return payload.totalBalance;
  }

  if (payload?.data?.totalBalance !== undefined) {
    return payload.data.totalBalance;
  }

  if (transactions.length > 0) {
    return transactions[transactions.length - 1].balanceAfter;
  }

  return null;
};

const extractBalance = payload => {
  if (payload?.data?.totalBalance !== undefined) return payload.data.totalBalance;
  if (payload?.totalBalance !== undefined) return payload.totalBalance;
  if (payload?.data?.balanceAfter !== undefined) return payload.data.balanceAfter;
  if (payload?.balanceAfter !== undefined) return payload.balanceAfter;

  return undefined;
};

const extractTransaction = payload => {
  if (payload?.data?.transaction) return payload.data.transaction;
  if (payload?.data) return payload.data;
  if (payload?.transaction) return payload.transaction;

  return payload;
};

const financeSlice = createSlice({
  name: 'finance',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchTransactions.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.isLoading = false;

        const transactions = parseTransactionsResponse(action.payload);
        const totalBalance = extractTotalBalance(action.payload, transactions);

        state.transactions = transactions;

        if (totalBalance !== null && totalBalance !== undefined) {
          state.totalBalance = totalBalance;
        }

        state.error = null;
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      .addCase(addTransaction.fulfilled, (state, action) => {
        const newTransaction = extractTransaction(action.payload);

        if (newTransaction?.id) {
          state.transactions.unshift(newTransaction);
        }

        const updatedBalance = extractBalance(action.payload);

        if (updatedBalance !== undefined) {
          state.totalBalance = updatedBalance;
        }

        state.error = null;
      })

      .addCase(deleteTransaction.fulfilled, (state, action) => {
        const deletedId = action.payload?.id;

        state.transactions = state.transactions.filter(
          transaction => transaction.id !== deletedId
        );

        const updatedBalance = extractBalance(action.payload);

        if (updatedBalance !== undefined) {
          state.totalBalance = updatedBalance;
        }

        state.error = null;
      })

      .addCase(editTransaction.fulfilled, (state, action) => {
        const updatedTransaction = extractTransaction(action.payload);

        if (updatedTransaction?.id) {
          const transactionIndex = state.transactions.findIndex(
            transaction => transaction.id === updatedTransaction.id
          );

          if (transactionIndex !== -1) {
            state.transactions[transactionIndex] = updatedTransaction;
          }
        }

        const updatedBalance = extractBalance(action.payload);

        if (updatedBalance !== undefined) {
          state.totalBalance = updatedBalance;
        }

        state.error = null;
      })

      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
        state.error = null;
      });
  },
});

export default financeSlice.reducer;