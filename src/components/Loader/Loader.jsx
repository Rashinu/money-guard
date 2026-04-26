import { ThreeDots } from 'react-loader-spinner';
import styles from './Loader.module.css';

const Loader = () => (
  <div className={styles.overlay}>
    <ThreeDots
      height="80"
      width="80"
      radius="9"
      color="#c038e5"
      ariaLabel="loading"
      visible
    />
  </div>
);

export default Loader;
