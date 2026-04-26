import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import authReducer from './auth/authSlice';
import financeReducer from './finance/financeSlice';
import globalReducer from './global/globalSlice';
import currencyReducer from './currency/currencySlice';
import statisticsReducer from './statistics/statisticsSlice';

const storage = {
  getItem: key => Promise.resolve(localStorage.getItem(key)),
  setItem: (key, value) => {
    localStorage.setItem(key, value);
    return Promise.resolve();
  },
  removeItem: key => {
    localStorage.removeItem(key);
    return Promise.resolve();
  },
};

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['token', 'user', 'isLoggedIn'],
};

const currencyPersistConfig = {
  key: 'currency',
  storage,
  whitelist: ['rates', 'lastFetched'],
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  finance: financeReducer,
  global: globalReducer,
  currency: persistReducer(currencyPersistConfig, currencyReducer),
  statistics: statisticsReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);