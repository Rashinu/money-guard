import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { logout } from '../../redux/auth/authOperations';
import styles from './LogoutModal.module.css';

const LogoutModal = ({ onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const response = await dispatch(logout());

    if (logout.rejected.match(response)) {
      toast.error('Çıkış yapılırken bir hata oluştu');
      return;
    }

    onClose();
    navigate('/login');
  };

  const handleBackdropClick = event => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div className={styles.modal}>
        <div className={styles.logo}>
          <svg width="40" height="40" viewBox="0 0 36 36" fill="none">
            <path
              d="M18 2L33 10V26L18 34L3 26V10L18 2Z"
              fill="url(#logoutGradient)"
            />
            <defs>
              <linearGradient
                id="logoutGradient"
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

        <p className={styles.question}>Çıkış yapmak istediğinize emin misiniz?</p>

        <button className={styles.btnLogout} onClick={handleLogout}>
          Çıkış Yap
        </button>

        <button className={styles.btnCancel} onClick={onClose}>
          İptal
        </button>
      </div>
    </div>
  );
};

export default LogoutModal;