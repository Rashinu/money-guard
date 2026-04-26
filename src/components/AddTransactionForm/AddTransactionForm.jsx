import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { toast } from 'react-toastify';
import {
  addTransaction,
  fetchTransactions,
} from '../../redux/finance/financeOperations';
import { selectCategories } from '../../redux/finance/financeSelectors';
import styles from './AddTransactionForm.module.css';

const schema = yup.object({
  amount: yup
    .number()
    .typeError('Tutar sayı olmalıdır')
    .positive('Tutar 0’dan büyük olmalıdır')
    .required('Tutar zorunludur'),
  transactionDate: yup.date().required('Tarih zorunludur'),
  comment: yup.string(),
  categoryId: yup.string().when('$isExpense', {
    is: true,
    then: schema => schema.required('Kategori seçiniz'),
  }),
});

const AddTransactionForm = ({ onClose }) => {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);

  const [isIncome, setIsIncome] = useState(true);

  const expenseCategories = categories.filter(category => category.name !== 'Income');
  const incomeCategory = categories.find(category => category.name === 'Income');

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    context: { isExpense: !isIncome },
    defaultValues: {
      amount: '',
      transactionDate: new Date(),
      comment: '',
      categoryId: '',
    },
  });

  const handleTypeToggle = () => {
    setIsIncome(prev => !prev);
  };

  const formatDate = date => {
    return date.toISOString().split('T')[0];
  };

  const prepareAmount = amount => {
    const numericAmount = Math.abs(Number(amount));
    return isIncome ? numericAmount : -numericAmount;
  };

  const onSubmit = async formData => {
    let selectedCategoryId = formData.categoryId;

    if (isIncome) {
      selectedCategoryId = incomeCategory?.id || '';
    }

    const newTransaction = {
      transactionDate: formatDate(formData.transactionDate),
      type: isIncome ? 'INCOME' : 'EXPENSE',
      categoryId: selectedCategoryId,
      comment: formData.comment ? formData.comment : '',
      amount: prepareAmount(formData.amount),
    };

    const response = await dispatch(addTransaction(newTransaction));

    if (addTransaction.rejected.match(response)) {
      toast.error(response.payload || 'İşlem eklenemedi');
      return;
    }

    await dispatch(fetchTransactions());
    onClose();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.toggle}>
        <span className={isIncome ? styles.activeLabel : styles.inactiveLabel}>
          Income
        </span>

        <button
          type="button"
          className={`${styles.toggleBtn} ${!isIncome ? styles.toggleExpense : ''}`}
          onClick={handleTypeToggle}
          aria-label="Gelir gider seçimi"
        >
          <span className={styles.toggleThumb} />
        </button>

        <span className={!isIncome ? styles.activeLabel : styles.inactiveLabel}>
          Expense
        </span>
      </div>

      {!isIncome && (
        <div className={styles.field}>
          <select
            className={`${styles.select} ${errors.categoryId ? styles.fieldError : ''}`}
            {...register('categoryId')}
          >
            <option value="">Kategori seçin</option>
            {expenseCategories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          {errors.categoryId && (
            <p className={styles.error}>{errors.categoryId.message}</p>
          )}
        </div>
      )}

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
        Ekle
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

export default AddTransactionForm;