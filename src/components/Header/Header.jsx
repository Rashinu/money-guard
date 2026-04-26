import { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectUser } from '../../redux/auth/authSelectors';
import LogoutModal from '../LogoutModal/LogoutModal';
import styles from './Header.module.css';

const Header = () => {
  const user = useSelector(selectUser);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  const getUsername = () => {
    if (user?.username) {
      return user.username;
    }

    if (user?.email) {
      return user.email.split('@')[0];
    }

    return 'Kullanıcı';
  };

  const openLogoutModal = () => {
    setIsLogoutOpen(true);
  };

  const closeLogoutModal = () => {
    setIsLogoutOpen(false);
  };

  const username = getUsername();

  return (
    <>
      <header className={styles.header}>
        <div className={styles.logo}>
          <svg width="28" height="28" viewBox="0 0 36 36" fill="none">
            <path
              d="M18 2L33 10V26L18 34L3 26V10L18 2Z"
              fill="url(#headerGradient)"
            />
            <defs>
              <linearGradient
                id="headerGradient"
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

        <div className={styles.right}>
          <span className={styles.username}>{username}</span>

          <button
            className={styles.exitBtn}
            onClick={openLogoutModal}
            aria-label="Çıkış yap"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>

            <span className={styles.exitText}>Çıkış</span>
          </button>
        </div>
      </header>

      {isLogoutOpen && <LogoutModal onClose={closeLogoutModal} />}
    </>
  );
};

export default Header;