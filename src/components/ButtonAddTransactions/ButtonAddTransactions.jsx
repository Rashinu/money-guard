import { useState } from 'react';
import ModalAddTransaction from '../ModalAddTransaction/ModalAddTransaction';
import styles from './ButtonAddTransactions.module.css';

const ButtonAddTransactions = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button
        className={styles.btn}
        onClick={() => setShowModal(true)}
        aria-label="İşlem ekle"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
      {showModal && <ModalAddTransaction onClose={() => setShowModal(false)} />}
    </>
  );
};

export default ButtonAddTransactions;
