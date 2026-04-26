import styles from './ProgressBar.module.css';

const calculatePasswordStrength = (password) => {
  if (!password) return 0;

  let strength = 0;

  if (password.length >= 6) {
    strength += 25;
  }

  if (password.length >= 10) {
    strength += 25;
  }

  if (/[A-Z]/.test(password)) {
    strength += 25;
  }

  if (/[0-9!@#$%^&*]/.test(password)) {
    strength += 25;
  }

  return strength;
};

const getBarColor = (strength) => {
  if (strength <= 25) return '#ff6596';
  if (strength <= 50) return '#f5a623';
  if (strength <= 75) return '#f5d623';
  return '#24cca7';
};

const ProgressBar = ({ password }) => {
  const strength = calculatePasswordStrength(password);
  const barColor = getBarColor(strength);

  return (
    <div className={styles.wrapper}>
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{
            width: `${strength}%`,
            backgroundColor: barColor,
          }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;