import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import styles from './Chart.module.css';

ChartJS.register(ArcElement, Tooltip, Legend);

const chartColors = [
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

const Chart = ({ data }) => {
  const categoriesSummary = data?.categoriesSummary || [];
  const expenseSummary = data?.expenseSummary || 0;

  if (categoriesSummary.length === 0) {
    return (
      <div className={styles.empty}>
        <p>İstatistik verisi yok</p>
      </div>
    );
  }

  const labels = categoriesSummary.map(category => category.name);
  const amounts = categoriesSummary.map(category => Math.abs(category.total));
  const backgroundColors = categoriesSummary.map((_, index) => {
    return chartColors[index % chartColors.length];
  });

  const chartData = {
    labels,
    datasets: [
      {
        data: amounts,
        backgroundColor: backgroundColors,
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  };

  const chartOptions = {
    cutout: '70%',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: tooltipItem => {
            return `${tooltipItem.label}: ₴${tooltipItem.parsed.toFixed(2)}`;
          },
        },
      },
    },
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.chartContainer}>
        <Doughnut data={chartData} options={chartOptions} />

        <div className={styles.center}>
          <span className={styles.totalLabel}>
            ₴ {expenseSummary.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Chart;