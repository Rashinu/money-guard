import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import {
  deleteTransaction,
  fetchTransactions,
} from '../../redux/finance/financeOperations';
import { selectCategories } from '../../redux/finance/financeSelectors';
import ModalEditTransaction from '../ModalEditTransaction/ModalEditTransaction';
import styles from './TransactionsItem.module.css';

const TransactionsItem = ({ transaction, mobile }) => {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const isIncome = transaction.type === 'INCOME' || transaction.type === '+';

  const selectedCategory = categories.find(
    category => category.id === transaction.categoryId
  );

  const categoryName = selectedCategory?.name || transaction.category || '—';

  const formattedDate = transaction.transactionDate
    ? new Date(transaction.transactionDate).toLocaleDateString('tr-TR')
    : transaction.date || '—';

  const formattedAmount = Math.abs(Number(transaction.amount || 0)).toFixed(2);
  const amountColorClass = isIncome ? styles.income : styles.expense;

  const openEditModal = () => {
    setIsEditOpen(true);
  };

  const closeEditModal = () => {
    setIsEditOpen(false);
  };

  const handleDelete = async () => {
    const response = await dispatch(deleteTransaction(transaction.id));

    if (deleteTransaction.rejected.match(response)) {
      toast.error(response.payload || 'İşlem silinemedi');
      return;
    }

    await dispatch(fetchTransactions());
  };

  const editModal = isEditOpen
    ? createPortal(
        <ModalEditTransaction
          transaction={transaction}
          onClose={closeEditModal}
        />,
        document.body
      )
    : null;

  if (mobile) {
    return (
      <>
        <div
          className={`${styles.card} ${
            isIncome ? styles.cardIncome : styles.cardExpense
          }`}
        >
          <div className={styles.cardRow}>
            <span className={styles.cardLabel}>Tarih</span>
            <span>{formattedDate}</span>
          </div>

          <div className={styles.cardRow}>
            <span className={styles.cardLabel}>Tip</span>
            <span>{isIncome ? '+' : '-'}</span>
          </div>

          <div className={styles.cardRow}>
            <span className={styles.cardLabel}>Kategori</span>
            <span>{categoryName}</span>
          </div>

          <div className={styles.cardRow}>
            <span className={styles.cardLabel}>Açıklama</span>
            <span>{transaction.comment || '—'}</span>
          </div>

          <div className={styles.cardRow}>
            <span className={styles.cardLabel}>Tutar</span>
            <span className={amountColorClass}>{formattedAmount}</span>
          </div>

          <div className={styles.cardActions}>
            <button className={styles.deleteBtn} onClick={handleDelete}>
              Sil
            </button>

            <button
              className={styles.editIconBtn}
              onClick={openEditModal}
              aria-label="Düzenle"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
              </svg>
            </button>
          </div>
        </div>

        {editModal}
      </>
    );
  }

  return (
    <>
      <tr className={styles.row}>
        <td className={styles.td}>{formattedDate}</td>
        <td className={styles.td}>{isIncome ? '+' : '-'}</td>
        <td className={styles.td}>{categoryName}</td>
        <td className={styles.td}>{transaction.comment || '—'}</td>
        <td className={`${styles.td} ${styles.right} ${amountColorClass}`}>
          {formattedAmount}
        </td>
        <td className={`${styles.td} ${styles.actions}`}>
          <button
            className={styles.editIconBtn}
            onClick={openEditModal}
            aria-label="Düzenle"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
            </svg>
          </button>

          <button className={styles.deleteBtn} onClick={handleDelete}>
            Sil
          </button>
        </td>
      </tr>

      {editModal}
    </>
  );
};

export default TransactionsItem;