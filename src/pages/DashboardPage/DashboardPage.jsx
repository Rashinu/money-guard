import { Routes, Route, Navigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Navigation from '../../components/Navigation/Navigation';
import Balance from '../../components/Balance/Balance';
import Currency from '../../components/Currency/Currency';
import HomeTab from '../../tabs/HomeTab/HomeTab';
import StatisticsTab from '../../tabs/StatisticsTab/StatisticsTab';
import CurrencyTab from '../../tabs/CurrencyTab/CurrencyTab';
import styles from './DashboardPage.module.css';

const DashboardPage = () => {
  return (
    <div className={styles.page}>
      <Header />

      <div className={styles.container}>
        <aside className={styles.sidebar}>
          <Navigation />
          <Balance />

          <div className={styles.currencyDesktop}>
            <Currency />
          </div>
        </aside>

        <main className={styles.main}>
          <Routes>
            <Route path="/" element={<Navigate to="home" replace />} />
            <Route path="home" element={<HomeTab />} />
            <Route path="statistics" element={<StatisticsTab />} />
            <Route path="currency" element={<CurrencyTab />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;