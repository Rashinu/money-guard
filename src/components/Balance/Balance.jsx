import { useSelector } from 'react-redux';
import { selectTotalBalance } from '../../redux/finance/financeSelectors';
import styles from './Balance.module.css';

const Balance = () => {
  const totalBalance = useSelector(selectTotalBalance);

  const formatBalance = (value) => {
    const safeValue = value || 0;

    return new Intl.NumberFormat('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(safeValue);
  };

  return (
    <div className={styles.balance}>
      <p className={styles.label}>Toplam Bakiye</p>
      <p className={styles.amount}>
        ₺ {formatBalance(totalBalance)}
      </p>
    </div>
  );
};

export default Balance;