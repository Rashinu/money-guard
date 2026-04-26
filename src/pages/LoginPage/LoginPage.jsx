import LoginForm from '../../forms/LoginForm/LoginForm';
import styles from './LoginPage.module.css';

const LoginPage = () => {
  return (
    <div className={styles.page}>
      <div className={styles.overlay}></div>

      <div className={styles.card}>
        <div className={styles.logo}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path
              d="M18 2L33 10V26L18 34L3 26V10L18 2Z"
              fill="url(#loginGradient)"
            />
            <defs>
              <linearGradient
                id="loginGradient"
                x1="3"
                y1="2"
                x2="33"
                y2="34"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#FFD8D0" />
                <stop offset="0.14" stopColor="#FF6596" />
                <stop offset="0.53" stopColor="#C038E5" />
                <stop offset="1" stopColor="#8338EC" />
              </linearGradient>
            </defs>
          </svg>

          <span className={styles.logoText}>Money Guard</span>
        </div>

        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;