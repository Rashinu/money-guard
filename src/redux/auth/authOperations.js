import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { getErrorMessage } from '../apiError';

axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL || 'https://wallet.b.goit.study/api';

const setAuthHeader = token => {
  if (token) {
    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
  }
};

const clearAuthHeader = () => {
  delete axios.defaults.headers.common.Authorization;
};

export const register = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post('/auth/sign-up', userData);

      setAuthHeader(response.data.token);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, 'Kayıt başarısız')
      );
    }
  }
);

export const login = createAsyncThunk(
  'auth/login',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post('/auth/sign-in', userData);

      setAuthHeader(response.data.token);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, 'Giriş başarısız')
      );
    }
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await axios.delete('/auth/sign-out');

      clearAuthHeader();
    } catch (error) {
      clearAuthHeader();

      return rejectWithValue(
        getErrorMessage(error, 'Çıkış başarısız')
      );
    }
  }
);

export const fetchCurrentUser = createAsyncThunk(
  'auth/fetchCurrentUser',
  async (_, { getState, rejectWithValue }) => {
    const state = getState();
    const token = state.auth.token;

    if (!token) {
      return rejectWithValue('Token bulunamadı');
    }

    try {
      setAuthHeader(token);

      const response = await axios.get('/users/current');

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, 'Kullanıcı bilgisi alınamadı')
      );
    }
  }
);