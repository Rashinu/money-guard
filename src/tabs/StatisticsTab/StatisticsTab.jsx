import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStatistics } from '../../redux/statistics/statisticsSlice';
import Chart from '../../components/Chart/Chart';
import StatisticsDashboard from '../../components/StatisticsDashboard/StatisticsDashboard';
import StatisticsTable from '../../components/StatisticsTable/StatisticsTable';
import styles from './StatisticsTab.module.css';

const StatisticsTab = () => {
  const dispatch = useDispatch();
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const { data } = useSelector((state) => state.statistics);

  useEffect(() => {
    dispatch(fetchStatistics({ month, year }));
  }, [dispatch, month, year]);

  return (
    <div className={styles.tab}>
      <h2 className={styles.title}>Statistics</h2>
      <div className={styles.content}>
        <div className={styles.chartSection}>
          <Chart data={data} />
        </div>
        <div className={styles.tableSection}>
          <StatisticsDashboard
            month={month}
            year={year}
            onMonthChange={setMonth}
            onYearChange={setYear}
          />
          <StatisticsTable data={data} />
        </div>
      </div>
    </div>
  );
};

export default StatisticsTab;
