import styles from './StatisticsDashboard.module.css';

const monthOptions = [
  'Ocak',
  'Şubat',
  'Mart',
  'Nisan',
  'Mayıs',
  'Haziran',
  'Temmuz',
  'Ağustos',
  'Eylül',
  'Ekim',
  'Kasım',
  'Aralık',
];

const currentYear = new Date().getFullYear();
const yearOptions = Array.from({ length: 6 }, (_, index) => currentYear - 2 + index);

const StatisticsDashboard = ({ month, year, onMonthChange, onYearChange }) => {
  const handleMonthSelect = event => {
    onMonthChange(Number(event.target.value));
  };

  const handleYearSelect = event => {
    onYearChange(Number(event.target.value));
  };

  return (
    <div className={styles.wrapper}>
      <select
        className={styles.select}
        value={month}
        onChange={handleMonthSelect}
      >
        {monthOptions.map((monthName, index) => (
          <option key={monthName} value={index + 1}>
            {monthName}
          </option>
        ))}
      </select>

      <select
        className={styles.select}
        value={year}
        onChange={handleYearSelect}
      >
        {yearOptions.map(optionYear => (
          <option key={optionYear} value={optionYear}>
            {optionYear}
          </option>
        ))}
      </select>
    </div>
  );
};

export default StatisticsDashboard;