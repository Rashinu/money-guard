import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { register as registerUser } from '../../redux/auth/authOperations';
import ProgressBar from '../../components/ProgressBar/ProgressBar';
import styles from './RegistrationForm.module.css';

const schema = yup.object({
  username: yup.string().required('İsim zorunludur'),
  email: yup
    .string()
    .email('Geçerli bir e-posta girin')
    .required('E-posta zorunludur'),
  password: yup
    .string()
    .min(6, 'Şifre en az 6 karakter olmalıdır')
    .max(12, 'Şifre en fazla 12 karakter olmalıdır')
    .required('Şifre zorunludur'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Şifreler eşleşmiyor')
    .required('Şifre tekrarı zorunludur'),
});

const RegistrationForm = () => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const passwordValue = watch('password', '');

  const onSubmit = async formData => {
    const { confirmPassword, ...userData } = formData;

    const response = await dispatch(registerUser(userData));

    if (registerUser.rejected.match(response)) {
      toast.error(response.payload || 'Kayıt başarısız');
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
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </span>

        <input
          className={`${styles.input} ${errors.username ? styles.inputError : ''}`}
          type="text"
          placeholder="İsim"
          {...register('username')}
        />

        {errors.username && (
          <p className={styles.error}>{errors.username.message}</p>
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
          className={`${styles.input} ${errors.confirmPassword ? styles.inputError : ''}`}
          type="password"
          placeholder="Şifre Tekrar"
          {...register('confirmPassword')}
        />

        {errors.confirmPassword && (
          <p className={styles.error}>{errors.confirmPassword.message}</p>
        )}

        <ProgressBar password={passwordValue} />
      </div>

      <button type="submit" className={styles.btnPrimary}>
        Kayıt Ol
      </button>

      <Link to="/login" className={styles.btnSecondary}>
        Giriş Yap
      </Link>
    </form>
  );
};

export default RegistrationForm;