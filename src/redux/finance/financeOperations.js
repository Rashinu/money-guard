import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { getErrorMessage } from '../apiError';

export const fetchTransactions = createAsyncThunk(
  'finance/fetchTransactions',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('/transactions');
      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, 'İşlemler alınamadı')
      );
    }
  }
);

export const addTransaction = createAsyncThunk(
  'finance/addTransaction',
  async (transactionData, { rejectWithValue }) => {
    try {
      const response = await axios.post('/transactions', transactionData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, 'İşlem eklenemedi')
      );
    }
  }
);

export const deleteTransaction = createAsyncThunk(
  'finance/deleteTransaction',
  async (transactionId, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`/transactions/${transactionId}`);

      return {
        ...response.data,
        id: transactionId,
      };
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, 'İşlem silinemedi')
      );
    }
  }
);

export const editTransaction = createAsyncThunk(
  'finance/editTransaction',
  async (transactionData, { rejectWithValue }) => {
    const { id, ...updatedTransaction } = transactionData;

    try {
      const response = await axios.patch(
        `/transactions/${id}`,
        updatedTransaction
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, 'İşlem düzenlenemedi')
      );
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'finance/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('/transaction-categories');
      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, 'Kategoriler alınamadı')
      );
    }
  }
);