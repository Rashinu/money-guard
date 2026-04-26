import { useEffect } from 'react';
import EditTransactionForm from '../EditTransactionForm/EditTransactionForm';
import styles from './ModalEditTransaction.module.css';

const ModalEditTransaction = ({ transaction, onClose }) => {
  useEffect(() => {
    const closeOnEscape = event => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', closeOnEscape);

    return () => {
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [onClose]);

  const closeOnBackdropClick = event => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleCloseClick = () => {
    onClose();
  };

  return (
    <div className={styles.backdrop} onClick={closeOnBackdropClick}>
      <div className={styles.modal}>
        <button
          className={styles.closeBtn}
          onClick={handleCloseClick}
          aria-label="Kapat"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <h2 className={styles.title}>İşlemi Düzenle</h2>

        <EditTransactionForm
          transaction={transaction}
          onClose={onClose}
        />
      </div>
    </div>
  );
};

export default ModalEditTransaction;