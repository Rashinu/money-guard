import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrencyRates } from '../../redux/currency/currencySlice';
import styles from './Currency.module.css';

const SparkLine = () => {
  return (
    <svg
      viewBox="0 0 200 60"
      className={styles.spark}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="sparkGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c038e5" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#c038e5" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d="M0 45 C20 40 30 20 50 25 C70 30 80 10 100 15 C120 20 130 35 150 30 C170 25 180 40 200 35 L200 60 L0 60 Z"
        fill="url(#sparkGradient)"
      />

      <path
        d="M0 45 C20 40 30 20 50 25 C70 30 80 10 100 15 C120 20 130 35 150 30 C170 25 180 40 200 35"
        fill="none"
        stroke="#c038e5"
        strokeWidth="2"
      />
    </svg>
  );
};

const Currency = () => {
  const dispatch = useDispatch();
  const rates = useSelector(state => state.currency.rates || []);

  useEffect(() => {
    dispatch(fetchCurrencyRates());
  }, [dispatch]);

  const hasRates = rates.length > 0;

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Döviz</th>
            <th className={styles.th}>Alış</th>
            <th className={styles.th}>Satış</th>
          </tr>
        </thead>

        <tbody>
          {hasRates ? (
            rates.map(rate => (
              <tr key={rate.currency} className={styles.row}>
                <td className={styles.td}>{rate.currency}</td>
                <td className={styles.td}>{rate.purchase}</td>
                <td className={styles.td}>{rate.sale}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3} className={styles.empty}>
                Kur bilgileri yükleniyor...
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <SparkLine />
    </div>
  );
};

export default Currency;