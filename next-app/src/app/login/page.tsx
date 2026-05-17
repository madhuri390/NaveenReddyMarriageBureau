import { LoginCard } from '@/components/auth/LoginCard';
import styles from './login.module.css';

export default function LoginPage() {
  return (
    <div className={styles.page}>
      <div className={styles.overlay} />
      <LoginCard />
    </div>
  );
}
