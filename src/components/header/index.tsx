import { Link } from 'react-router';
import styles from './header.module.css';

export function Header() {
  return (
    <header className={styles.container}>
      <Link to={'/'}>
        <h1>CRIPTO APP</h1>
      </Link>
    </header>
  );
}
