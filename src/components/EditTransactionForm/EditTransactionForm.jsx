import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { toast } from 'react-toastify';
import {
  editTransaction,
  fetchTransactions,
} from '../../redux/finance/financeOperations';
import styles from './EditTransactionForm.module.css';

const schema = yup.object({
  amount: yup
    .number()
    .typeError('Tutar sayı olmalıdır')
    .positive('Tutar 0’dan büyük olmalıdır')
    .required('Tutar zorunludur'),
  transactionDate: yup.date().required('Tarih zorunludur'),
  comment: yup.string(),
});

const EditTransactionForm = ({ transaction, onClose }) => {
  const dispatch = useDispatch();

  const transactionType = transaction.type;
  const isIncome = transactionType === 'INCOME' || transactionType === '+';

  const initialAmount = transaction.amount ? Math.abs(transaction.amount) : '';
  const initialDate = transaction.transactionDate
    ? new Date(transaction.transactionDate)
    : new Date();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      amount: initialAmount,
      transactionDate: initialDate,
      comment: transaction.comment || '',
    },
  });

  const formatDate = date => {
    return date.toISOString().split('T')[0];
  };

  const prepareAmount = value => {
    const numericValue = Math.abs(Number(value));
    return isIncome ? numericValue : -numericValue;
  };

  const onSubmit = async formData => {
    const updatedTransaction = {
      id: transaction.id,
      transactionDate: formatDate(formData.transactionDate),
      type: isIncome ? 'INCOME' : 'EXPENSE',
      categoryId: transaction.categoryId,
      comment: formData.comment || '',
      amount: prepareAmount(formData.amount),
    };

    const response = await dispatch(editTransaction(updatedTransaction));

    if (editTransaction.rejected.match(response)) {
      toast.error(response.payload || 'İşlem güncellenemedi');
      return;
    }

    await dispatch(fetchTransactions());
    onClose();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.typeRow}>
        <span className={isIncome ? styles.incomeLabel : styles.typeInactive}>
          Gelir
        </span>
        <span className={styles.divider}>/</span>
        <span className={!isIncome ? styles.expenseLabel : styles.typeInactive}>
          Gider
        </span>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <input
            className={`${styles.input} ${errors.amount ? styles.fieldError : ''}`}
            type="number"
            step="0.01"
            placeholder="0.00"
            {...register('amount')}
          />
          {errors.amount && (
            <p className={styles.error}>{errors.amount.message}</p>
          )}
        </div>

        <div className={styles.field}>
          <Controller
            name="transactionDate"
            control={control}
            render={({ field }) => (
              <DatePicker
                selected={field.value}
                onChange={field.onChange}
                dateFormat="dd.MM.yyyy"
                className={styles.datepicker}
                placeholderText="GG.AA.YYYY"
              />
            )}
          />
          {errors.transactionDate && (
            <p className={styles.error}>{errors.transactionDate.message}</p>
          )}
        </div>
      </div>

      <div className={styles.field}>
        <input
          className={styles.input}
          type="text"
          placeholder="Açıklama"
          {...register('comment')}
        />
      </div>

      <button type="submit" className={styles.btnPrimary}>
        Kaydet
      </button>

      <button
        type="button"
        className={styles.btnSecondary}
        onClick={onClose}
      >
        İptal
      </button>
    </form>
  );
};

export default EditTransactionForm;