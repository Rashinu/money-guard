import { useSelector } from 'react-redux';
import { selectTransactions } from '../../redux/finance/financeSelectors';
import TransactionsItem from '../TransactionsItem/TransactionsItem';
import styles from './TransactionsList.module.css';

const TransactionsList = () => {
  const transactions = useSelector(selectTransactions);
  const hasTransactions = transactions && transactions.length > 0;

  if (!hasTransactions) {
    return (
      <p className={styles.empty}>
        Henüz işlem bulunmuyor. Yeni bir işlem ekleyin!
      </p>
    );
  }

  return (
    <div className={styles.wrapper}>
      {/* Masaüstü / Tablet tablo görünümü */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.head}>
              <th className={styles.th}>Tarih</th>
              <th className={styles.th}>Tip</th>
              <th className={styles.th}>Kategori</th>
              <th className={styles.th}>Açıklama</th>
              <th className={`${styles.th} ${styles.right}`}>Tutar</th>
              <th className={styles.th}></th>
            </tr>
          </thead>

          <tbody>
            {transactions.map(transaction => (
              <TransactionsItem
                key={transaction.id}
                transaction={transaction}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobil kart görünümü */}
      <div className={styles.mobileList}>
        {transactions.map(transaction => (
          <TransactionsItem
            key={transaction.id}
            transaction={transaction}
            mobile
          />
        ))}
      </div>
    </div>
  );
};

export default TransactionsList;