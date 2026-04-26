import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTransactions, fetchCategories } from '../../redux/finance/financeOperations';
import { selectIsLoggedIn } from '../../redux/auth/authSelectors';
import TransactionsList from '../../components/TransactionsList/TransactionsList';
import ButtonAddTransactions from '../../components/ButtonAddTransactions/ButtonAddTransactions';
import styles from './HomeTab.module.css';

const HomeTab = () => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector(selectIsLoggedIn);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchTransactions());
      dispatch(fetchCategories());
    }
  }, [dispatch, isLoggedIn]);

  return (
    <div className={styles.tab}>
      <TransactionsList />
      <ButtonAddTransactions />
    </div>
  );
};

export default HomeTab;
