import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { login } from '../../redux/auth/authOperations';
import styles from './LoginForm.module.css';

const schema = yup.object({
  email: yup
    .string()
    .email('Geçerli bir e-posta girin')
    .required('E-posta zorunludur'),
  password: yup
    .string()
    .min(6, 'Şifre en az 6 karakter olmalıdır')
    .max(12, 'Şifre en fazla 12 karakter olmalıdır')
    .required('Şifre zorunludur'),
});

const LoginForm = () => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async formData => {
    const response = await dispatch(login(formData));

    if (login.rejected.match(response)) {
      toast.error(response.payload || 'Giriş başarısız');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.field}>
        <span className={styles.icon}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        </span>

        <input
          className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
          type="email"
          placeholder="E-posta"
          {...register('email')}
        />

        {errors.email && (
          <p className={styles.error}>{errors.email.message}</p>
        )}
      </div>

      <div className={styles.field}>
        <span className={styles.icon}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </span>

        <input
          className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
          type="password"
          placeholder="Şifre"
          {...register('password')}
        />

        {errors.password && (
          <p className={styles.error}>{errors.password.message}</p>
        )}
      </div>

      <button type="submit" className={styles.btnPrimary}>
        Giriş Yap
      </button>

      <Link to="/register" className={styles.btnSecondary}>
        Kayıt Ol
      </Link>
    </form>
  );
};

export default LoginForm;