import styles from './StatisticsTable.module.css';

const tableColors = [
  '#fed057',
  '#ffd8d0',
  '#fd9498',
  '#c5baff',
  '#6e78ff',
  '#4a56e2',
  '#81e1ff',
  '#24cca7',
  '#00ad84',
  '#ffa07a',
];

const StatisticsTable = ({ data }) => {
  const categoriesSummary = data?.categoriesSummary || [];
  const expenseSummary = data?.expenseSummary || 0;
  const incomeSummary = data?.incomeSummary || 0;

  const formatAmount = value => {
    return Math.abs(Number(value)).toFixed(2);
  };

  if (categoriesSummary.length === 0) {
    return <p className={styles.empty}>Bu dönem için veri yok</p>;
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span>Kategori</span>
        <span>Tutar</span>
      </div>

      <ul className={styles.list}>
        {categoriesSummary.map((category, index) => (
          <li key={category.name} className={styles.item}>
            <span
              className={styles.dot}
              style={{ backgroundColor: tableColors[index % tableColors.length] }}
            />

            <span className={styles.name}>{category.name}</span>
            <span className={styles.amount}>{formatAmount(category.total)}</span>
          </li>
        ))}
      </ul>

      <div className={styles.summary}>
        <div className={styles.summaryRow}>
          <span>Gider:</span>
          <span className={styles.expense}>{formatAmount(expenseSummary)}</span>
        </div>

        <div className={styles.summaryRow}>
          <span>Gelir:</span>
          <span className={styles.income}>{formatAmount(incomeSummary)}</span>
        </div>
      </div>
    </div>
  );
};

export default StatisticsTable;